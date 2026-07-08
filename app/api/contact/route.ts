import { NextResponse } from "next/server";
import { saveLead, validateLead } from "@/lib/leads";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validation = validateLead(body, "contact");

    if (!validation.ok) {
      return NextResponse.json({ message: "Please complete the required fields.", errors: validation.errors }, { status: 400 });
    }

    const lead = await saveLead(validation.value);
    return NextResponse.json({ message: "Thank you. Your consultation request has been received.", id: lead.id });
  } catch {
    return NextResponse.json({ message: "Unable to process the request right now." }, { status: 500 });
  }
}
