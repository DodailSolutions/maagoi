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
      name: "heroCarouselSettings",
      type: "group",
      label: "Hero Carousel Settings",
      admin: {
        description: "Control autoplay, speed, and navigation controls for the homepage hero carousel.",
      },
      fields: [
        {
          name: "autoplay",
          type: "checkbox",
          label: "Enable Autoplay",
          defaultValue: true,
        },
        {
          name: "autoplayInterval",
          type: "number",
          label: "Autoplay Interval (ms)",
          defaultValue: 5000,
          min: 1500,
          max: 15000,
          admin: { step: 250 },
        },
        {
          name: "pauseOnHover",
          type: "checkbox",
          label: "Pause on Hover",
          defaultValue: true,
        },
        {
          name: "showArrows",
          type: "checkbox",
          label: "Show Prev / Next Arrows",
          defaultValue: true,
        },
        {
          name: "showDots",
          type: "checkbox",
          label: "Show Pagination Dots",
          defaultValue: true,
        },
        {
          name: "enableHeroVideo",
          type: "checkbox",
          label: "Use Autoplay Video Showreel (when Video URL is set)",
          defaultValue: false,
        },
        {
          name: "heroVideoUrl",
          type: "text",
          label: "Hero Showreel Video URL (.mp4 / .webm)",
          admin: {
            description: "Optional muted looping background video URL. Falls back to Hero Slides if empty or unavailable.",
          },
        },
      ],
    },
    {
      name: "showTrustMarquee",
      type: "checkbox",
      label: "Show Client Trust & Credentials Marquee",
      defaultValue: true,
    },
    {
      name: "trustMarqueeItems",
      type: "array",
      label: "Client Trust & Credentials Marquee Items",
      admin: {
        description: "Add enterprise client names/logos or sector credentials shown in the scrolling trust strip.",
      },
      fields: [
        { name: "name", type: "text", required: true },
        { name: "subtitle", type: "text", label: "Sector / Credential Tag (optional)" },
        { name: "logo", type: "upload", relationTo: "media", label: "Client Logo (optional)" },
      ],
    },
    {
      name: "workCarouselSettings",
      type: "group",
      label: "Our Work in Action — Carousel Settings",
      admin: {
        description: "Configure how the 'Our Work in Action' carousel behaves on the homepage.",
      },
      fields: [
        {
          name: "autoplay",
          type: "checkbox",
          label: "Enable Autoplay",
          defaultValue: true,
        },
        {
          name: "autoplayInterval",
          type: "number",
          label: "Autoplay Interval (ms)",
          defaultValue: 4500,
          min: 1500,
          max: 15000,
          admin: { step: 250 },
        },
        {
          name: "pauseOnHover",
          type: "checkbox",
          label: "Pause on Hover",
          defaultValue: true,
        },
        {
          name: "loop",
          type: "checkbox",
          label: "Loop Infinitely",
          defaultValue: true,
        },
        {
          name: "showArrows",
          type: "checkbox",
          label: "Show Prev / Next Arrows",
          defaultValue: true,
        },
        {
          name: "showDots",
          type: "checkbox",
          label: "Show Pagination Dots",
          defaultValue: true,
        },
        {
          name: "slidesPerViewDesktop",
          type: "select",
          label: "Cards Visible on Desktop",
          defaultValue: "3",
          options: [
            { label: "2 Cards", value: "2" },
            { label: "3 Cards", value: "3" },
            { label: "4 Cards", value: "4" },
          ],
        },
      ],
    },
    {
      name: "workHighlights",
      type: "array",
      label: "Our Work in Action — Carousel Slides",
      admin: {
        description: "Add, reorder, or edit slides shown in the 'Our Work in Action' carousel.",
      },
      fields: [
        { name: "title", type: "text", required: true },
        { name: "category", type: "text", label: "Category Badge (optional)" },
        {
          name: "image",
          type: "upload",
          relationTo: "media",
          label: "Uploaded Image (optional)",
        },
        {
          name: "imagePath",
          type: "text",
          label: "Fallback Image Path",
          defaultValue: "/images/mice-event.jpg",
          required: true,
        },
        { name: "alt", type: "text", required: true },
        {
          name: "href",
          type: "text",
          label: "Link URL",
          defaultValue: "/portfolio",
          required: true,
        },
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
