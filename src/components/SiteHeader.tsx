"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

import { PROFILE } from "@/data/profile";

import { Close, Menu, Target } from "./Icons";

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
 * Sticky top bar. No solid panel: a soft blush veil fades into the page so the
 * navigation reads as part of the document rather than a floating white strip.
 *
 * Below `md` the pills collapse into a disclosure menu. The panel is inline in
 * the header, so Tab moves from the trigger straight into the links; Escape
 * closes it and returns focus, and a tap outside or a resize back to desktop
 * dismisses it.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      triggerRef.current?.focus();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current?.contains(event.target as Node)) return;
      setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const onChange = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  return (
    <header ref={headerRef} className="site-chrome fixed inset-x-0 top-0 z-50">
      <div className="shell flex items-center justify-between gap-3 py-3">
        <Link href="/" className="flex shrink-0 items-center gap-3 rounded-xl">
          <span className="neu-well grid size-11 shrink-0 place-items-center text-brand">
            <Target size={22} weight="bold" />
          </span>
          <span className="leading-tight">
            <span className="block whitespace-nowrap font-display text-xl font-semibold leading-tight tracking-tight text-ink">
              {PROFILE.name}
            </span>
            <span className="block whitespace-nowrap text-xs font-medium text-ink-muted">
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
          className="hidden items-center gap-1.5 md:flex"
        >
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="nav-pill">
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          ref={triggerRef}
          type="button"
          className="neu-well grid size-11 shrink-0 place-items-center text-brand md:hidden"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? (
            <Close size={20} weight="bold" />
          ) : (
            <Menu size={22} weight="bold" />
          )}
        </button>
      </div>

      {open ? (
        <nav
          id={panelId}
          aria-label="Mobile"
          className="mobile-nav md:hidden"
        >
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="mobile-nav-link"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
