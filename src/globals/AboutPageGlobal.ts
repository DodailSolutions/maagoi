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
    { name: "story", type: "textarea" },
    { name: "vision", type: "textarea" },
    { name: "mission", type: "textarea" },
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
