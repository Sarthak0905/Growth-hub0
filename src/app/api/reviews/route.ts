import { NextResponse } from "next/server";
import { getReviews, createReview } from "@/lib/dbStore";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = (searchParams.get("search") || "").toLowerCase().trim();
    const tab = searchParams.get("tab") || "all"; // all, public, private, leads
    const rating = searchParams.get("rating") || "All";
    const replied = searchParams.get("replied") || "All";
    const source = searchParams.get("source") || "All";
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "10", 10);

    let reviews = await getReviews();

    // Tab filter
    if (tab === "public") {
      reviews = reviews.filter((r) => r.source === "Public");
    } else if (tab === "private") {
      reviews = reviews.filter((r) => r.source === "Private");
    } else if (tab === "leads") {
      reviews = reviews.filter((r) => r.email || r.phone || r.platform === "Feedback Form");
    }

    // Search filter
    if (search) {
      reviews = reviews.filter(
        (r) =>
          r.name.toLowerCase().includes(search) ||
          r.comment.toLowerCase().includes(search) ||
          (r.email && r.email.toLowerCase().includes(search))
      );
    }

    // Source filter
    if (source && source !== "All" && source !== "Source: All") {
      reviews = reviews.filter((r) => r.source.toLowerCase() === source.toLowerCase());
    }

    // Rating filter
    if (rating && rating !== "All" && rating !== "Rating: All") {
      const num = parseInt(rating.replace(/[^0-9]/g, ""), 10);
      if (!isNaN(num)) {
        reviews = reviews.filter((r) => r.rating === num);
      }
    }

    // Replied filter
    if (replied && replied !== "All" && replied !== "Replied: All") {
      reviews = reviews.filter((r) => r.replied.toLowerCase() === replied.toLowerCase());
    }

    const total = reviews.length;
    const startIndex = (page - 1) * limit;
    const paginated = reviews.slice(startIndex, startIndex + limit);

    return NextResponse.json({
      reviews: paginated,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit) || 1,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.rating || !body.comment) {
      return NextResponse.json(
        { error: "Rating and comment are required." },
        { status: 400 }
      );
    }

    const newReview = await createReview(body);
    return NextResponse.json(newReview, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
