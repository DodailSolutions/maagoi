import type { GlobalConfig } from "payload";
import { safeRevalidatePaths } from "@/lib/revalidate";

export const AboutPageGlobal: GlobalConfig = {
  slug: "about-page",
  admin: { group: "Pages" },
  access: { read: () => true },
  hooks: {
    afterChange: [() => safeRevalidatePaths(["/about"])],
  },
  fields: [
    {
      name: "heroEyebrow",
      type: "text",
      defaultValue: "Established 2012 • Hyderabad, India",
    },
    {
      name: "heroTitle",
      type: "text",
      defaultValue: "Integrated Corporate Event, Destination & Business Services Since 2012",
    },
    {
      name: "heroSubtitle",
      type: "textarea",
      defaultValue:
        'Maagoi India Private Limited ("Maa Group of Industries") was built to bridge the gap between enterprise corporate expectations and fragmented event vendor supply.',
    },
    { name: "story", type: "textarea" },
    { name: "vision", type: "textarea" },
    { name: "mission", type: "textarea" },
    {
      name: "coreValues",
      type: "array",
      fields: [
        { name: "title", type: "text", required: true },
        { name: "desc", type: "textarea", required: true },
      ],
    },
    {
      name: "founder",
      type: "group",
      fields: [
        { name: "name", type: "text", defaultValue: "Arvind Kumar" },
        { name: "title", type: "text", defaultValue: "Founder & CEO" },
        { name: "credentials", type: "textarea" },
        { name: "recognition", type: "text" },
        { name: "bio", type: "textarea" },
      ],
    },
  ],
};
