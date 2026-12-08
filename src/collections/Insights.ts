import type { CollectionConfig } from "payload";
import { safeRevalidatePaths } from "@/lib/revalidate";

export const Insights: CollectionConfig = {
  slug: "insights",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "category", "publishedAt"],
    group: "Content",
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      ({ doc }) => {
        safeRevalidatePaths(["/insights", `/insights/${doc.slug}`]);
      },
    ],
  },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "slug", type: "text", required: true, unique: true },
    { name: "category", type: "text", required: true },
    { name: "publishedAt", type: "text", required: true },
    { name: "readTime", type: "text", required: true },
    { name: "coverImage", type: "upload", relationTo: "media" },
    {
      name: "coverImagePath",
      type: "text",
      admin: { description: "Fallback static image path (e.g. /images/mice-event.jpg)" },
    },
    { name: "description", type: "textarea", required: true },
    { name: "targetKeyword", type: "text" },
    { name: "seoTitle", type: "text" },
    { name: "relatedServiceHref", type: "text" },
    { name: "relatedServiceLabel", type: "text" },
    {
      name: "body",
      type: "richText",
      label: "Article Content (Rich Text)",
    },
    {
      name: "markdownContent",
      type: "textarea",
      label: "Markdown / MDX Content",
      admin: {
        description: "Used if Rich Text body is empty (e.g. migrated MDX articles).",
      },
    },
  ],
};
