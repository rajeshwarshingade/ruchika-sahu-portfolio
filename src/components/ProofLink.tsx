import type { ReactNode } from "react";

import { ExternalLink } from "./Icons";

/**
 * A claim that can be checked, rendered as a link.
 *
 * The text is the link and nothing else says so — no "View repo", no "See
 * dashboard", no "Visit website". Naming the destination turns evidence into a
 * menu of outbound links and hands the judgement back to the reader: "here is a
 * GitHub link" is a weaker statement than "here is the work, judge it yourself",
 * and it is the second one the visitor came for.
 *
 * Renders as plain text without an `href`, so a record with no proof attached
 * does not get a dead cursor and a pointless focus stop.
 *
 * `target` is added only for absolute URLs. An in-page anchor must not open a
 * new tab, and must not announce that it will.
 */
export function ProofLink({
  href,
  children,
  className = "",
}: {
  href?: string;
  children: ReactNode;
  className?: string;
}) {
  if (!href) {
    return (
      <span className={`font-semibold text-brand ${className}`}>
        {children}
      </span>
    );
  }

  const external = href.startsWith("http");

  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`proof-link font-semibold text-brand ${className}`}
    >
      {children}
      {/*
        The glyph is decoration and stays out of the accessible name; the
        "opens in a new tab" note is the part a screen-reader user actually
        needs, and only on the links where it is true.
      */}
      {external && (
        <>
          <ExternalLink size={13} aria-hidden="true" className="proof-link-icon" />
          <span className="sr-only"> (opens in a new tab)</span>
        </>
      )}
    </a>
  );
}