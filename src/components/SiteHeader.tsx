import Link from "next/link";

import { PROFILE } from "@/data/profile";

import { Target } from "./Icons";

/**
 * Anchors into the single-page sections, in the order the page reads.
 *
 * Short on purpose: the page already scrolls, so the nav's job is to jump to
 * the parts someone is explicitly looking for rather than to enumerate every
 * heading.
 */
const LINKS = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "What I do", href: "/#capabilities" },
  { label: "Work", href: "/#work" },
  { label: "Projects", href: "/#projects" },
  { label: "QA lab", href: "/#qa-lab" },
  { label: "Contact", href: "/#contact" },
];

/**
 * Sticky top bar — frosted glass over the dark surface, so content scrolls
 * under it without the bar turning into a solid block.
 */
export function SiteHeader() {
  return (
    <header className="neu-glass fixed inset-x-0 top-0 z-50 border-b border-line/70">
      <div className="shell flex items-center justify-between gap-4 py-3">
        <Link href="/" className="flex items-center gap-3 rounded-xl">
          <span className="neu-well grid size-11 shrink-0 place-items-center text-brand">
            <Target size={22} weight="bold" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-xl font-semibold leading-tight tracking-tight text-ink">
              {PROFILE.name}
            </span>
            <span className="block text-xs font-medium text-ink-muted">
              {PROFILE.role}
            </span>
          </span>
        </Link>

        {/*
          Shown from `md` up, not `lg`: on a one-page site the nav is the only
          way to jump between sections, and `lg` would leave every tablet and
          small laptop with none at all.
        */}
        <nav
          aria-label="Main"
          className="hidden items-center gap-1 md:flex lg:gap-1.5"
        >
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="neu-btn !min-h-0 !border-transparent !bg-transparent !px-2.5 !py-2 !shadow-none hover:!border-line hover:!bg-brand-tint/60 lg:!px-3"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Keeps the brand pinned left and the nav pinned right. */}
        <span className="flex-1 md:hidden" aria-hidden="true" />
      </div>
    </header>
  );
}
