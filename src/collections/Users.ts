import type { CollectionConfig } from "payload";
import { isAdmin, isAdminOrSelf } from "@/lib/access";

export const Users: CollectionConfig = {
  slug: "users",
  admin: {
    useAsTitle: "email",
    defaultColumns: ["name", "email", "role", "createdAt"],
    group: "System",
    description:
      "Role-Based Access Control (RBAC): Admin (full access), Editor (content), CRM Manager (enquiries & social), SEO Manager (analytics, webmaster & SEO).",
  },
  auth: true,
  access: {
    read: isAdminOrSelf,
    create: isAdmin,
    update: isAdminOrSelf,
    delete: isAdmin,
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
    },
    {
      name: "role",
      type: "select",
      required: true,
      defaultValue: "editor",
      saveToJWT: true,
      access: {
        update: ({ req }) => (req.user as { role?: string } | null)?.role === "admin",
      },
      options: [
        { label: "Admin (Full Access)", value: "admin" },
        { label: "Editor (Content & Pages)", value: "editor" },
        { label: "CRM Manager (Enquiries & Social)", value: "crm_manager" },
        { label: "SEO Manager (Analytics & Search)", value: "seo_manager" },
      ],
    },
  ],
};
