import { PROFILE } from "@/data/profile";

import { SocialLink, type LinkId } from "./SocialLink";

const LINKS: LinkId[] = ["linkedin", "email"];

/**
 * Footer.
 *
 * A single credit block: who this is, what she does, and the two places she can
 * be reached. No code-host links — the page is Ruchika's, not a developer
 * profile.
 */
export function SiteFooter() {
  return (
    <footer className="mt-24 pb-10">
      <div className="shell flex flex-col gap-6">
        <div className="neu-raised p-6 sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0 max-w-md">
              <p className="font-display text-xl font-semibold tracking-tight text-ink">
                {PROFILE.name}
              </p>
              <p className="mt-2 leading-relaxed text-ink-muted">
                {PROFILE.tagline}
              </p>
            </div>

            <nav aria-label="Social links" className="shrink-0">
              <ul className="flex flex-wrap gap-2.5">
                {LINKS.map((id) => (
                  <li key={id}>
                    <SocialLink id={id} />
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <p className="text-center text-sm leading-relaxed text-ink-faint">
          &copy; 2026 {PROFILE.name} &middot; All rights and ownership reserved
        </p>
      </div>
    </footer>
  );
}
