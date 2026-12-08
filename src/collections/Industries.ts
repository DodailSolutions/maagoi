import type { CollectionConfig } from "payload";
import { safeRevalidatePaths } from "@/lib/revalidate";

export const Industries: CollectionConfig = {
  slug: "industries",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "slug"],
    group: "Content",
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      () => {
        safeRevalidatePaths(["/", "/industries"]);
      },
    ],
  },
  fields: [
    { name: "slug", type: "text", required: true, unique: true },
    { name: "name", type: "text", required: true },
    { name: "summary", type: "textarea", required: true },
    {
      name: "typicalPrograms",
      type: "array",
      fields: [{ name: "program", type: "text", required: true }],
    },
    { name: "complianceFocus", type: "textarea", required: true },
  ],
};
