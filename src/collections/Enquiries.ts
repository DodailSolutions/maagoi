import type { CollectionConfig } from "payload";
import { validatePhoneNumber } from "@/lib/phone";
import { isAdmin, isAdminOrCrm } from "@/lib/access";

export const Enquiries: CollectionConfig = {
  slug: "enquiries",
  admin: {
    useAsTitle: "referenceId",
    defaultColumns: [
      "referenceId",
      "company",
      "name",
      "phone",
      "source",
      "eventType",
      "status",
      "createdAt",
    ],
    group: "CRM",
    description:
      "Omnichannel corporate event & proposal enquiries from Website, WhatsApp, Instagram, Facebook, LinkedIn, and webhooks.",
  },
  access: {
    read: isAdminOrCrm,
    create: () => true,
    update: isAdminOrCrm,
    delete: isAdmin,
  },
  hooks: {
    afterChange: [
      async ({ doc, previousDoc, operation, req }) => {
        const docObj = doc as Record<string, unknown>;
        const prevDocObj = (previousDoc || {}) as Record<string, unknown>;
        const statusChangedToWon =
          operation === "update" &&
          docObj.status === "won" &&
          prevDocObj.status !== "won";

        if (operation !== "create" && !statusChangedToWon) return;

        try {
          const integrations = await req.payload.findGlobal({
            slug: "social-integrations",
          });

          // Auto-push to BillBooky when deal is won (if configured)
          if (statusChangedToWon) {
            const acct = integrations?.accountingIntegration as
              | {
                  enabled?: boolean;
                  autoPushOnWon?: boolean;
                  billbookyWebhookUrl?: string;
                  apiKey?: string;
                }
              | undefined;
            if (acct?.enabled !== false && acct?.autoPushOnWon && acct?.billbookyWebhookUrl) {
              await fetch(acct.billbookyWebhookUrl, {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  ...(acct.apiKey ? { Authorization: `Bearer ${acct.apiKey}` } : {}),
                },
                body: JSON.stringify({
                  event: "deal.won",
                  referenceId: doc.referenceId,
                  company: doc.company,
                  contactName: doc.name,
                  email: doc.email,
                  phone: doc.phone,
                  eventType: doc.eventType,
                  eventDate: doc.eventDate,
                  location: doc.location,
                  budget: doc.budget,
                  billingDetails: doc.billingDetails,
                }),
              }).catch((err) =>
                console.warn("[BILLBOOKY_PUSH] Delivery failed:", (err as Error).message)
              );
            }

            await req.payload.create({
              collection: "team-messages",
              data: {
                channel: "sales-leads",
                senderName: "Maagoi CRM Bot",
                enquiryRef: String(doc.referenceId || ""),
                message: `Deal WON: ${doc.company} (${doc.referenceId}) — ready for Event Ops & BillBooky invoicing.`,
              },
            });
            return;
          }

          // Always post new lead alert to internal Team Chat (#sales-leads)
          await req.payload.create({
            collection: "team-messages",
            data: {
              channel: "sales-leads",
              senderName: "Maagoi CRM Bot",
              enquiryRef: String(doc.referenceId || ""),
              message: `New ${doc.source || "website"} enquiry from ${doc.company} (${doc.name}, ${doc.phone}) — ${doc.eventType || "Corporate Event"}`,
            },
          });
          const webhook = integrations?.crmWebhook as
            | {
                enabled?: boolean;
                webhookUrl?: string;
                secretHeader?: string;
                slackWebhookUrl?: string;
              }
            | undefined;
          if (webhook?.enabled && webhook.webhookUrl) {
            await fetch(webhook.webhookUrl, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                ...(webhook.secretHeader ? { "x-maagoi-secret": webhook.secretHeader } : {}),
              },
              body: JSON.stringify({ event: "enquiry.created", data: doc }),
            }).catch((err) =>
              console.warn("[CRM_WEBHOOK] Delivery failed:", (err as Error).message)
            );
          }

          if (webhook?.slackWebhookUrl) {
            await fetch(webhook.slackWebhookUrl, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                text: `*New Maagoi Enquiry (${doc.referenceId})*\n• *Company:* ${doc.company}\n• *Contact:* ${doc.name} (${doc.phone})\n• *Event:* ${doc.eventType || "Unspecified"}\n• *Source:* ${doc.source || "website"}`,
              }),
            }).catch((err) =>
              console.warn("[SLACK_WEBHOOK] Delivery failed:", (err as Error).message)
            );
          }

          const wa = integrations?.whatsapp as
            | {
                enabled?: boolean;
                notifyOnNewEnquiry?: boolean;
                salesNotifyNumber?: string;
                cloudApiPhoneNumberId?: string;
                cloudApiAccessToken?: string;
              }
            | undefined;
          const waToken = wa?.cloudApiAccessToken || process.env.WHATSAPP_CLOUD_TOKEN;
          const waPhoneId = wa?.cloudApiPhoneNumberId || process.env.WHATSAPP_PHONE_NUMBER_ID;
          const waTo = (wa?.salesNotifyNumber || "+918978166993").replace(/\D/g, "");

          if (wa?.enabled !== false && wa?.notifyOnNewEnquiry !== false && waToken && waPhoneId && waTo) {
            const textBody = [
              `New Maagoi Enquiry (${doc.referenceId})`,
              `Company: ${doc.company}`,
              `Contact: ${doc.name} (${doc.phone})`,
              `Event: ${doc.eventType || "Unspecified"}`,
              `Source: ${doc.source || "website"}`,
            ].join("\n");

            await fetch(`https://graph.facebook.com/v21.0/${waPhoneId}/messages`, {
              method: "POST",
              headers: {
                Authorization: `Bearer ${waToken}`,
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                messaging_product: "whatsapp",
                to: waTo,
                type: "text",
                text: { body: textBody },
              }),
            }).catch((err) =>
              console.warn("[WHATSAPP_ALERT] Delivery failed:", (err as Error).message)
            );
          }
        } catch {
          // Ignore if global is not yet initialized
        }
      },
    ],
  },
  fields: [
    { name: "referenceId", type: "text", required: true, unique: true },
    {
      name: "source",
      type: "select",
      defaultValue: "website",
      options: [
        { label: "Website Form", value: "website" },
        { label: "WhatsApp", value: "whatsapp" },
        { label: "Instagram", value: "instagram" },
        { label: "Facebook", value: "facebook" },
        { label: "LinkedIn", value: "linkedin" },
        { label: "YouTube", value: "youtube" },
        { label: "X / Twitter", value: "twitter" },
        { label: "Direct Call / Referral", value: "direct" },
      ],
    },
    { name: "name", type: "text", required: true },
    { name: "company", type: "text", required: true },
    { name: "email", type: "email", required: true },
    {
      name: "phone",
      type: "text",
      required: true,
      validate: (value: unknown) => {
        if (typeof value !== "string" || !value.trim()) return "Phone number is required.";
        const check = validatePhoneNumber(value);
        return check.valid ? true : check.error || "Invalid phone number.";
      },
    },
    { name: "eventType", type: "text", defaultValue: "Unspecified" },
    { name: "attendees", type: "text", defaultValue: "Unspecified" },
    { name: "eventDate", type: "text", defaultValue: "Flexible" },
    { name: "location", type: "text", defaultValue: "Unspecified" },
    { name: "budget", type: "text", defaultValue: "Unspecified" },
    { name: "requirements", type: "textarea", required: true },
    {
      name: "status",
      type: "select",
      defaultValue: "new",
      options: [
        { label: "New Lead", value: "new" },
        { label: "Contacted / Qualified", value: "contacted" },
        { label: "Site Visit / Scoping", value: "site-visit" },
        { label: "Proposal Sent", value: "proposal-sent" },
        { label: "Negotiation", value: "negotiation" },
        { label: "Won (Confirmed)", value: "won" },
        { label: "In Execution", value: "in-execution" },
        { label: "Completed", value: "completed" },
        { label: "Closed / Lost", value: "closed" },
      ],
    },
    {
      name: "priority",
      type: "select",
      defaultValue: "standard",
      options: [
        { label: "Standard", value: "standard" },
        { label: "High Priority", value: "high" },
        { label: "Enterprise / VIP", value: "vip" },
      ],
    },
    {
      name: "crmDetails",
      type: "group",
      label: "CRM Pipeline & Attribution",
      fields: [
        { name: "assignedTo", type: "text", label: "Account Owner" },
        { name: "followUpDate", type: "text", label: "Next Follow-Up Date" },
        { name: "lostReason", type: "text", label: "Lost / Closed Reason (if applicable)" },
        { name: "socialProfileUrl", type: "text" },
        { name: "utmSource", type: "text" },
        { name: "utmMedium", type: "text" },
        { name: "utmCampaign", type: "text" },
        { name: "referrerUrl", type: "text" },
        { name: "internalNotes", type: "textarea" },
      ],
    },
    {
      name: "eventOps",
      type: "group",
      label: "Event Operations & Logistics",
      fields: [
        { name: "venueName", type: "text", label: "Venue / Hotel / Convention Centre" },
        { name: "city", type: "text", label: "Event City" },
        { name: "eventStartDate", type: "text", label: "Event Start Date" },
        { name: "eventEndDate", type: "text", label: "Event End Date" },
        { name: "eventManager", type: "text", label: "Assigned Operations Lead" },
        { name: "vendorCount", type: "number", label: "Assigned Vendors" },
        { name: "productionBrief", type: "textarea", label: "AV, Stage & Logistics Brief" },
      ],
    },
    {
      name: "billingDetails",
      type: "group",
      label: "BillBooky / GST & Invoice Sync",
      fields: [
        { name: "gstin", type: "text", label: "Client GSTIN" },
        { name: "pan", type: "text", label: "Client PAN (optional)" },
        { name: "billingAddress", type: "textarea", label: "Registered Billing Address" },
        { name: "quotedAmountInr", type: "number", label: "Quoted Deal Value (INR)" },
        { name: "advanceReceivedInr", type: "number", label: "Advance Received (INR)" },
        { name: "balanceDueInr", type: "number", label: "Balance Due (INR)" },
        { name: "invoiceNumber", type: "text", label: "BillBooky Invoice / Proforma #" },
        {
          name: "invoiceStatus",
          type: "select",
          defaultValue: "not-billed",
          options: [
            { label: "Not Billed", value: "not-billed" },
            { label: "Proforma Sent", value: "proforma-sent" },
            { label: "Partially Paid", value: "partially-paid" },
            { label: "Paid", value: "paid" },
            { label: "Overdue", value: "overdue" },
          ],
        },
        { name: "billbookySyncStatus", type: "text", label: "BillBooky Sync Status" },
        { name: "lastSyncedAt", type: "text", label: "Last Synced Timestamp" },
      ],
    },
    {
      name: "activityLog",
      type: "array",
      label: "Follow-Up & Activity Timeline",
      fields: [
        {
          name: "type",
          type: "select",
          defaultValue: "note",
          options: [
            { label: "Call", value: "call" },
            { label: "Meeting / Site Visit", value: "meeting" },
            { label: "Proposal / Quote", value: "proposal" },
            { label: "Billing / Invoice", value: "billing" },
            { label: "Internal Note", value: "note" },
          ],
        },
        { name: "summary", type: "textarea", required: true },
        { name: "loggedBy", type: "text" },
        { name: "loggedAt", type: "text" },
      ],
    },
    {
      name: "portalData",
      type: "group",
      label: "Client Portal & E-Signature (E-Office)",
      fields: [
        {
          name: "proposalTitle",
          type: "text",
          defaultValue: "Corporate Event & MICE Execution Proposal",
        },
        { name: "proposalSummary", type: "textarea" },
        {
          name: "approvalStatus",
          type: "select",
          defaultValue: "pending-review",
          options: [
            { label: "Draft", value: "draft" },
            { label: "Pending Client Review", value: "pending-review" },
            { label: "Changes Requested", value: "changes-requested" },
            { label: "Signed & Approved", value: "approved" },
          ],
        },
        { name: "signedByName", type: "text", label: "Signed By (Legal Name)" },
        { name: "signedByRole", type: "text", label: "Signer Designation" },
        { name: "signedAt", type: "text", label: "Signed Timestamp (UTC)" },
        { name: "signatureImage", type: "textarea", label: "E-Signature Data URL" },
        { name: "signatureHash", type: "text", label: "SHA-256 Audit Certificate Hash" },
        { name: "signerIp", type: "text", label: "Signer IP Address" },
      ],
    },
    {
      name: "changeRequests",
      type: "array",
      label: "Client Change Requests",
      fields: [
        {
          name: "category",
          type: "select",
          defaultValue: "scope",
          options: [
            { label: "Scope / Deliverables", value: "scope" },
            { label: "Venue / Logistics", value: "venue" },
            { label: "AV & Stage Production", value: "av" },
            { label: "Headcount / Catering", value: "headcount" },
            { label: "Budget / Commercials", value: "budget" },
            { label: "Schedule / Dates", value: "schedule" },
          ],
        },
        { name: "description", type: "textarea", required: true },
        {
          name: "status",
          type: "select",
          defaultValue: "pending",
          options: [
            { label: "Pending Review", value: "pending" },
            { label: "In Review", value: "in-review" },
            { label: "Approved & Updated", value: "approved" },
            { label: "Completed", value: "completed" },
          ],
        },
        { name: "requestedBy", type: "text" },
        { name: "requestedAt", type: "text" },
      ],
    },
    {
      name: "documents",
      type: "array",
      label: "E-Office Project Files & Documents",
      fields: [
        { name: "title", type: "text", required: true },
        {
          name: "docType",
          type: "select",
          defaultValue: "proposal",
          options: [
            { label: "Proposal / Deck", value: "proposal" },
            { label: "Contract / MSA", value: "contract" },
            { label: "GST Invoice / Proforma", value: "invoice" },
            { label: "Floor Plan / Run Sheet", value: "floor-plan" },
            { label: "Client Asset / Brief", value: "client-asset" },
          ],
        },
        { name: "file", type: "upload", relationTo: "media" },
        { name: "externalUrl", type: "text", label: "External / File URL" },
        { name: "uploadedBy", type: "text" },
        { name: "uploadedAt", type: "text" },
      ],
    },
  ],
};
