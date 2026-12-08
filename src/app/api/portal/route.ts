import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { getPayloadClient } from "@/lib/payload";

function sanitizePortalDoc(doc: Record<string, unknown>) {
  const portalData = (doc.portalData as Record<string, unknown> | undefined) || {};
  const billingDetails = (doc.billingDetails as Record<string, unknown> | undefined) || {};
  const eventOps = (doc.eventOps as Record<string, unknown> | undefined) || {};
  const changeRequests = Array.isArray(doc.changeRequests) ? doc.changeRequests : [];
  const documents = Array.isArray(doc.documents)
    ? doc.documents.map((d: Record<string, unknown>) => {
        const fileObj =
          typeof d.file === "object" && d.file !== null
            ? (d.file as { url?: string; filename?: string })
            : null;
        return {
          id: d.id,
          title: String(d.title || fileObj?.filename || "Project Document"),
          docType: String(d.docType || "proposal"),
          url: fileObj?.url || (d.externalUrl ? String(d.externalUrl) : ""),
          uploadedBy: String(d.uploadedBy || "Maagoi Desk"),
          uploadedAt: String(d.uploadedAt || ""),
        };
      })
    : [];

  return {
    referenceId: String(doc.referenceId || ""),
    company: String(doc.company || ""),
    name: String(doc.name || ""),
    email: String(doc.email || ""),
    phone: String(doc.phone || ""),
    eventType: String(doc.eventType || "Corporate Event"),
    attendees: String(doc.attendees || "Unspecified"),
    eventDate: String(doc.eventDate || "Flexible"),
    location: String(doc.location || "Unspecified"),
    budget: String(doc.budget || "Unspecified"),
    requirements: String(doc.requirements || ""),
    status: String(doc.status || "new"),
    eventOps: {
      venueName: eventOps.venueName ? String(eventOps.venueName) : "",
      city: eventOps.city ? String(eventOps.city) : "",
      eventStartDate: eventOps.eventStartDate ? String(eventOps.eventStartDate) : "",
      eventEndDate: eventOps.eventEndDate ? String(eventOps.eventEndDate) : "",
      eventManager: eventOps.eventManager ? String(eventOps.eventManager) : "",
      productionBrief: eventOps.productionBrief ? String(eventOps.productionBrief) : "",
    },
    billingDetails: {
      gstin: billingDetails.gstin ? String(billingDetails.gstin) : "",
      quotedAmountInr: Number(billingDetails.quotedAmountInr || 0),
      advanceReceivedInr: Number(billingDetails.advanceReceivedInr || 0),
      balanceDueInr: Number(billingDetails.balanceDueInr || 0),
      invoiceNumber: billingDetails.invoiceNumber ? String(billingDetails.invoiceNumber) : "",
      invoiceStatus: String(billingDetails.invoiceStatus || "not-billed"),
    },
    portalData: {
      proposalTitle: String(
        portalData.proposalTitle || "Corporate Event & MICE Execution Proposal"
      ),
      proposalSummary: String(
        portalData.proposalSummary ||
          "End-to-end event concept, venue & production management, hospitality logistics, and on-ground execution by Maagoi India Private Limited."
      ),
      approvalStatus: String(portalData.approvalStatus || "pending-review"),
      signedByName: portalData.signedByName ? String(portalData.signedByName) : "",
      signedByRole: portalData.signedByRole ? String(portalData.signedByRole) : "",
      signedAt: portalData.signedAt ? String(portalData.signedAt) : "",
      signatureImage: portalData.signatureImage ? String(portalData.signatureImage) : "",
      signatureHash: portalData.signatureHash ? String(portalData.signatureHash) : "",
      signerIp: portalData.signerIp ? String(portalData.signerIp) : "",
    },
    changeRequests,
    documents,
    updatedAt: String(doc.updatedAt || ""),
  };
}

async function findAuthorizedEnquiry(referenceId: string, email: string) {
  const payload = await getPayloadClient();
  if (!payload) return { payload: null, doc: null, error: "Database unavailable", status: 503 };

  const found = await payload.find({
    collection: "enquiries",
    where: { referenceId: { equals: referenceId.trim() } },
    depth: 1,
    limit: 1,
  });

  if (!found.docs.length) {
    return { payload, doc: null, error: "Reference ID not found.", status: 404 };
  }

  const doc = found.docs[0] as unknown as Record<string, unknown>;
  const docEmail = String(doc.email || "").trim().toLowerCase();
  if (docEmail !== email.trim().toLowerCase()) {
    return {
      payload,
      doc: null,
      error: "Email does not match the corporate contact for this Reference ID.",
      status: 403,
    };
  }

  return { payload, doc, error: null, status: 200 };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const referenceId = (searchParams.get("ref") || "").trim();
  const email = (searchParams.get("email") || "").trim();

  if (!referenceId || !email) {
    return NextResponse.json(
      { error: "Reference ID and corporate email are required." },
      { status: 400 }
    );
  }

  const auth = await findAuthorizedEnquiry(referenceId, email);
  if (!auth.payload || !auth.doc) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  return NextResponse.json({ ok: true, project: sanitizePortalDoc(auth.doc) });
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") || "";

  // Handle multipart file upload into E-Office Document Vault
  if (contentType.includes("multipart/form-data")) {
    try {
      const formData = await request.formData();
      const referenceId = String(formData.get("referenceId") || "").trim();
      const email = String(formData.get("email") || "").trim();
      const title = String(formData.get("title") || "").trim();
      const docType = String(formData.get("docType") || "client-asset").trim();
      const file = formData.get("file") as File | null;

      if (!referenceId || !email || !file) {
        return NextResponse.json(
          { error: "referenceId, email, and file are required." },
          { status: 400 }
        );
      }

      const auth = await findAuthorizedEnquiry(referenceId, email);
      if (!auth.payload || !auth.doc) {
        return NextResponse.json({ error: auth.error }, { status: auth.status });
      }

      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      const mediaDoc = await auth.payload.create({
        collection: "media",
        data: {
          alt: title || file.name,
        },
        file: {
          data: buffer,
          mimetype: file.type || "application/octet-stream",
          name: file.name,
          size: file.size,
        },
      });

      const nowIso = new Date().toISOString();
      const existingDocs = Array.isArray(auth.doc.documents) ? auth.doc.documents : [];
      const existingLog = Array.isArray(auth.doc.activityLog) ? auth.doc.activityLog : [];

      const updated = await auth.payload.update({
        collection: "enquiries",
        id: auth.doc.id as string | number,
        depth: 1,
        data: {
          documents: [
            ...existingDocs,
            {
              title: title || file.name,
              docType,
              file: mediaDoc.id,
              uploadedBy: String(auth.doc.name || email),
              uploadedAt: nowIso,
            },
          ],
          activityLog: [
            ...existingLog,
            {
              type: "note",
              summary: `Client uploaded E-Office file: ${title || file.name} (${docType})`,
              loggedBy: String(auth.doc.name || email),
              loggedAt: nowIso,
            },
          ],
        },
      });

      return NextResponse.json({
        ok: true,
        project: sanitizePortalDoc(updated as unknown as Record<string, unknown>),
      });
    } catch (err) {
      return NextResponse.json(
        { error: (err as Error).message || "Failed to upload file." },
        { status: 500 }
      );
    }
  }

  // Handle JSON actions: "sign" | "change-request"
  try {
    const body = (await request.json()) as {
      action?: "sign" | "change-request";
      referenceId?: string;
      email?: string;
      signedByName?: string;
      signedByRole?: string;
      signatureImage?: string;
      category?: string;
      description?: string;
    };

    const referenceId = (body.referenceId || "").trim();
    const email = (body.email || "").trim();

    if (!referenceId || !email) {
      return NextResponse.json(
        { error: "Reference ID and corporate email are required." },
        { status: 400 }
      );
    }

    const auth = await findAuthorizedEnquiry(referenceId, email);
    if (!auth.payload || !auth.doc) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }

    const nowIso = new Date().toISOString();
    const existingPortal = (auth.doc.portalData as Record<string, unknown> | undefined) || {};
    const existingLog = Array.isArray(auth.doc.activityLog) ? auth.doc.activityLog : [];

    if (body.action === "sign") {
      const signedByName = (body.signedByName || "").trim();
      const signedByRole = (body.signedByRole || "Authorized Signatory").trim();
      const signatureImage = (body.signatureImage || "").trim();

      if (!signedByName || !signatureImage.startsWith("data:image/")) {
        return NextResponse.json(
          { error: "Legal signer name and a valid drawn/typed signature are required." },
          { status: 400 }
        );
      }

      const forwarded = request.headers.get("x-forwarded-for");
      const signerIp = forwarded ? forwarded.split(",")[0].trim() : "verified-session";

      const signatureHash = crypto
        .createHash("sha256")
        .update(
          JSON.stringify({
            referenceId,
            company: auth.doc.company,
            proposalTitle: existingPortal.proposalTitle || "Corporate Event Proposal",
            signedByName,
            signedByRole,
            signedAt: nowIso,
            signatureImage,
          })
        )
        .digest("hex");

      const updated = await auth.payload.update({
        collection: "enquiries",
        id: auth.doc.id as string | number,
        depth: 1,
        data: {
          status: "won",
          portalData: {
            ...existingPortal,
            approvalStatus: "approved",
            signedByName,
            signedByRole,
            signedAt: nowIso,
            signatureImage,
            signatureHash,
            signerIp,
          },
          activityLog: [
            ...existingLog,
            {
              type: "proposal",
              summary: `Proposal e-signed & approved by ${signedByName} (${signedByRole}). SHA-256: ${signatureHash.slice(0, 16)}...`,
              loggedBy: signedByName,
              loggedAt: nowIso,
            },
          ],
        },
      });

      await auth.payload.create({
        collection: "team-messages",
        data: {
          channel: "sales-leads",
          senderName: "Maagoi E-Office",
          enquiryRef: referenceId,
          message: `Proposal E-SIGNED by ${signedByName} (${String(auth.doc.company)}) for ${referenceId}. Deal moved to WON.`,
        },
      });

      return NextResponse.json({
        ok: true,
        project: sanitizePortalDoc(updated as unknown as Record<string, unknown>),
      });
    }

    if (body.action === "change-request") {
      const category = (body.category || "scope").trim();
      const description = (body.description || "").trim();
      if (!description) {
        return NextResponse.json(
          { error: "Please describe the requested change." },
          { status: 400 }
        );
      }

      const existingCRs = Array.isArray(auth.doc.changeRequests) ? auth.doc.changeRequests : [];
      const updated = await auth.payload.update({
        collection: "enquiries",
        id: auth.doc.id as string | number,
        depth: 1,
        data: {
          portalData: {
            ...existingPortal,
            approvalStatus:
              existingPortal.approvalStatus === "approved" ? "approved" : "changes-requested",
          },
          changeRequests: [
            ...existingCRs,
            {
              category,
              description,
              status: "pending",
              requestedBy: String(auth.doc.name || email),
              requestedAt: nowIso,
            },
          ],
          activityLog: [
            ...existingLog,
            {
              type: "proposal",
              summary: `Client requested change (${category}): ${description}`,
              loggedBy: String(auth.doc.name || email),
              loggedAt: nowIso,
            },
          ],
        },
      });

      await auth.payload.create({
        collection: "team-messages",
        data: {
          channel: "sales-leads",
          senderName: "Maagoi E-Office",
          enquiryRef: referenceId,
          message: `Change Request (${category}) submitted on ${referenceId} by ${String(auth.doc.company)}: ${description.slice(0, 120)}`,
        },
      });

      return NextResponse.json({
        ok: true,
        project: sanitizePortalDoc(updated as unknown as Record<string, unknown>),
      });
    }

    return NextResponse.json({ error: "Unsupported portal action." }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Invalid portal request payload." }, { status: 400 });
  }
}
