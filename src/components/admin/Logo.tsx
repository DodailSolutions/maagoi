import React from "react";

export function MaagoiLogo() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "12px",
        padding: "8px 0",
      }}
    >
      <div
        style={{
          background: "#ffffff",
          borderRadius: "10px",
          padding: "12px 20px",
          boxShadow: "0 4px 16px rgba(6, 21, 56, 0.10)",
          border: "1px solid #d6e0ee",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/maagoi-logo-clean.jpg"
          alt="Maagoi India"
          style={{ height: "54px", width: "auto", display: "block", objectFit: "contain" }}
        />
      </div>
      <div style={{ textAlign: "center" }}>
        <div
          className="maagoi-logo-title"
          style={{
            fontSize: "13px",
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          Maagoi India CMS
        </div>
        <div className="maagoi-logo-sub" style={{ fontSize: "12px", marginTop: "2px" }}>
          Corporate Events, MICE &amp; Content Portal
        </div>
      </div>
    </div>
  );
}
