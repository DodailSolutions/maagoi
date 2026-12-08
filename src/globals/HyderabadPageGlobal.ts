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
      name: "heroEyebrow",
      type: "text",
      defaultValue: "Corporate Head Office • Telangana & Andhra Pradesh",
    },
    {
      name: "heroTitle",
      type: "text",
      defaultValue: "Corporate Event & MICE Organisers in Hyderabad",
    },
    {
      name: "heroSubtitle",
      type: "textarea",
      defaultValue:
        "Operating from our Attapur corporate office since 2012, Maagoi India provides rapid on-ground production, venue coordination, and delegate logistics across Hyderabad, Telangana, and Andhra Pradesh.",
    },
    {
      name: "corridors",
      type: "array",
      fields: [
        { name: "name", type: "text", required: true },
        { name: "description", type: "textarea", required: true },
      ],
    },
    {
      name: "keyVenues",
      type: "array",
      label: "Key Hyderabad Venues & Hubs",
      fields: [
        { name: "venueName", type: "text", required: true },
        { name: "capacity", type: "text" },
      ],
    },
  ],
};
