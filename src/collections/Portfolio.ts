import type { CollectionConfig } from "payload";
import { safeRevalidatePaths } from "@/lib/revalidate";

export const Portfolio: CollectionConfig = {
  slug: "portfolio",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "category", "location"],
    group: "Content",
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      () => {
        safeRevalidatePaths(["/", "/portfolio"]);
      },
    ],
  },
  fields: [
    { name: "slug", type: "text", required: true, unique: true },
    { name: "title", type: "text", required: true },
    {
      name: "category",
      type: "select",
      required: true,
      options: [
        "Corporate Events",
        "Conferences",
        "Award Ceremonies",
        "Product Launches",
        "Dealer Meets",
        "Team Outings",
        "Destination Events",
      ],
    },
    { name: "location", type: "text", required: true },
    { name: "scaleNote", type: "text", required: true },
    { name: "image", type: "upload", relationTo: "media" },
    {
      name: "imagePath",
      type: "text",
      admin: { description: "Fallback static image path (e.g. /images/mice-event.jpg)" },
    },
    { name: "imageAlt", type: "text", required: true },
    { name: "objective", type: "textarea", required: true },
    {
      name: "execution",
      type: "array",
      fields: [{ name: "item", type: "text", required: true }],
    },
  ],
};
