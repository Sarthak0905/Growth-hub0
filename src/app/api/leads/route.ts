import { NextResponse } from "next/server";
import { getLeads, createLead } from "@/lib/dbStore";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = (searchParams.get("search") || "").toLowerCase().trim();
    const source = searchParams.get("source") || "All";
    const status = searchParams.get("status") || "All";
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "10", 10);

    let leads = await getLeads();

    if (search) {
      leads = leads.filter(
        (l) =>
          l.name.toLowerCase().includes(search) ||
          l.email.toLowerCase().includes(search) ||
          l.contactNo.includes(search) ||
          l.location.toLowerCase().includes(search) ||
          l.details.toLowerCase().includes(search)
      );
    }

    if (source && source !== "All" && source !== "Source") {
      leads = leads.filter((l) => l.source === source);
    }

    if (status && status !== "All" && status !== "Status") {
      leads = leads.filter((l) => l.status === status);
    }

    const total = leads.length;
    const startIndex = (page - 1) * limit;
    const paginated = leads.slice(startIndex, startIndex + limit);

    return NextResponse.json({
      leads: paginated,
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
    if (!body.name || !body.location || !body.details || !body.contactNo) {
      return NextResponse.json(
        { error: "Name, Location, Details, and Contact No are required." },
        { status: 400 }
      );
    }

    const newLead = await createLead(body);
    return NextResponse.json(newLead, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
