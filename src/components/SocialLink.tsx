"use client";

import { useState, type ReactNode } from "react";

import { LINKS } from "@/data/profile";

import { LinkedIn, Mail } from "./Icons";

/**
 * The only two profiles this site links to.
 *
 * GitHub is deliberately absent: the portfolio is Ruchika's, and a code host
 * would both distract from the testing work and point at an account that is not
 * the subject of the page.
 */
export type LinkId = "linkedin" | "email";

/**
 * Labels, icons and brand colours.
 *
 * The URLs are NOT repeated here. `LINKS` in `@/data/profile` is the single
 * source of truth for where this person can be reached; this map only describes
 * how each one looks.
 */
export const SOCIAL_LINKS: Record<
  LinkId,
  { label: string; href: string; icon: ReactNode; brand: string }
> = {
  linkedin: {
    label: "LinkedIn",
    href: LINKS.linkedin,
    icon: <LinkedIn size={18} weight="bold" />,
    brand: "#0A66C2",
  },
  email: {
    label: "Email",
    href: LINKS.email,
    icon: <Mail size={18} weight="bold" />,
    brand: "#C2410C",
  },
};

/**
 * Social link with brand-coloured press feedback.
 *
 * The button fills with the platform's brand colour and lifts on press, so the
 * tap is confirmed before the browser leaves for an external site. Without it
 * the only feedback is the navigation itself, which reads as the page simply
 * stopping.
 */
export function SocialLink({
  id,
  className = "",
}: {
  id: LinkId;
  className?: string;
}) {
  const link = SOCIAL_LINKS[id];
  const [active, setActive] = useState(false);

  const activate = () => {
    setActive(true);
    window.setTimeout(() => setActive(false), 900);
  };

  /**
   * `mailto:` opens a composer rather than a new site, so it has nothing to
   * navigate away to and must not get a blank tab — that reads as a bug, and on
   * mobile some browsers block it entirely.
   */
  const external = id !== "email";

  return (
    <a
      href={link.href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onPointerDown={activate}
      onMouseDown={activate}
      className={`neu-btn gap-2 transition-all duration-200 ${className}`}
      style={
        active
          ? {
              background: link.brand,
              color: "#FFFFFF",
              transform: "translateY(-2px)",
              boxShadow: `0 10px 22px ${link.brand}59`,
              borderRadius: "0.75rem",
            }
          : undefined
      }
    >
      {link.icon}
      {link.label}
    </a>
  );
}
