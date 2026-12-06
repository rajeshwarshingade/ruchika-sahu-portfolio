import type { ReactNode } from "react";

/**
 * A titled page section.
 *
 * `intro` is optional so a section can open straight into its content when
 * there is nothing useful to say above it — repeating the heading in prose is
 * noise. `title` is a plain string rather than JSX so an ampersand needs no
 * entity escaping.
 *
 * Was a local function inside `page.tsx`. It became its own module when the
 * capability and process sections needed it too, and two copies of a heading
 * pattern drift apart within a couple of edits.
 */
export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="shell scroll-mt-28 py-12">
      <div className="flex flex-col gap-3">
        <p className="neu-eyebrow w-fit">{eyebrow}</p>
        <h2 className="text-2xl sm:text-3xl">{title}</h2>
        {intro && (
          <p className="max-w-2xl leading-relaxed text-ink-muted">{intro}</p>
        )}
      </div>
      <div className="mt-7">{children}</div>
    </section>
  );
}