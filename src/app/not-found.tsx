import Link from "next/link";

import { Inbox } from "@/components/Icons";

export default function NotFound() {
  return (
    <div className="shell-narrow flex flex-col items-center py-24 text-center">
      <span className="neu-well grid size-20 place-items-center text-ink-muted">
        <Inbox size={36} weight="bold" />
      </span>

      <h1 className="mt-7 text-4xl">Page not found</h1>
      <p className="mt-3 max-w-md leading-relaxed text-ink-muted">
        That link does not lead anywhere. The portfolio is a single page — the
        sections below cover everything.
      </p>

      <Link href="/" className="neu-btn neu-btn-primary mt-8">
        Back to the top
      </Link>
    </div>
  );
}