import { NextResponse } from "next/server";
import type { Payload, Where } from "payload";
import { COMPANY } from "@/data/company";
import { getPayloadClient } from "@/lib/payload";

async function authorizeAccountingRequest(request: Request, payload: Payload) {
  const auth = request.headers.get("authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  if (!token) return false;

  try {
    const integrations = await payload.findGlobal({ slug: "social-integrations" });
    const cfg = integrations?.accountingIntegration as
      | { enabled?: boolean; apiKey?: string }
      | undefined;
    if (cfg?.enabled === false) return false;
    const expected =
      cfg?.apiKey ||
      process.env.ACCOUNTING_API_KEY ||
      (process.env.NODE_ENV !== "production" ? "maagoi-billbooky-dev-key" : "");
    return Boolean(expected && token === expected);
  } catch {
    const expected =
      process.env.ACCOUNTING_API_KEY ||
      (process.env.NODE_ENV !== "production" ? "maagoi-billbooky-dev-key" : "");
    return Boolean(expected && token === expected);
  }
}

/**
 * GET /api/integrations/accounting
 * Exports GST-ready corporate client & enquiry records for BillBooky / accounting sync.
 */
export async function GET(request: Request) {
  const payload = await getPayloadClient();
  if (!payload) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const authorized = await authorizeAccountingRequest(request, payload);
  if (!authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const since = searchParams.get("since");

  const conditions: Where[] = [];
  if (status && status !== "all") {
    conditions.push({ status: { equals: status } });
  }
  if (since) {
    conditions.push({ updatedAt: { greater_than_equal: since } });
  }

  const res = await payload.find({
    collection: "enquiries",
    where: conditions.length > 0 ? { and: conditions } : undefined,
    sort: "-createdAt",
    limit: 100,
  });

  return NextResponse.json({
    ok: true,
    provider: "Maagoi India CRM",
    legalEntity: COMPANY.legalName,
    currency: "INR",
    total: res.totalDocs,
    records: res.docs.map((doc) => ({
      id: doc.id,
      referenceId: doc.referenceId,
      company: doc.company,
      contactName: doc.name,
      email: doc.email,
      phone: doc.phone,
      eventType: doc.eventType,
      attendees: doc.attendees,
      eventDate: doc.eventDate,
      location: doc.location,
      budget: doc.budget,
      status: doc.status,
      source: doc.source,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    })),
  });
}

/**
 * POST /api/integrations/accounting
 * Receives invoice & payment status updates from BillBooky and updates Maagoi CRM.
 */
export async function POST(request: Request) {
  const payload = await getPayloadClient();
  if (!payload) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const authorized = await authorizeAccountingRequest(request, payload);
  if (!authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      referenceId?: string;
      invoiceNumber?: string;
      invoiceStatus?: string;
      amountInr?: number | string;
      crmStatus?: "new" | "contacted" | "proposal-sent" | "won" | "closed";
      notes?: string;
    };

    const referenceId = (body.referenceId || "").trim();
    if (!referenceId) {
      return NextResponse.json({ error: "referenceId is required." }, { status: 400 });
    }

    const found = await payload.find({
      collection: "enquiries",
      where: { referenceId: { equals: referenceId } },
      limit: 1,
    });
    if (!found.docs.length) {
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }

    const doc = found.docs[0];
    const existingNotes =
      (doc.crmDetails as { internalNotes?: string } | undefined)?.internalNotes || "";
    const syncLine = `[BillBooky Sync ${new Date().toISOString()}] Invoice: ${
      body.invoiceNumber || "N/A"
    } | Status: ${body.invoiceStatus || "Updated"}${
      body.amountInr ? ` | Amount: ₹${body.amountInr}` : ""
    }${body.notes ? ` | ${body.notes}` : ""}`;

    const updated = await payload.update({
      collection: "enquiries",
      id: doc.id,
      data: {
        ...(body.crmStatus ? { status: body.crmStatus } : {}),
        crmDetails: {
          ...(typeof doc.crmDetails === "object" && doc.crmDetails ? doc.crmDetails : {}),
          internalNotes: existingNotes ? `${existingNotes}\n${syncLine}` : syncLine,
        },
      },
    });

    return NextResponse.json({
      ok: true,
      referenceId: updated.referenceId,
      status: updated.status,
    });
  } catch {
    return NextResponse.json({ error: "Invalid accounting payload" }, { status: 400 });
  }
}
