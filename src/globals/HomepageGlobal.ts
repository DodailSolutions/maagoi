import type { GlobalConfig } from "payload";
import { safeRevalidatePaths } from "@/lib/revalidate";

export const HomepageGlobal: GlobalConfig = {
  slug: "homepage",
  admin: { group: "Pages" },
  access: { read: () => true },
  hooks: {
    afterChange: [() => safeRevalidatePaths(["/"])],
  },
  fields: [
    {
      name: "heroHeadline",
      type: "text",
      defaultValue: "Corporate Events & MICE, Engineered for Enterprise Impact",
    },
    {
      name: "heroSubtitle",
      type: "textarea",
      defaultValue:
        "From 800-delegate annual galas in Hyderabad to multi-city dealer meets and Asian incentive tours, Maagoi India delivers single-window event production, travel logistics, and corporate training.",
    },
    {
      name: "heroSlides",
      type: "array",
      fields: [
        { name: "imagePath", type: "text", required: true },
        { name: "caption", type: "text", required: true },
        { name: "alt", type: "text", required: true },
      ],
    },
    {
      name: "stats",
      type: "array",
      fields: [
        { name: "value", type: "text", required: true },
        { name: "label", type: "text", required: true },
      ],
    },
    {
      name: "testimonials",
      type: "array",
      fields: [
        { name: "quote", type: "textarea", required: true },
        { name: "context", type: "text", required: true },
      ],
    },
    {
      name: "faqs",
      type: "array",
      fields: [
        { name: "question", type: "text", required: true },
        { name: "answer", type: "textarea", required: true },
      ],
    },
  ],
};
