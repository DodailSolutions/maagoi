import type { GlobalConfig } from "payload";
import { safeRevalidatePaths } from "@/lib/revalidate";

export const HeaderGlobal: GlobalConfig = {
  slug: "header",
  admin: { group: "Site Configuration" },
  access: { read: () => true },
  hooks: {
    afterChange: [() => safeRevalidatePaths(["/"])],
  },
  fields: [
    { name: "showTopBar", type: "checkbox", defaultValue: true },
    { name: "topBarLocationText", type: "text", defaultValue: "Hyderabad HQ • Pan-India & Asia" },
    { name: "ctaLabel", type: "text", defaultValue: "Get a Proposal" },
    { name: "ctaHref", type: "text", defaultValue: "/contact" },
    {
      name: "navLinks",
      type: "array",
      fields: [
        { name: "label", type: "text", required: true },
        { name: "href", type: "text", required: true },
      ],
    },
  ],
};
