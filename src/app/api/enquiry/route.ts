import { NextResponse } from "next/server";
import { getPayloadClient } from "@/lib/payload";
import { validatePhoneNumber } from "@/lib/phone";

interface EnquiryPayload {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  phoneDial?: string;
  eventType?: string;
  attendees?: string;
  eventDate?: string;
  location?: string;
  budget?: string;
  requirements?: string;
  source?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  referrerUrl?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as EnquiryPayload;

    const name = (body.name || "").trim();
    const company = (body.company || "").trim();
    const email = (body.email || "").trim();
    const phone = (body.phone || "").trim();
    const requirements = (body.requirements || "").trim();

    if (!name || !company || !email || !phone || !requirements) {
      return NextResponse.json(
        { error: "Please complete all required fields (Name, Company, Email, Phone, and Requirements)." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid corporate email address." },
        { status: 400 }
      );
    }

    const phoneCheck = validatePhoneNumber(phone, body.phoneDial || "+91");
    if (!phoneCheck.valid) {
      return NextResponse.json(
        { error: phoneCheck.error || "Please provide a valid phone / WhatsApp number." },
        { status: 400 }
      );
    }

    const normalizedPhone = phoneCheck.formatted;
    const referenceId = `MG-${Date.now().toString(36).toUpperCase()}`;

    const payload = await getPayloadClient();
    if (payload) {
      try {
        await payload.create({
          collection: "enquiries",
          data: {
            referenceId,
            source: "website",
            name,
            company,
            email,
            phone: normalizedPhone,
            eventType: body.eventType || "Unspecified",
            attendees: body.attendees || "Unspecified",
            eventDate: body.eventDate || "Flexible",
            location: body.location || "Unspecified",
            budget: body.budget || "Unspecified",
            requirements,
            status: "new",
            crmDetails: {
              utmSource: body.utmSource || undefined,
              utmMedium: body.utmMedium || undefined,
              utmCampaign: body.utmCampaign || undefined,
              referrerUrl: body.referrerUrl || undefined,
            },
          },
        });
      } catch (err) {
        console.warn("[MAAGOI_ENQUIRY] Failed to persist to Payload:", (err as Error).message);
      }
    }

    // Structured server log for CRM/webhook forwarding
    console.info("[MAAGOI_ENQUIRY]", {
      referenceId,
      name,
      company,
      email,
      phone: normalizedPhone,
      eventType: body.eventType || "Unspecified",
      attendees: body.attendees || "Unspecified",
      eventDate: body.eventDate || "Flexible",
      location: body.location || "Unspecified",
      budget: body.budget || "Unspecified",
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        message: `Thank you, ${name}. Your corporate enquiry for ${company} has been logged under reference ${referenceId}. Our team will respond within 4 business hours.`,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
