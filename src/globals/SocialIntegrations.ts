import type { GlobalConfig } from "payload";
import { isAdminOrCrm } from "@/lib/access";

export const SocialIntegrations: GlobalConfig = {
  slug: "social-integrations",
  label: "Social & CRM Integrations",
  admin: {
    group: "CRM",
    description:
      "Connect WhatsApp, Instagram, Facebook, LinkedIn, YouTube, X, and external CRM webhooks (Zapier/Make/HubSpot) to Maagoi CRM.",
  },
  access: {
    read: isAdminOrCrm,
    update: isAdminOrCrm,
  },
  fields: [
    {
      name: "whatsapp",
      type: "group",
      label: "WhatsApp Business & Instant Lead Alerts",
      fields: [
        { name: "enabled", type: "checkbox", defaultValue: true },
        { name: "businessNumber", type: "text", defaultValue: "+91 89781 66993" },
        { name: "verifyToken", type: "text", defaultValue: "maagoi-wa-verify" },
        {
          name: "notifyOnNewEnquiry",
          type: "checkbox",
          label: "Auto-Notify Sales Rep on New Enquiry",
          defaultValue: true,
        },
        {
          name: "salesNotifyNumber",
          type: "text",
          label: "Sales Rep WhatsApp Number (E.164)",
          defaultValue: "+918978166993",
        },
        {
          name: "cloudApiPhoneNumberId",
          type: "text",
          label: "WhatsApp Cloud API Phone Number ID",
        },
        {
          name: "cloudApiAccessToken",
          type: "text",
          label: "WhatsApp Cloud API Access Token",
          admin: {
            description:
              "When configured, every new enquiry triggers an instant WhatsApp Cloud API alert to the Sales Rep.",
          },
        },
      ],
    },
    {
      name: "meta",
      type: "group",
      label: "Instagram & Facebook (Meta Lead Ads / DM)",
      fields: [
        { name: "enabled", type: "checkbox", defaultValue: true },
        {
          name: "instagramUrl",
          type: "text",
          defaultValue: "https://www.instagram.com/maagoiindiahyd/",
        },
        {
          name: "facebookUrl",
          type: "text",
          defaultValue: "https://www.facebook.com/destinationeventsasia",
        },
        { name: "metaPixelId", type: "text" },
        { name: "webhookVerifyToken", type: "text", defaultValue: "maagoi-meta-verify" },
      ],
    },
    {
      name: "linkedin",
      type: "group",
      label: "LinkedIn Lead Gen",
      fields: [
        { name: "enabled", type: "checkbox", defaultValue: true },
        {
          name: "companyPageUrl",
          type: "text",
          defaultValue: "https://www.linkedin.com/company/maagoi-india/",
        },
        { name: "partnerId", type: "text" },
      ],
    },
    {
      name: "otherChannels",
      type: "group",
      label: "YouTube & X (Twitter)",
      fields: [
        {
          name: "youtubeUrl",
          type: "text",
          defaultValue: "https://www.youtube.com/channel/UC8cvw0ZDPc69RXeCUGfhYbA",
        },
        {
          name: "twitterUrl",
          type: "text",
          defaultValue: "https://twitter.com/Maagoievents",
        },
      ],
    },
    {
      name: "crmWebhook",
      type: "group",
      label: "Outgoing CRM / Slack Webhook (Slack / Zapier / Make / HubSpot)",
      fields: [
        { name: "enabled", type: "checkbox", defaultValue: false },
        { name: "webhookUrl", type: "text" },
        { name: "secretHeader", type: "text" },
        { name: "slackWebhookUrl", type: "text", label: "Slack Incoming Webhook URL (Optional)" },
      ],
    },
    {
      name: "accountingIntegration",
      type: "group",
      label: "BillBooky / Accounting ERP Integration",
      fields: [
        { name: "enabled", type: "checkbox", defaultValue: true },
        {
          name: "apiKey",
          type: "text",
          label: "BillBooky API Bearer Key",
          defaultValue: "maagoi-billbooky-dev-key",
          admin: {
            description:
              "Share this Bearer token with BillBooky to authorize GET/POST /api/integrations/accounting.",
          },
        },
        {
          name: "billbookyWebhookUrl",
          type: "text",
          label: "BillBooky Outbound Webhook URL",
          admin: {
            description:
              "Optional endpoint in BillBooky to auto-push won deals and signed proposals.",
          },
        },
        {
          name: "autoPushOnWon",
          type: "checkbox",
          label: "Auto-Push to BillBooky When Deal is Won",
          defaultValue: true,
        },
      ],
    },
  ],
};
