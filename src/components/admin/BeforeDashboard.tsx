import React from "react";
import Link from "next/link";
import type { Payload } from "payload";
import { TeamChatWidget } from "./TeamChatWidget";

export async function BeforeDashboard({
  payload,
  user,
}: {
  payload: Payload;
  user?: { name?: string; email?: string; role?: string } | null;
}) {
  const role = user?.role || "admin";
  const [services, portfolio, insights, newEnquiries, totalEnquiries, handoffs] = await Promise.all([
    payload.count({ collection: "services" }),
    payload.count({ collection: "portfolio" }),
    payload.count({ collection: "insights" }),
    payload.count({ collection: "enquiries", where: { status: { equals: "new" } } }),
    payload.count({ collection: "enquiries" }),
    payload.count({ collection: "chat-sessions", where: { status: { equals: "human_requested" } } }),
  ]);

  const allStats = [
    {
      label: "New Enquiries",
      value: newEnquiries.totalDocs,
      sub: `${totalEnquiries.totalDocs} total leads`,
      href: "/admin/collections/enquiries",
      accent: "#008a3e",
      roles: ["admin", "crm_manager"],
    },
    {
      label: "Live Chat Handoffs",
      value: handoffs.totalDocs,
      sub: "Waiting for team reply",
      href: "/team",
      accent: "#008a3e",
      roles: ["admin", "crm_manager"],
    },
    {
      label: "Service Pillars",
      value: services.totalDocs,
      sub: "Core offerings",
      href: "/admin/collections/services",
      accent: "#0d2c6e",
      roles: ["admin", "editor", "seo_manager"],
    },
    {
      label: "Portfolio Projects",
      value: portfolio.totalDocs,
      sub: "Showcase items",
      href: "/admin/collections/portfolio",
      accent: "#0d2c6e",
      roles: ["admin", "editor"],
    },
    {
      label: "Published Insights",
      value: insights.totalDocs,
      sub: "Guides & articles",
      href: "/admin/collections/insights",
      accent: "#0d2c6e",
      roles: ["admin", "editor", "seo_manager"],
    },
  ];

  const visibleStats = allStats.filter((s) => s.roles.includes(role));

  return (
    <div className="maagoi-dashboard-hero">
      <div className="maagoi-hero-banner">
        <div>
          <span className="maagoi-hero-eyebrow">
            Maagoi India • Role: {role.replace("_", " ").toUpperCase()}
          </span>
          <h2 className="maagoi-hero-title">Welcome to Maagoi Content &amp; Enquiry Portal</h2>
          <p className="maagoi-hero-subtitle">
            Your workspace adapts automatically to your assigned role ({role.replace("_", " ")}).
          </p>
        </div>
        <div className="maagoi-hero-actions">
          {(role === "admin" || role === "crm_manager") && (
            <Link href="/admin/collections/enquiries" className="maagoi-btn-primary">
              View Enquiries ({newEnquiries.totalDocs} New)
            </Link>
          )}
          {(role === "admin" || role === "editor") && (
            <Link href="/admin/collections/portfolio/create" className="maagoi-btn-secondary">
              + Add Portfolio
            </Link>
          )}
          {(role === "admin" || role === "seo_manager") && (
            <Link href="/admin/globals/site-settings" className="maagoi-btn-secondary">
              SEO &amp; Analytics
            </Link>
          )}
          <a href="/team" target="_blank" rel="noreferrer" className="maagoi-btn-ghost">
            Team Chat Portal ↗
          </a>
        </div>
      </div>

      <div className="maagoi-stats-grid">
        {visibleStats.map((s) => (
          <Link key={s.label} href={s.href} className="maagoi-stat-card">
            <div className="maagoi-stat-label">{s.label}</div>
            <div className="maagoi-stat-value" style={{ color: s.accent }}>
              {s.value}
            </div>
            <div className="maagoi-stat-sub">{s.sub}</div>
          </Link>
        ))}
      </div>

      <TeamChatWidget
        currentUserName={user?.name || user?.email || "Maagoi Team"}
        currentUserEmail={user?.email || ""}
      />
    </div>
  );
}
