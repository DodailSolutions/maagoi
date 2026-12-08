import type { GlobalConfig } from "payload";
import { safeRevalidatePaths } from "@/lib/revalidate";
import { isAdminOrSeo } from "@/lib/access";

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  admin: {
    group: "Site Configuration",
    description:
      "Manage brand contact details, Google Analytics (GA4/GTM), Search Console verification, and Local SEO / Geo coordinates.",
  },
  access: {
    read: () => true,
    update: isAdminOrSeo,
  },
  hooks: {
    afterChange: [() => safeRevalidatePaths(["/", "/about", "/contact", "/hyderabad"])],
  },
  fields: [
    { name: "name", type: "text", required: true, defaultValue: "Maagoi India" },
    { name: "legalName", type: "text", required: true, defaultValue: "Maagoi India Private Limited" },
    {
      name: "tagline",
      type: "text",
      defaultValue: "Integrated Corporate Event, MICE & Destination Management Partner",
    },
    { name: "establishedYear", type: "number", defaultValue: 2012 },
    { name: "eventsDelivered", type: "text", defaultValue: "4,500+" },
    { name: "primaryPhone", type: "text", defaultValue: "+91 89781 66993" },
    { name: "secondaryPhone", type: "text", defaultValue: "+91 92950 02371" },
    { name: "whatsappUrl", type: "text" },
    { name: "eventsEmail", type: "email", defaultValue: "events@maagoi.com" },
    { name: "founderEmail", type: "email", defaultValue: "arvind@maagoi.com" },
    { name: "addressFull", type: "textarea" },
    {
      name: "analyticsAndSeo",
      type: "group",
      label: "Google Analytics & Webmaster Verification",
      fields: [
        {
          name: "gaMeasurementId",
          type: "text",
          label: "Google Analytics 4 Measurement ID (e.g. G-XXXXXXXXXX)",
        },
        {
          name: "gtmId",
          type: "text",
          label: "Google Tag Manager ID (e.g. GTM-XXXXXXX)",
        },
        {
          name: "googleSiteVerification",
          type: "text",
          label: "Google Search Console Verification Code",
        },
        {
          name: "bingSiteVerification",
          type: "text",
          label: "Bing Webmaster Verification Code (msvalidate.01)",
        },
      ],
    },
    {
      name: "localSeo",
      type: "group",
      label: "Local SEO & Geo Metadata",
      fields: [
        { name: "primaryCity", type: "text", defaultValue: "Hyderabad" },
        { name: "stateRegion", type: "text", defaultValue: "Telangana" },
        { name: "postalCode", type: "text", defaultValue: "500048" },
        { name: "latitude", type: "number", defaultValue: 17.3676 },
        { name: "longitude", type: "number", defaultValue: 78.431 },
        {
          name: "googleMapsUrl",
          type: "text",
          label: "Google Business Profile / Maps URL",
        },
        {
          name: "openingHours",
          type: "text",
          defaultValue: "Mo-Sa 09:30-19:00",
        },
        {
          name: "serviceAreas",
          type: "textarea",
          defaultValue:
            "Hyderabad, HITEC City, Gachibowli, Genome Valley, Telangana, Andhra Pradesh, Bengaluru, Mumbai, Delhi NCR, Chennai, Pune, Goa, Srinagar, Asia",
        },
      ],
    },
    {
      name: "socials",
      type: "group",
      fields: [
        { name: "linkedin", type: "text" },
        { name: "instagram", type: "text" },
        { name: "facebook", type: "text" },
        { name: "youtube", type: "text" },
        { name: "twitter", type: "text" },
      ],
    },
  ],
};
