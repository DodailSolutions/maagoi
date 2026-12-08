"use client";

import Link from "next/link";
import { ReactNode } from "react";
import { trackEvent } from "@/lib/analytics";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline" | "dark" | "ghost";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
  className?: string;
  trackingLabel?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  external?: boolean;
}

const VARIANT_CLASSES: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-gold-500 text-white hover:bg-gold-600 active:bg-gold-600 shadow-sm",
  secondary:
    "bg-terracotta-500 text-white hover:bg-terracotta-600 shadow-sm",
  outline:
    "border border-ivory-100/35 text-ivory-50 hover:bg-ivory-50/10",
  dark:
    "bg-navy-900 text-ivory-50 hover:bg-navy-800 shadow-sm",
  ghost:
    "border border-navy-900/20 text-navy-900 hover:bg-navy-900/5",
};

const SIZE_CLASSES: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "min-h-[40px] px-4 py-2 text-sm",
  md: "min-h-[44px] px-6 py-2.5 text-sm",
  lg: "min-h-[48px] px-7 py-3.5 text-base",
};

export function Button({
  href,
  onClick,
  variant = "primary",
  size = "md",
  children,
  className = "",
  trackingLabel,
  type = "button",
  disabled = false,
  external = false,
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-sm font-medium tracking-tight transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-gold-500 disabled:opacity-50 disabled:pointer-events-none ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  const handleTrack = () => {
    if (trackingLabel) {
      trackEvent("cta_click", { label: trackingLabel, href: href || "button" });
    }
    if (onClick) onClick();
  };

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleTrack}
          className={classes}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} onClick={handleTrack} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={handleTrack}
      className={classes}
    >
      {children}
    </button>
  );
}
