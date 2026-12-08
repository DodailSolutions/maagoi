import type { CollectionConfig } from "payload";
import { safeRevalidatePaths } from "@/lib/revalidate";

export const Services: CollectionConfig = {
  slug: "services",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["code", "title", "slug"],
    group: "Content",
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      ({ doc }) => {
        safeRevalidatePaths(["/", "/services", `/services/${doc.slug}`]);
      },
    ],
  },
  fields: [
    { name: "code", type: "text", required: true },
    { name: "slug", type: "text", required: true, unique: true },
    { name: "title", type: "text", required: true },
    { name: "shortTitle", type: "text", required: true },
    { name: "tagline", type: "text", required: true },
    { name: "summary", type: "textarea", required: true },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
    },
    {
      name: "imagePath",
      type: "text",
      admin: {
        description: "Fallback static image path (e.g. /images/event-gala-1.jpg)",
      },
    },
    { name: "imageAlt", type: "text", required: true },
    {
      name: "deliverables",
      type: "array",
      fields: [{ name: "item", type: "text", required: true }],
    },
    {
      name: "outcomes",
      type: "array",
      fields: [{ name: "item", type: "text", required: true }],
    },
    {
      name: "seo",
      type: "group",
      fields: [
        { name: "metaTitle", type: "text" },
        { name: "metaDescription", type: "textarea" },
      ],
    },
  ],
};
