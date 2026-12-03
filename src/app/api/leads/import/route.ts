import { NextResponse } from "next/server";
import { createLead } from "@/lib/dbStore";

export async function POST(request: Request) {
  try {
    const { items } = await request.json();
    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "No leads data provided." }, { status: 400 });
    }

    const created = [];
    for (const item of items) {
      if (item.name && item.contactNo) {
        const lead = await createLead({
          name: item.name,
          location: item.location || "Unknown",
          details: item.details || "Imported via CSV",
          contactNo: item.contactNo,
          email: item.email || "",
          source: item.source || "Manual Entry",
          leadPrice: Number(item.leadPrice) || 0,
          status: item.status || "Open",
        });
        created.push(lead);
      }
    }

    return NextResponse.json({ success: true, count: created.length, leads: created });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
