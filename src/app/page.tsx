import {
  ABOUT,
  ACHIEVEMENTS,
  ARTIFACTS,
  EDUCATION,
  EXPERIENCE,
  EXPERIENCE_INTRO,
  LINKS,
  PROFILE,
  PROCESS,
  PROJECTS,
  PROJECTS_INTRO,
  ROUTES,
  SKILLS_INTRO,
  SKILL_GROUPS,
  SOFT_SKILLS,
  SOFT_SKILLS_INTRO,
  TRAINING,
  WORK_INTRO,
} from "@/data/profile";

import { CapabilityGrid } from "@/components/CapabilityCard";
import { ContactForm } from "@/components/ContactForm";
import {
  BookOpen,
  Briefcase,
  ChartBar,
  Check,
  ChevronRight,
  Document,
  Door,
  Eye,
  ExternalLink,
  GraduationCap,
  Trophy,
  User,
} from "@/components/Icons";
import { ProofLink } from "@/components/ProofLink";
import { ProjectAtlas } from "@/components/ProjectAtlas";
import { QaLab } from "@/components/QaLab";
import { ScrollRing } from "@/components/ScrollRing";
import { Section } from "@/components/Section";
import { SocialLink } from "@/components/SocialLink";

/**
 * Portfolio.
 *
 * A tester's page rather than a résumé rendered as HTML. The order is the
 * order a hiring manager reads in: who this is, what she has actually done,
 * what she can be hired to do, the documents the work produces, and how she
 * works. Qualifications come last because they are the supporting evidence,
 * not the argument.
 *
 * Work samples are labelled samples. A portfolio without them has nothing to
 * judge; a portfolio that pretends a sample is a live client defect is worse
 * than nothing.
 */
export default function HomePage() {
  return (
    <>
      {/* ---- Hero ---- */}
      <section className="shell py-10 sm:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="hero-rise">
            <p className="neu-eyebrow">{PROFILE.role}</p>

            <h1 className="mt-4">{PROFILE.name}</h1>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-muted">
              {PROFILE.headline}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a href={PROFILE.resume} download className="neu-btn neu-btn-primary">
                <Document size={18} weight="bold" />
                Download resume
              </a>
              <a href="#work" className="neu-btn">
                See work samples
                <ChevronRight size={16} weight="bold" />
              </a>
            </div>

            <ul className="mt-7 flex flex-wrap gap-2">
              <li className="neu-capsule neu-capsule-success">
                {PROFILE.availability}
              </li>
              <li className="neu-capsule">BCA, Abhyuday University</li>
              <li className="neu-capsule">
                {PROFILE.location.locality}, {PROFILE.location.region}
              </li>
            </ul>
          </div>

          {/*
            The hero card, rebuilt as a paper profile: a warm cream stage, a
            white nameplate and a circular portrait. It keeps the tester's own
            run sheet as the content, so the reference's editorial calm carries
            real information rather than a decorative headshot.
          */}
          <div className="hero-card-wrap">
            <div className="hero-card">
              <div className="hero-card-inner">
                <div className="hero-card-portrait">
                  <span className="hero-card-orbit" aria-hidden="true">
                    <span className="hero-card-orbit-dot" />
                  </span>
                  {/* eslint-disable-next-line @next/next/no-img-element -- static export has no image optimiser, so next/image is a no-op here. */}
                  <img
                    src={PROFILE.photo}
                    alt={`${PROFILE.name}, ${PROFILE.role}`}
                    width={800}
                    height={1200}
                    className="hero-card-img"
                    fetchPriority="high"
                    decoding="async"
                  />
                </div>

                <div className="hero-card-panel">
                  <div className="hero-card-top">
                    <span className="hero-card-kicker">
                      <span className="hero-card-live" aria-hidden="true" />
                      manual test run
                    </span>
                    <span className="hero-card-pill">
                      <Check size={12} weight="bold" />
                      Covered
                    </span>
                  </div>

                  <p className="hero-card-name">{PROFILE.name}</p>
                  <p className="hero-card-role">{PROFILE.role}</p>

                  <ul className="hero-card-checks">
                    <li className="hero-card-check">
                      <span className="hero-card-check-icon" aria-hidden="true">
                        <Check size={11} weight="bold" />
                      </span>
                      Navigation &amp; links
                    </li>
                    <li className="hero-card-check">
                      <span className="hero-card-check-icon" aria-hidden="true">
                        <Check size={11} weight="bold" />
                      </span>
                      Forms &amp; validation
                    </li>
                    <li className="hero-card-check">
                      <span className="hero-card-check-icon" aria-hidden="true">
                        <Check size={11} weight="bold" />
                      </span>
                      Readability &amp; layout
                    </li>
                    <li className="hero-card-check">
                      <span className="hero-card-check-icon" aria-hidden="true">
                        <Check size={11} weight="bold" />
                      </span>
                      Bugs with repro steps
                    </li>
                  </ul>

                  <div className="hero-card-foot">
                    <span>Tested by hand</span>
                    <span className="hero-card-foot-line" aria-hidden="true" />
                    <span>Reported clearly</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---- Start here ---- */}
      <section className="shell scroll-mt-28 py-12">
        <div className="flex flex-col gap-3">
          <p className="neu-eyebrow">Start here</p>
          <h2>What brings you here?</h2>
          <p className="max-w-2xl leading-relaxed text-ink-muted">
            Three different people read this page for three different reasons.
            Pick whichever one is you and jump to it.
          </p>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-3">
          {ROUTES.map((route) => {
            const Icon = ROUTE_ICON[route.id] ?? Door;
            return (
              <article key={route.id} className="route-card relative p-6">
                <span className="neu-well grid size-12 place-items-center text-brand">
                  <Icon size={24} weight="bold" />
                </span>

                <h3 className="mt-4">{route.title}</h3>
                <p className="leading-relaxed text-ink-muted">{route.blurb}</p>

                <a
                  href={route.href}
                  className="neu-btn mt-auto !min-h-0 w-fit !px-4 !py-2.5 text-sm"
                >
                  {route.action}
                  <ChevronRight size={16} weight="bold" />
                  <span className="route-card-link absolute inset-0" aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      </section>

      {/* ---- About ---- */}
      <Section id="about" eyebrow="About" title="The short version">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="neu-raised p-6 sm:p-8">
            <h3 className="text-2xl">{ABOUT.heading}</h3>
            <div className="prose-studio mt-4">
              {ABOUT.paragraphs.map((paragraph) => (
                <p key={paragraph} className="leading-relaxed text-ink-muted">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {ABOUT.facts.map((fact) => (
              <div key={fact.label} className="neu-inset px-4 py-3.5">
                <p className="data-label">{fact.label}</p>
                <p className="mt-1 break-words text-sm font-medium text-ink">
                  {fact.value}
                </p>
              </div>
            ))}

            <ul className="flex flex-col gap-2.5">
              <li>
                <SocialLink id="linkedin" className="w-full" />
              </li>
              <li>
                <SocialLink id="email" className="w-full" />
              </li>
            </ul>
          </div>
        </div>
      </Section>

      {/* ---- Experience ---- */}
      <Section
        id="experience"
        eyebrow="Track record"
        title="Experience"
        intro={EXPERIENCE_INTRO}
      >
        <div className="flex flex-col gap-5">
          {EXPERIENCE.map((role) => (
            <article key={role.title} className="neu-raised p-6 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <span className="neu-capsule neu-capsule-success">
                    {role.kind}
                  </span>
                  <h3 className="mt-3 text-2xl">
                    {role.href ? (
                      <ProofLink href={role.href}>{role.title}</ProofLink>
                    ) : (
                      role.title
                    )}
                  </h3>
                </div>

                <span className="neu-capsule shrink-0">{role.period}</span>
              </div>

              <p className="mt-3 max-w-3xl leading-relaxed text-ink-muted">
                {role.blurb}
              </p>

              <ul className="mt-4 flex flex-col gap-2.5">
                {role.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 leading-relaxed text-ink-muted"
                  >
                    <Check
                      size={16}
                      weight="bold"
                      className="mt-1.5 shrink-0 text-brand"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      {/* ---- Capabilities ---- */}
      <Section
        id="capabilities"
        eyebrow="What I do"
        title="What you can hire me for"
        intro="Four areas, each with the activities behind it and something you can open and check. A list of adjectives tells you nothing about whether the person will find the bug."
      >
        <CapabilityGrid />

        {/* The flat skill inventory, grouped to mirror the resume. */}
        <div id="skills" className="neu-raised mt-6 scroll-mt-28 p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <ChartBar size={20} weight="bold" className="text-brand" />
            <h3 className="text-xl">Full toolkit</h3>
          </div>
          <p className="mt-2 max-w-3xl leading-relaxed text-ink-muted">
            {SKILLS_INTRO}
          </p>

          <div className="mt-5 grid gap-6 sm:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <div key={group.title}>
                <p className="data-label">{group.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-faint">
                  {group.blurb}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="neu-capsule">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ---- Work samples ---- */}
      <Section
        id="work"
        eyebrow="The work"
        title="Work samples"
        intro={WORK_INTRO}
      >
        <div className="flex flex-col gap-4">
          {ARTIFACTS.map((artifact) => (
            <details
              key={artifact.slug}
              id={`artifact-${artifact.slug}`}
              className="artifact neu-raised scroll-mt-28 overflow-hidden"
            >
              <summary className="flex flex-col gap-3 p-6 sm:p-7">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="neu-capsule neu-capsule-accent">
                    {artifact.kind}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="text-2xl">{artifact.title}</h3>
                    <p className="mt-2 max-w-3xl leading-relaxed text-ink-muted">
                      {artifact.summary}
                    </p>
                  </div>

                  <span className="neu-well mt-1 grid size-9 shrink-0 place-items-center text-brand">
                    <ChevronRight
                      size={18}
                      weight="bold"
                      className="chevron"
                    />
                  </span>
                </div>

                <span className="text-sm font-semibold text-brand-deep">
                  Open the sample
                </span>
              </summary>

              <div className="border-t border-line px-6 pb-6 pt-5 sm:px-7 sm:pb-7">
                <p className="mb-5 rounded-lg border border-line-soft bg-surface-deep px-3.5 py-2.5 text-sm leading-relaxed text-ink-muted">
                  {artifact.note}
                </p>

                <div className="flex flex-col gap-6">
                  {artifact.blocks.map((block) => (
                    <ArtifactBlockView
                      key={`${artifact.slug}-${block.title ?? block.type}`}
                      block={block}
                    />
                  ))}
                </div>
              </div>
            </details>
          ))}
        </div>
      </Section>

      {/* ---- Projects ---- */}
      <Section
        id="projects"
        eyebrow="Projects"
        title="Products I test"
        intro={PROJECTS_INTRO}
      >
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {PROJECTS.map((project, index) => {
            const body = (
              <>
                {/* Card rail: a sequence number and the product type. */}
                <div className="flex items-center justify-between gap-3 border-b border-line-soft px-6 py-3">
                  <span className="flex items-center gap-2">
                    <span
                      className="size-1.5 rounded-full bg-brand/70"
                      aria-hidden="true"
                    />
                    <span className="data-label">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <span className="neu-capsule !py-1">{project.kind}</span>
                </div>

                <div className="flex flex-1 flex-col gap-4 p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-2xl leading-none">{project.name}</h3>
                    {project.href && (
                      <span className="app-card-icon shrink-0" aria-hidden="true">
                        <ExternalLink size={16} weight="bold" />
                      </span>
                    )}
                  </div>

                  <p className="text-sm leading-relaxed text-ink-muted">
                    {project.blurb}
                  </p>

                  <div className="mt-auto pt-1">
                    <p className="data-label">What I check</p>
                    <ul className="mt-2.5 flex flex-col gap-2">
                      {project.checks.map((check) => (
                        <li
                          key={check}
                          className="flex gap-2.5 text-sm leading-relaxed text-ink-muted"
                        >
                          <Check
                            size={14}
                            weight="bold"
                            className="mt-1 shrink-0 text-brand"
                          />
                          {check}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-1 border-t border-line-soft pt-4">
                    {project.href ? (
                      <span className="card-cta">
                        Visit live site
                        <ExternalLink size={15} weight="bold" />
                      </span>
                    ) : (
                      <span className="card-cta card-cta-muted">
                        Demo on request
                        <Eye size={15} weight="bold" />
                      </span>
                    )}
                  </div>
                </div>
              </>
            );

            return project.href ? (
              <a
                key={project.slug}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="app-card group flex flex-col gap-0 focus-visible:outline-2"
              >
                {body}
              </a>
            ) : (
              <article
                key={project.slug}
                className="app-card flex flex-col gap-0"
              >
                {body}
              </article>
            );
          })}
        </div>
      </Section>

      {/* ---- Project atlas ---- */}
      <Section
        id="atlas"
        eyebrow="Project atlas"
        title="Six products, one orbit"
        intro="A spatial index of the same work. Pick a node to bring that product to the top and read what it is, what it is checked for, and where to open it."
      >
        <ProjectAtlas />
      </Section>

      {/* ---- QA Lab ---- */}
      <Section
        id="qa-lab"
        eyebrow="QA lab"
        title="How a defect moves"
        intro="Testing is a loop, not a pass or fail at the end. Turn the wheel from detection through to prevention, then open a product to see the failure modes it is checked for."
      >
        <QaLab />
      </Section>

      {/* ---- Process ---- */}
      <Section
        id="process"
        eyebrow="Process"
        title="How I test"
        intro="A fixed order, and the last step is the one most people skip. Re-testing a fix is what separates a report from a closed ticket."
      >
        <ol className="flex flex-col gap-3">
          {PROCESS.map((step, i) => (
            <li key={step.title} className="neu-raised flex gap-4 p-5 sm:p-6">
              <span className="neu-well grid size-10 shrink-0 place-items-center font-display text-lg font-semibold text-brand">
                {i + 1}
              </span>
              <div className="min-w-0">
                <h3 className="text-lg">{step.title}</h3>
                <p className="mt-1.5 leading-relaxed text-ink-muted">
                  {step.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* ---- Evidence ---- */}
      <Section
        id="evidence"
        eyebrow="Background"
        title="Education and how I work"
        intro="The checkable part: the qualification, what is being learned now, and the habits the testing depends on."
      >
        <div className="flex flex-col gap-8">
          {/* Education */}
          <div className="neu-raised p-6 sm:p-8">
            <div className="flex items-center gap-2.5">
              <span className="neu-well grid size-12 shrink-0 place-items-center text-brand">
                <GraduationCap size={24} weight="bold" />
              </span>
              <h3 className="text-2xl">Education</h3>
            </div>

            <ol className="mt-5 flex flex-col gap-3">
              {EDUCATION.map((entry) => (
                <li
                  key={entry.title}
                  className="neu-inset flex flex-wrap items-start justify-between gap-x-4 gap-y-2 p-4"
                >
                  <div className="min-w-0 flex-1">
                    <h4 className="text-lg leading-tight">{entry.title}</h4>
                    <p className="mt-1 leading-relaxed text-ink-muted">
                      {entry.institution}
                      {entry.place && `, ${entry.place}`}
                      {entry.result && (
                        <>
                          {" — "}
                          <span className="font-semibold text-brand">
                            {entry.result}
                          </span>
                        </>
                      )}
                    </p>
                    {entry.note && (
                      <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                        {entry.note}
                      </p>
                    )}
                  </div>
                  <span className="neu-capsule shrink-0">{entry.period}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Learning */}
          <div>
            <h3 className="text-2xl">{TRAINING.title}</h3>
            <p className="mt-2 max-w-2xl leading-relaxed text-ink-muted">
              {TRAINING.blurb}
            </p>

            <div className="mt-5 flex flex-col gap-3">
              {TRAINING.items.map((item) => (
                <div
                  key={item.title}
                  className="neu-raised flex flex-wrap items-center justify-between gap-3 p-5"
                >
                  <div className="min-w-0">
                    <h4 className="text-lg">{item.title}</h4>
                    <p className="mt-1 text-sm text-ink-muted">{item.org}</p>
                  </div>
                  <span className="neu-capsule shrink-0">{item.period}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Milestones */}
          <div>
            <h3 className="text-2xl">{ACHIEVEMENTS.title}</h3>
            <p className="mt-2 max-w-2xl leading-relaxed text-ink-muted">
              {ACHIEVEMENTS.blurb}
            </p>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {ACHIEVEMENTS.items.map((item) => (
                <div key={item.title} className="neu-raised flex flex-col p-5">
                  <span className="neu-well grid size-10 place-items-center text-brand">
                    <Trophy size={20} weight="bold" />
                  </span>
                  {item.period && (
                    <span className="neu-capsule mt-4 w-fit">{item.period}</span>
                  )}
                  <h4 className="mt-3 text-lg">{item.title}</h4>
                  {item.context && (
                    <p className="mt-1 text-xs font-medium text-ink-faint">
                      {item.context}
                    </p>
                  )}
                  <p className="mt-2 leading-relaxed text-ink-muted">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Soft skills */}
          <div>
            <h3 className="text-2xl">{SOFT_SKILLS.title}</h3>
            <p className="mt-2 max-w-2xl leading-relaxed text-ink-muted">
              {SOFT_SKILLS_INTRO}
            </p>

            <div className="mt-5 grid gap-5 sm:grid-cols-3">
              {SOFT_SKILLS.items.map((group) => (
                <div key={group.title} className="neu-inset p-5">
                  <div className="flex items-center gap-2.5">
                    <User size={18} weight="bold" className="text-brand" />
                    <h4 className="text-lg">{group.title}</h4>
                  </div>
                  <p className="mt-2 leading-relaxed text-ink-muted">
                    {group.blurb}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item} className="neu-capsule">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* ---- Contact ---- */}
      <Section
        id="contact"
        eyebrow="Reach out"
        title="Let's talk testing"
        intro="If you have a site or an app that needs a careful pass, or a tester internship going, I would like to hear about it."
      >
        <div className="neu-raised p-6 text-center sm:p-9">
          <p className="mx-auto max-w-2xl leading-relaxed text-ink-muted">
            Manual testing, clear bug reports, and a UI/UX review that ends in a
            concrete change. The quickest route for a role is the resume; the
            form below gets you a typed answer rather than a PDF read later.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-2.5">
            <a href={PROFILE.resume} download className="neu-btn neu-btn-primary">
              <Document size={18} weight="bold" />
              Download resume
            </a>
            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="neu-btn"
            >
              Connect on LinkedIn
            </a>
          </div>

          <ContactForm />

          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            <SocialLink id="email" />
            <SocialLink id="linkedin" />
          </div>
        </div>
      </Section>

      <ScrollRing />
    </>
  );
}

/** Per-route icon, keyed by the route id in `profile.ts`. */
const ROUTE_ICON: Record<string, typeof Door> = {
  hiring: Briefcase,
  review: Eye,
  work: Document,
};

/**
 * One block inside a work sample.
 *
 * The data file describes each artefact as a small union of blocks (fields, a
 * list, a table) so the three samples can share one renderer instead of three
 * bespoke layouts. A result cell of Pass / Fail / Improve becomes a pill rather
 * than plain text, which is how the status reads at a glance.
 */
function ArtifactBlockView({
  block,
}: {
  block: (typeof ARTIFACTS)[number]["blocks"][number];
}) {
  if (block.type === "table") {
    return (
      <div>
        <h4 className="text-lg">{block.title}</h4>
        <div className="neu-inset-sm mt-3 overflow-x-auto">
          <table className="compare min-w-[38rem]">
            <thead>
              <tr>
                {block.columns.map((column) => (
                  <th key={column} scope="col">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.join("|")}>
                  {row.map((cell, i) => (
                    <td
                      key={`${cell}-${i}`}
                      className={
                        i === 0
                          ? "whitespace-nowrap font-medium text-ink-faint"
                          : "text-ink-muted"
                      }
                    >
                      {cell === "Pass" ||
                      cell === "Fail" ||
                      cell === "Improve" ? (
                        <span
                          className={`status-pill ${
                            cell === "Pass"
                              ? "status-pass"
                              : cell === "Fail"
                                ? "status-fail"
                                : "status-improve"
                          }`}
                        >
                          {cell}
                        </span>
                      ) : (
                        cell
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (block.type === "fields") {
    return (
      <div>
        {block.title && <h4 className="text-lg">{block.title}</h4>}
        <dl className="mt-3 grid gap-3 sm:grid-cols-2">
          {block.rows.map((row) => (
            <div key={row.label} className="neu-inset-sm p-3.5">
              <dt className="data-label">{row.label}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-ink-muted">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    );
  }

  return (
    <div>
      <h4 className="text-lg">{block.title}</h4>
      <ul className="mt-3 flex flex-col gap-2">
        {block.items.map((item) => (
          <li
            key={item}
            className="flex gap-2.5 text-sm leading-relaxed text-ink-muted"
          >
            <Check
              size={15}
              weight="bold"
              className="mt-1 shrink-0 text-brand"
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
