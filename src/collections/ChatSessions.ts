import type { CollectionConfig } from "payload";
import { isAdmin, isAdminOrCrm } from "@/lib/access";

export const ChatSessions: CollectionConfig = {
  slug: "chat-sessions",
  admin: {
    useAsTitle: "sessionId",
    defaultColumns: ["sessionId", "visitorName", "visitorPhone", "status", "updatedAt"],
    group: "CRM",
    description: "Website RAG AI chat sessions and live human-handoff conversations.",
  },
  access: {
    read: isAdminOrCrm,
    create: () => true,
    update: isAdminOrCrm,
    delete: isAdmin,
  },
  fields: [
    { name: "sessionId", type: "text", required: true, unique: true },
    { name: "visitorName", type: "text", defaultValue: "Website Visitor" },
    { name: "visitorEmail", type: "text" },
    { name: "visitorPhone", type: "text" },
    {
      name: "status",
      type: "select",
      defaultValue: "ai_handling",
      options: [
        { label: "AI Handling (RAG)", value: "ai_handling" },
        { label: "Human Requested", value: "human_requested" },
        { label: "Human Active", value: "human_active" },
        { label: "Resolved", value: "resolved" },
      ],
    },
    { name: "assignedTo", type: "text" },
    {
      name: "messages",
      type: "array",
      fields: [
        {
          name: "sender",
          type: "select",
          required: true,
          options: [
            { label: "Visitor", value: "visitor" },
            { label: "Maagoi AI (RAG)", value: "ai" },
            { label: "Team Member", value: "agent" },
          ],
        },
        { name: "senderName", type: "text", required: true },
        { name: "text", type: "textarea", required: true },
        { name: "timestamp", type: "text", required: true },
      ],
    },
  ],
};
