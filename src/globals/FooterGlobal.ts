import type { GlobalConfig } from "payload";
import { safeRevalidatePaths } from "@/lib/revalidate";

export const FooterGlobal: GlobalConfig = {
  slug: "footer",
  admin: { group: "Site Configuration" },
  access: { read: () => true },
  hooks: {
    afterChange: [() => safeRevalidatePaths(["/"])],
  },
  fields: [
    {
      name: "ctaHeading",
      type: "text",
      defaultValue: "Let's Create Your Next Memorable Event",
    },
    {
      name: "ctaSubtitle",
      type: "textarea",
      defaultValue:
        "Tell us about your event, and our team will craft a tailored plan for a seamless and impactful experience.",
    },
    { name: "ctaButtonLabel", type: "text", defaultValue: "Get a Proposal" },
    {
      name: "copyrightText",
      type: "text",
      defaultValue: "Maagoi India Private Limited. All rights reserved.",
    },
  ],
};
