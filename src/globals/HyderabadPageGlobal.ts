import type { GlobalConfig } from "payload";
import { safeRevalidatePaths } from "@/lib/revalidate";

export const HyderabadPageGlobal: GlobalConfig = {
  slug: "hyderabad-page",
  admin: { group: "Pages" },
  access: { read: () => true },
  hooks: {
    afterChange: [() => safeRevalidatePaths(["/hyderabad"])],
  },
  fields: [
    {
      name: "heroTitle",
      type: "text",
      defaultValue: "Corporate Event Management Company in Hyderabad",
    },
    {
      name: "heroSubtitle",
      type: "textarea",
    },
    {
      name: "corridors",
      type: "array",
      fields: [
        { name: "name", type: "text", required: true },
        { name: "description", type: "textarea", required: true },
      ],
    },
  ],
};
