import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: "/company-overview", destination: "/about", permanent: true },
      { source: "/about-founder", destination: "/about", permanent: true },
      { source: "/about-maagoi-india", destination: "/about", permanent: true },
      { source: "/event-management", destination: "/services/corporate-events", permanent: true },
      { source: "/corporate-training-services", destination: "/services/corporate-training", permanent: true },
      { source: "/tours-destination-management", destination: "/services/destination-management", permanent: true },
      { source: "/business-auxiliary-services", destination: "/services/business-auxiliary", permanent: true },
      { source: "/stall-set-ups-and-exhibitions", destination: "/services/mice-management", permanent: true },
      { source: "/man-power-and-artists-services", destination: "/services/corporate-events", permanent: true },
      { source: "/event-highlights", destination: "/portfolio", permanent: true },
      { source: "/our-esteemed-partners", destination: "/industries", permanent: true },
      { source: "/blogs", destination: "/insights", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/contact-us-2", destination: "/contact", permanent: true },
    ];
  },
};

export default withPayload(nextConfig);
