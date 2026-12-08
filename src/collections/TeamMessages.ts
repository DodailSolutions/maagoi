import type { CollectionConfig, Access, Where } from "payload";
import { isAuthenticated, isAdmin } from "@/lib/access";

const readUserScopedMessages: Access = ({ req }) => {
  if (!req.user) return false;
  const role = (req.user as { role?: string }).role;
  if (role === "admin") return true;
  const email = req.user.email || "";
  const conditions: Where[] = [
    { channel: { not_equals: "direct" } },
    { senderEmail: { equals: email } },
    { recipientEmail: { equals: email } },
  ];
  return { or: conditions };
};

export const TeamMessages: CollectionConfig = {
  slug: "team-messages",
  admin: {
    useAsTitle: "message",
    defaultColumns: ["channel", "senderName", "recipientEmail", "message", "enquiryRef", "createdAt"],
    group: "CRM",
    description:
      "Internal team chat messages across #general, #sales-leads, #events-ops, and private 1-on-1 DMs.",
  },
  access: {
    read: readUserScopedMessages,
    create: isAuthenticated,
    update: isAdmin,
    delete: isAdmin,
  },
  fields: [
    {
      name: "channel",
      type: "select",
      required: true,
      defaultValue: "general",
      options: [
        { label: "#general", value: "general" },
        { label: "#sales-leads", value: "sales-leads" },
        { label: "#events-ops", value: "events-ops" },
        { label: "Direct Message (Private)", value: "direct" },
      ],
    },
    { name: "senderName", type: "text", required: true },
    { name: "senderEmail", type: "text" },
    { name: "recipientEmail", type: "text" },
    { name: "enquiryRef", type: "text" },
    { name: "message", type: "textarea", required: true },
  ],
};
