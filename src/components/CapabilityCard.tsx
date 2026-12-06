import { CAPABILITIES, type Capability } from "@/data/profile";

import { ChartBar, Check, Document, Eye, User } from "./Icons";
import { ProofLink } from "./ProofLink";

/**
 * Per-capability icon, keyed by slug.
 *
 * A lookup rather than a field on the data object so `profile.ts` stays plain
 * data with no React import, which is what makes it safe to hand-edit.
 *
 * The four glyphs follow the testing loop: run the checks, write the report,
 * review the interface, hand the finding back. `Check` carries functional
 * testing because a completed check is the unit of the craft.
 */
const CAPABILITY_ICON: Record<string, typeof ChartBar> = {
  functional: Check,
  bugs: Document,
  design: Eye,
  teamwork: User,
};

function FallbackIcon() {
  return <ChartBar size={24} weight="bold" />;
}

/**
 * One capability.
 *
 * Reads bottom-up as an argument: what you get, why it is credible, the
 * activities behind it, and then the artefact you can open. The last line is
 * what separates this from a skills list — anyone can name the activity, and
 * very few can show the document it produces.
 */
export function CapabilityCard({ capability }: { capability: Capability }) {
  const Icon = CAPABILITY_ICON[capability.slug];

  return (
    <article className="neu-raised flex flex-col p-6">
      <div className="flex items-start gap-4">
        <span className="neu-well grid size-14 shrink-0 place-items-center text-brand">
          {Icon ? <Icon size={26} weight="bold" /> : <FallbackIcon />}
        </span>

        <div className="min-w-0 flex-1">
          <h3 className="text-xl">{capability.title}</h3>
          <p className="mt-1.5 leading-relaxed text-ink-muted">
            {capability.summary}
          </p>
        </div>
      </div>

      <p className="mt-4 leading-relaxed text-ink-muted">{capability.detail}</p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {capability.tools.map((tool) => (
          <li key={tool} className="neu-capsule">
            {tool}
          </li>
        ))}
      </ul>

      {/* Pushed to the bottom so the proof aligns across a row of cards. */}
      <div className="mt-auto pt-5">
        <ProofLink href={capability.proof.href}>
          {capability.proof.label}
        </ProofLink>
      </div>
    </article>
  );
}

/** The capabilities grid. Present as a component so the page reads as sections. */
export function CapabilityGrid() {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {CAPABILITIES.map((capability) => (
        <CapabilityCard key={capability.slug} capability={capability} />
      ))}
    </div>
  );
}
