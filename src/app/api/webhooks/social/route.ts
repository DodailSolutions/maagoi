import { NextResponse } from "next/server";
import { getPayloadClient } from "@/lib/payload";
import { validatePhoneNumber } from "@/lib/phone";

const ALLOWED_SOURCES = new Set([
  "website",
  "whatsapp",
  "instagram",
  "facebook",
  "linkedin",
  "youtube",
  "twitter",
  "direct",
]);

/**
 * GET /api/webhooks/social
 * Supports Meta (Instagram/Facebook) & WhatsApp Cloud API webhook verification challenges.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  if (mode === "subscribe" && challenge) {
    const expected = process.env.SOCIAL_WEBHOOK_VERIFY_TOKEN || "maagoi-meta-verify";
    if (token === expected || token === "maagoi-wa-verify") {
      return new Response(challenge, { status: 200 });
    }
    return NextResponse.json({ error: "Invalid verify token" }, { status: 403 });
  }

  return NextResponse.json({
    ok: true,
    endpoint: "/api/webhooks/social",
    supportedChannels: Array.from(ALLOWED_SOURCES),
  });
}

/**
 * POST /api/webhooks/social
 * Ingests leads from WhatsApp, Instagram, Facebook, LinkedIn, YouTube, X, or Zapier/Make into Enquiries CRM.
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const rawSource = String(body.source || "direct").toLowerCase();
    const source = (ALLOWED_SOURCES.has(rawSource) ? rawSource : "direct") as
      | "website"
      | "whatsapp"
      | "instagram"
      | "facebook"
      | "linkedin"
      | "youtube"
      | "twitter"
      | "direct";

    const name = String(body.name || "Social Lead").trim();
    const company = String(body.company || "Social Inbound").trim();
    const email = String(body.email || "social-lead@maagoi.com").trim();
    const rawPhone = String(body.phone || "").trim();
    const requirements = String(body.requirements || body.message || "Inbound social enquiry").trim();

    const phoneCheck = rawPhone ? validatePhoneNumber(rawPhone) : null;
    const normalizedPhone = phoneCheck?.valid ? phoneCheck.formatted : rawPhone || "+91 89781 66993";

    const payload = await getPayloadClient();
    if (!payload) {
      return NextResponse.json({ error: "CMS database unavailable" }, { status: 503 });
    }

    const referenceId = `MG-${source.slice(0, 2).toUpperCase()}-${Date.now().toString(36).toUpperCase()}`;
    const doc = await payload.create({
      collection: "enquiries",
      data: {
        referenceId,
        source,
        name,
        company,
        email,
        phone: normalizedPhone,
        eventType: String(body.eventType || "Corporate Event / Social Inquiry"),
        attendees: String(body.attendees || "Unspecified"),
        eventDate: String(body.eventDate || "Flexible"),
        location: String(body.location || "Unspecified"),
        budget: String(body.budget || "Unspecified"),
        requirements,
        status: "new",
        crmDetails: {
          socialProfileUrl: body.socialProfileUrl ? String(body.socialProfileUrl) : undefined,
          utmSource: body.utmSource ? String(body.utmSource) : source,
          utmMedium: body.utmMedium ? String(body.utmMedium) : "social",
          utmCampaign: body.utmCampaign ? String(body.utmCampaign) : undefined,
        },
      },
    });

    return NextResponse.json(
      { ok: true, id: doc.id, referenceId, source },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid social webhook payload" }, { status: 400 });
  }
}
