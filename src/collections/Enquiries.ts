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
      async ({ doc, operation, req }) => {
        if (operation !== "create") return;
        try {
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

          const integrations = await req.payload.findGlobal({
            slug: "social-integrations",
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
        { label: "New", value: "new" },
        { label: "Contacted", value: "contacted" },
        { label: "Proposal Sent", value: "proposal-sent" },
        { label: "Won", value: "won" },
        { label: "Closed", value: "closed" },
      ],
    },
    {
      name: "crmDetails",
      type: "group",
      label: "CRM Pipeline & Attribution",
      fields: [
        { name: "assignedTo", type: "text" },
        { name: "followUpDate", type: "text" },
        { name: "socialProfileUrl", type: "text" },
        { name: "utmSource", type: "text" },
        { name: "utmMedium", type: "text" },
        { name: "utmCampaign", type: "text" },
        { name: "referrerUrl", type: "text" },
        { name: "internalNotes", type: "textarea" },
      ],
    },
  ],
};
