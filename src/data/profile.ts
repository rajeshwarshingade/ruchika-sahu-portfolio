/**
 * Everything on the site, in one file.
 *
 * A tester's portfolio rather than a résumé rendered as a web page. The
 * résumé lists duties; this page has to answer the two questions a hiring
 * manager actually has:
 *
 *   1. Can she find the problems a real user would hit, and describe them so a
 *      developer can fix them without a meeting?
 *   2. Is the report trustworthy — does it say what was checked, what was not,
 *      and what the evidence is?
 *
 * So the page leads with what testing she does, shows the documents that
 * testing produces (a bug report, a test-case matrix, a UI review), and only
 * then lists the tools. The work samples are the argument; the skills list is
 * the supporting detail.
 *
 * Editing copy here changes the site; nothing is duplicated in a component.
 */

/**
 * Public assets on a GitHub Pages project repository live under `/<repo>/`,
 * not at the domain root. `next/link` and Next's own bundle assets handle that
 * prefix; a plain `<img src>` and a download link do not. Prefixing here, once,
 * is what stops the portrait and the resume returning 404 on the deployed site
 * while working perfectly in dev.
 */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (path: string) => `${BASE_PATH}${path}`;

export const PROFILE = {
  name: "Ruchika Sahu",
  /** The single label used in metadata and structured data. */
  role: "Tester — Manual & UI/UX",
  /**
   * The two identities, in priority order.
   *
   * Manual testing leads because that is the role being targeted and the thing
   * she does by hand. UI/UX review follows because it is the part of testing
   * that needs judgement rather than a checklist.
   */
  roles: ["Tester", "UI/UX Reviewer"] as const,
  /**
   * Used in <title>.
   *
   * Kept short so a browser tab shows the whole name instead of truncating at
   * the specialisms. The description below carries the keywords that used to
   * crowd the title.
   */
  title: "Ruchika Sahu | Tester",
  /**
   * One sentence that names the outcome, not the tool list.
   *
   * Every applicant writes "manual testing, bug reporting". The differentiator
   * here is the part that makes a report useful: the steps are reproducible,
   * the expected result is stated, and the finding comes with a fix.
   */
  headline:
    "I test websites and apps by hand — the flows, forms and journeys a real person takes — then report what breaks with steps anyone can reproduce.",
  tagline:
    "Manual testing, bug reports a developer can act on, and a second pair of eyes on the interface.",
  location: {
    locality: "Zirniya",
    region: "Khargone, Madhya Pradesh",
    country: "India",
  },
  email: "ruchikavinodsahu@gmail.com",
  /**
   * The portrait and a square crop of the same photo. Served from public/images.
   *
   * Plain `<img>` rather than `next/image`, deliberately: this site is deployed
   * as a static export to GitHub Pages, where there is no image server to
   * optimise through, so `next/image` would emit the same tag with a wrapper
   * around it.
   */
  photo: asset("/images/portrait.jpg"),
  avatar: asset("/images/avatar.jpg"),
  /**
   * The resume served from public/resume. The hero's primary call to action,
   * so the filename stays generic enough to survive a later rewrite.
   */
  resume: asset("/resume/Ruchika_Sahu_Resume.pdf"),
  /** Shown in the hero and in structured data. */
  availability: "Open to Tester Intern roles",
} as const;

export const LINKS = {
  /**
   * LinkedIn is the only profile linked from this site.
   *
   * There is deliberately no GitHub link: the portfolio should read as
   * Ruchika's, and a code host would both distract from the testing work and
   * expose an account that is not the subject of the page.
   */
  linkedin: "https://www.linkedin.com/in/ruchika-sahu-a0868b342/",
  /** Kept for the `mailto:` target. */
  email: "mailto:ruchikavinodsahu@gmail.com",
} as const;

export const ABOUT = {
  heading: "A tester who checks the parts nobody else clicks",
  paragraphs: [
    "I am a BCA student and a Tester at SmallTown Studio, where I test websites and applications by hand. That means opening the screens a real person opens, following the flows they follow, and checking the links, forms, navigation and edge cases against what the feature is supposed to do.",
    "When something breaks, I write it up so it can be fixed without a conversation: the environment, the exact steps, what should have happened, what actually happened, and a screenshot. I also review layouts for readability, consistency and ease of use, because a feature can pass every functional check and still be hard to use.",
    "I use AI assistants to draft test cases, brainstorm scenarios and tighten documentation — then verify the output myself and keep sensitive information out of the prompt. The tool speeds up the first draft; the judgement about whether it is right is still mine.",
  ],
  /** The three-at-a-glance tiles under the about copy. */
  facts: [
    { label: "Email", value: "ruchikavinodsahu@gmail.com" },
    { label: "Studying", value: "BCA, Abhyuday University" },
    { label: "Focus", value: "Manual testing & UI/UX review" },
  ],
} as const;

/** Framing copy for the experience section. */
export const EXPERIENCE_INTRO =
  "One role, run as real testing rather than a course exercise: live websites " +
  "and apps, real users' paths through them, and findings that had to be clear " +
  "enough for a developer to act on.";

export type Experience = {
  /** The role, with the organisation. Shown as the card heading. */
  title: string;
  /** The bare name, for the footer. */
  name: string;
  /** Left-aligned date range. */
  period: string;
  /** Capsule label — the type of work, not the employer. */
  kind: string;
  blurb: string;
  /** Concrete things done. The part that gets read. */
  points: string[];
  /** Live proof, where one exists. */
  href?: string;
  isBusiness: boolean;
};

export const EXPERIENCE: Experience[] = [
  {
    title: "Tester — SmallTown Studio",
    name: "SmallTown Studio",
    period: "2025 — Present",
    kind: "Tester",
    blurb:
      "Hands-on testing of the studio's websites and apps, from the first navigation click to the last form field, with the findings written up for the team that fixes them.",
    points: [
      "Test websites and apps end to end — navigation, links, forms and the journeys a real user takes — against the behaviour the feature is meant to have.",
      "Record what breaks with steps to reproduce, expected and actual results, and screenshots, so a developer can act on the report without a call.",
      "Review layouts for readability, consistency and ease of use, and suggest practical changes rather than listing complaints.",
      "Share observations with the team, follow up on fixes and re-test the affected areas when a change lands.",
    ],
    isBusiness: false,
  },
];

/**
 * Section framing copy.
 *
 * Kept beside the content it introduces so the claims and the lists backing
 * them cannot drift apart.
 */
export const SKILLS_INTRO =
  "Four groups, in the order the work uses them: the checks themselves, the " +
  "report that comes out of them, the judgement about the interface, and the " +
  "tools that support all three.";

/**
 * Technical and working skills.
 *
 * Mirrors the resume's language, because the page and the PDF are read together
 * by anyone checking a claim.
 */
export const SKILL_GROUPS = [
  {
    title: "Manual & website testing",
    blurb:
      "Following the product the way a user would, then pushing at the places they get stuck.",
    items: [
      "Manual Testing",
      "Website Testing",
      "Functional Testing",
      "Navigation & Links",
      "Forms & Validation",
      "User Journeys",
      "Regression Re-testing",
    ],
  },
  {
    title: "Bug reporting & documentation",
    blurb:
      "A finding is only useful if someone else can reproduce it. Everything here exists to make that possible.",
    items: [
      "Bug Reports",
      "Steps to Reproduce",
      "Expected vs Actual",
      "Screenshots",
      "Test Cases",
      "Documentation",
    ],
  },
  {
    title: "UI/UX review",
    blurb:
      "The judgement part: whether a page that works is also clear, consistent and comfortable to use.",
    items: [
      "Usability Review",
      "Layout & Readability",
      "Consistency",
      "Accessibility Basics",
      "Constructive Feedback",
    ],
  },
  {
    title: "Tools & technical",
    blurb:
      "Enough of the stack to understand what was built, and enough AI literacy to use assistants without trusting them blindly.",
    items: [
      "Python",
      "SQL",
      "Basic MERN",
      "Excel",
      "Word",
      "PowerPoint",
      "ChatGPT",
      "Claude",
    ],
  },
] as const;

export const SOFT_SKILLS_INTRO =
  "Testing is mostly patience and honesty: checking the boring path as carefully " +
  "as the interesting one, and saying plainly what you did and did not cover.";

/** The parts of the job that are not tools. */
export const SOFT_SKILLS = {
  title: "How I work",
  items: [
    {
      title: "Attention to detail",
      blurb:
        "Spotting the small inconsistency — a link that goes nowhere, a label that changes case, an error message that never appears.",
      items: ["Detail", "Consistency", "Patience"],
    },
    {
      title: "Clear communication",
      blurb:
        "Writing a finding in plain language, with the evidence attached and the next step obvious, so nobody has to guess what was meant.",
      items: ["Writing", "Reporting", "Follow-up"],
    },
    {
      title: "Quick to learn",
      blurb:
        "New tools and new workflows picked up without hand-holding, and feedback treated as the cheapest way to get better.",
      items: ["Adaptable", "Teamwork", "Positive attitude"],
    },
  ],
} as const;

export type EducationEntry = {
  title: string;
  institution: string;
  period: string;
  /** Percentage, CGPA or result. Empty when not applicable. */
  result?: string;
  /** Location, when it is not the same as every other entry. */
  place?: string;
  /** Short supporting line. */
  note?: string;
  /** Only on the primary degree, and only for structured data. */
  institutionUrl?: string;
};

export const EDUCATION: EducationEntry[] = [
  {
    title: "Bachelor of Computer Applications (BCA)",
    institution: "Abhyuday University",
    period: "2024 — 2027",
    result: "Pursuing",
    place: "Khargone",
    note: "The degree running alongside the testing work.",
    institutionUrl: "https://abhyudayuniversity.ac.in",
  },
  {
    title: "Diploma in Computer Applications (DCA)",
    institution:
      "Makhanlal Chaturvedi National University of Journalism & Communication",
    period: "2024 — 2025",
    result: "63%",
    place: "Bhopal",
  },
  {
    title: "Class XII",
    institution: "Khalsa Academy Higher Secondary School",
    period: "2022 — 2023",
    result: "53%",
    place: "Zirniya",
  },
  {
    title: "Class X",
    institution: "Zirniya Public High School",
    period: "2020 — 2021",
    result: "42%",
    place: "Zirniya",
  },
];

/** The degree itself, for metadata and structured data only. */
export const PRIMARY_EDUCATION = EDUCATION[0];

/** Courses and self-directed learning. */
export const TRAINING = {
  title: "Learning & development",
  blurb:
    "What is being learned now, kept separate from the qualification so the two are not read as the same claim.",
  items: [
    {
      title: "BCA coursework — programming and computer applications",
      org: "Abhyuday University",
      period: "2024 — 2027",
    },
    {
      title: "AI-assisted testing — drafting cases, then verifying them",
      org: "Self-directed practice",
      period: "2025 — Present",
    },
  ],
} as const;

/**
 * Milestones.
 *
 * Two, both checkable from the record above; the section is not padded to look
 * fuller than the history is.
 */
export const ACHIEVEMENTS = {
  title: "Milestones",
  blurb: "Academic and work record during the degree.",
  items: [
    {
      period: "2025 — Present",
      title: "Testing live products at SmallTown Studio",
      context: "Work",
      detail:
        "Moved from practising test cases to testing websites and apps that real people use, and reporting findings the team acts on.",
    },
    {
      period: "2024 — 2025",
      title: "Completed the DCA",
      context: "Qualification",
      detail:
        "A one-year diploma in computer applications alongside the first year of the BCA.",
    },
  ],
};

/*
 * ============================================================================
   Audience routing, capabilities and process
   ---------------------------------------------------------------------------
   Everything above describes the CV. Everything below describes the decision,
   which is what a visitor actually arrives to make.
   ============================================================================
 */

export type Route = {
  id: string;
  /** Who this is for, in the words the visitor would use for themselves. */
  title: string;
  /** What this visitor will find if they follow it. */
  blurb: string;
  /** The section that answers this visitor. */
  href: string;
  /** The action this visitor most likely wants next. */
  action: string;
};

export const ROUTES: Route[] = [
  {
    id: "hiring",
    title: "Hiring a tester",
    blurb:
      "The role, what it involves day to day, and a resume that matches this page.",
    href: "#experience",
    action: "See the experience",
  },
  {
    id: "review",
    title: "Need a second pair of eyes",
    blurb:
      "What I check, how I report it, and how a fix gets verified afterwards.",
    href: "#capabilities",
    action: "See what I do",
  },
  {
    id: "work",
    title: "Reviewing my work",
    blurb:
      "A bug report, a test-case matrix and a UI review — the documents testing actually produces.",
    href: "#work",
    action: "See work samples",
  },
];

/**
 * What she can actually be hired to do.
 *
 * The replacement for a flat list of skills as the main answer to "what can she
 * do". Each capability names the outcome and the artefact that proves it, so a
 * reader can judge the work rather than the adjectives.
 */
export type Capability = {
  slug: string;
  title: string;
  /** The outcome, in one line. */
  summary: string;
  /** Why that outcome is credible, in a couple of sentences. */
  detail: string;
  /** The activities behind it. Evidence for the claim, not the claim. */
  tools: string[];
  /** Where the claim can be checked. */
  proof: { label: string; href: string };
};

export const CAPABILITIES: Capability[] = [
  {
    slug: "functional",
    title: "Manual and functional testing",
    summary:
      "Following the product the way a user would, then pushing at the places they get stuck.",
    detail:
      "I open the app, follow the navigation, fill the forms, submit them, go " +
      "back, and try the path a hurried user actually takes. A feature passes " +
      "only when it behaves the way it was meant to on the screen a real person " +
      "sees — not just in the happy path the developer tested.",
    tools: [
      "Manual Testing",
      "Website Testing",
      "Navigation & Links",
      "Forms & Validation",
      "User Journeys",
    ],
    proof: { label: "Test-case matrix", href: "#artifact-test-matrix" },
  },
  {
    slug: "bugs",
    title: "Bug reports a developer can act on",
    summary:
      "Steps to reproduce, expected versus actual, and the evidence — written so the fix does not need a meeting.",
    detail:
      "A bug report is a handover. I record the environment, the shortest set " +
      "of steps that reproduces the problem, what should have happened, what " +
      "did happen, and a screenshot or recording. If I cannot reproduce it " +
      "reliably, the report says so rather than implying a certainty I do not " +
      "have.",
    tools: [
      "Bug Reports",
      "Steps to Reproduce",
      "Expected vs Actual",
      "Screenshots",
      "Documentation",
    ],
    proof: { label: "Sample bug report", href: "#artifact-bug-report" },
  },
  {
    slug: "design",
    title: "UI/UX review that ends in a fix",
    summary:
      "Layout, readability, consistency and ease of use, reviewed and written up as concrete changes.",
    detail:
      "A page can pass every functional check and still be hard to use. I look " +
      "at spacing, contrast, label wording, empty states and whether the same " +
      "action looks the same everywhere. Each observation comes with a " +
      "specific recommendation, because \"feels cluttered\" is not a finding " +
      "anyone can act on.",
    tools: [
      "Usability Review",
      "Layout & Readability",
      "Consistency",
      "Accessibility Basics",
    ],
    proof: { label: "Sample UI review", href: "#artifact-ui-review" },
  },
  {
    slug: "teamwork",
    title: "Clear feedback, followed through",
    summary:
      "Findings shared in the open, fixes re-tested, and the loop closed before the ticket is called done.",
    detail:
      "Testing is a conversation with the people building the thing. I share " +
      "observations in plain language, separate a blocker from a nitpick, and " +
      "re-test the affected areas once a fix lands — because a bug marked " +
      "closed without a re-check is a bug waiting to come back.",
    tools: ["Communication", "Prioritisation", "Follow-up", "Regression Re-testing"],
    proof: { label: "How I test", href: "#process" },
  },
];

export type ProcessStep = {
  title: string;
  detail: string;
};

export const PROCESS: ProcessStep[] = [
  {
    title: "Understand",
    detail:
      "Before testing anything, the feature and its expected behaviour get " +
      "pinned down: what is this meant to do, who does it, and what counts as " +
      "broken. A test without an expected result is just clicking.",
  },
  {
    title: "Explore",
    detail:
      "The common paths first, then the edges: empty fields, long input, back " +
      "buttons, refreshing mid-flow, the smallest and largest screen the app " +
      "claims to support.",
  },
  {
    title: "Record",
    detail:
      "Anything unexpected is captured immediately — steps, environment, " +
      "expected, actual, screenshot — while it is still reproducible. A bug " +
      "written from memory is a bug half lost.",
  },
  {
    title: "Report",
    detail:
      "Findings are written up constructively and ordered by impact, with the " +
      "blockers separated from the polish. Each one says what was checked and " +
      "what was not.",
  },
  {
    title: "Re-check",
    detail:
      "When a fix lands, the original steps are re-run and the surrounding " +
      "area is checked for regressions. The ticket closes when the behaviour " +
      "is verified, not when the code merges.",
  },
];

export const WORK_INTRO =
  "Three examples of the documents testing produces: a bug report, a test-case " +
  "matrix and a UI review. They are worked samples, labelled as such — the " +
  "point is the format and the reasoning, not a claim about a live defect.";

/**
 * Work samples.
 *
 * Rendered as a small set of blocks so one component can lay out a bug report,
 * a test matrix and a review without three bespoke templates. The union is
 * discriminated on `type`.
 */
export type ArtifactBlock =
  | {
      type: "fields";
      title?: string;
      rows: { label: string; value: string }[];
    }
  | { type: "list"; title: string; items: string[] }
  | {
      type: "table";
      title: string;
      columns: string[];
      rows: string[][];
    };

export type Artifact = {
  slug: string;
  kind: string;
  title: string;
  summary: string;
  /** Honest label: these are worked samples, not live defect claims. */
  note: string;
  blocks: ArtifactBlock[];
};

export const ARTIFACTS: Artifact[] = [
  {
    slug: "bug-report",
    kind: "Bug report · sample",
    title: "Sign-up form accepts an invalid email",
    summary:
      "How I document a defect: the environment, the shortest reproduction, the expected result beside the actual one, and the evidence attached.",
    note:
      "Illustrative sample using a placeholder app. It shows the report format, not a defect in anyone's live product.",
    blocks: [
      {
        type: "fields",
        title: "Report header",
        rows: [
          { label: "ID", value: "QA-014" },
          { label: "Severity", value: "Major" },
          { label: "Priority", value: "High" },
          { label: "Status", value: "Open" },
          {
            label: "Environment",
            value: "Chrome 131 · Android 14 · 390 × 844",
          },
        ],
      },
      {
        type: "list",
        title: "Steps to reproduce",
        items: [
          "Open the sign-up page.",
          "Enter “ruchika@” in the Email field.",
          "Tap “Create account”.",
          "Watch the validation on the field and on submit.",
        ],
      },
      {
        type: "fields",
        title: "Expected vs actual",
        rows: [
          {
            label: "Expected",
            value:
              "An inline error under the field — “Enter a valid email address” — and the form does not submit.",
          },
          {
            label: "Actual",
            value:
              "The form submits and creates an account with the invalid address.",
          },
        ],
      },
      {
        type: "list",
        title: "Attached evidence",
        items: [
          "Screenshot of the submitted state.",
          "Console log at the moment of submission.",
          "10-second screen recording of the full path.",
        ],
      },
      {
        type: "list",
        title: "Suggested fix",
        items: [
          "Validate the address on blur and again on submit, so the field cannot be bypassed.",
          "Keep the entered value so the user does not retype it.",
          "Announce the error through an aria-live region for screen-reader users.",
        ],
      },
    ],
  },
  {
    slug: "test-matrix",
    kind: "Test cases · sample",
    title: "The matrix I run before calling a build testable",
    summary:
      "A compact checklist across navigation, forms, empty states and mobile layout, with the result of each check recorded rather than assumed.",
    note:
      "Illustrative sample. The rows show the shape of the checklist, not results from a specific release.",
    blocks: [
      {
        type: "table",
        title: "Functional checks",
        columns: ["ID", "Area", "What I check", "Result"],
        rows: [
          [
            "TC-01",
            "Navigation",
            "Every header and footer link opens the intended page, with no 404s.",
            "Pass",
          ],
          [
            "TC-02",
            "Forms",
            "Required fields block submission and show a clear message.",
            "Pass",
          ],
          [
            "TC-03",
            "Forms",
            "Invalid email and phone input is rejected with an inline error.",
            "Fail",
          ],
          [
            "TC-04",
            "Navigation",
            "The back button returns to the previous step without losing the form.",
            "Pass",
          ],
          [
            "TC-05",
            "Empty states",
            "A list with no items shows guidance, not a blank panel.",
            "Improve",
          ],
          [
            "TC-06",
            "Mobile",
            "At 390 px wide, no text overlaps and no button is cut off.",
            "Pass",
          ],
          [
            "TC-07",
            "Keyboard",
            "Every control is reachable with Tab and shows a visible focus ring.",
            "Pass",
          ],
          [
            "TC-08",
            "Errors",
            "A failed request explains what happened and offers a retry.",
            "Fail",
          ],
        ],
      },
      {
        type: "list",
        title: "How the result is recorded",
        items: [
          "Pass — the expected behaviour was observed on the tested environment.",
          "Fail — the actual behaviour differs; a bug report is linked.",
          "Improve — it works, but a usability change would make it clearer.",
        ],
      },
    ],
  },
  {
    slug: "ui-review",
    kind: "UI/UX review · sample",
    title: "A page review, written as fixes",
    summary:
      "Observations on layout, readability and consistency, each paired with a concrete change and a severity so the team can decide what to do first.",
    note:
      "Illustrative sample on a generic page layout. The recommendations are the deliverable; the page is not a client's.",
    blocks: [
      {
        type: "table",
        title: "Findings",
        columns: ["Severity", "Finding", "Recommendation"],
        rows: [
          [
            "High",
            "The primary button and the secondary button look identical, so the next action is ambiguous.",
            "Give the primary action a filled, high-contrast treatment and keep the secondary outlined.",
          ],
          [
            "Medium",
            "Body text runs the full width of a wide screen, well past a comfortable line length.",
            "Cap the prose measure around 65–75 characters and let the surrounding space breathe.",
          ],
          [
            "Medium",
            "Error messages appear only as a red border, with no text.",
            "Add a short message beside the field and connect it with aria-describedby.",
          ],
          [
            "Low",
            "Labels switch between sentence case and Title Case across screens.",
            "Pick one convention and apply it to every label and button.",
          ],
          [
            "Low",
            "The empty state shows nothing but whitespace.",
            "Explain what will appear here and offer the first action to create it.",
          ],
        ],
      },
      {
        type: "list",
        title: "What I check first",
        items: [
          "Can a new user tell what the page is for within a few seconds?",
          "Is the most important action the most visually prominent one?",
          "Does the same thing look and behave the same way in every place it appears?",
          "Is text readable at default size, on a phone, without zooming?",
          "Can every interactive element be reached and seen with a keyboard?",
        ],
      },
    ],
  },
];

/* ==========================================================================
   Projects
   --------------------------------------------------------------------------
   The live products the testing is actually done on. Every card names what
   gets checked rather than describing the product as a build, because this is
   a tester's page: the product is the subject, the checks are the work.

   Card order runs from the most-used app outward: the studio's own Android
   products first, then the analytics dashboard, then the storefront.
   ========================================================================== */

/** One failure mode tested for on a product, never a claimed bug. */
export type ProjectRisk = {
  label: string;
  /** What can go wrong. */
  risk: string;
  /** What is actually checked to catch it. */
  check: string;
  /** A change that would remove the risk for good. */
  improvement: string;
};

export type Project = {
  slug: string;
  name: string;
  /** What kind of product it is. */
  kind: string;
  /** One or two lines on what the product does. */
  blurb: string;
  /** The specific things checked on it. This is the card's substance. */
  checks: string[];
  /** Common failure modes tested for on this product. */
  riskAreas: ProjectRisk[];
  /** Live product, where a public one exists. */
  href?: string;
};

export const PROJECTS_INTRO =
  "The apps, dashboards and storefronts from the studio's portfolio — the " +
  "things the manual testing is done on. Each card lists what I actually " +
  "check, so the claim can be read against the product behind the link.";

export const PROJECTS: Project[] = [
  {
    slug: "velo-track",
    name: "VELO TRACK",
    kind: "Android app · Web app",
    blurb:
      "An offline cycling log with several rides per day, a one-line food diary and shareable cards. No account, no GPS, no network calls.",
    checks: [
      "Several rides on one day, with derived stop time and average speed",
      "Dates and times across midnight, including the +1 day case",
      "Food diary entries staying attached to the right day",
      "Empty states on a fresh install, and both themes",
    ],
    riskAreas: [
      {
        label: "Multi-ride day",
        risk: "Two rides on the same day overwrite each other, or average speed is computed from one ride only.",
        check: "Log two rides in a day, then confirm both persist and the day's stop time and average recalculate across both.",
        improvement: "Show a per-day ride count and a combined summary row above the ride list.",
      },
      {
        label: "Midnight",
        risk: "A ride started before midnight is filed on the wrong day, or the +1 day stop time is lost.",
        check: "Start a ride at 23:55, end it after midnight, and confirm the date, duration and stop time.",
        improvement: "Print the start and end date whenever they differ.",
      },
      {
        label: "Food diary",
        risk: "An entry saved near midnight attaches to the previous or the next day.",
        check: "Add entries on both sides of midnight and confirm each lands on the day that was selected.",
        improvement: "Show the stored date beside every entry so a mismatch is visible.",
      },
      {
        label: "Empty state",
        risk: "A fresh install shows blank panels with no hint of the first action.",
        check: "Install clean, open every tab, and confirm the empty copy and a one-tap first action.",
        improvement: "Add a 'log first ride' prompt to the empty state.",
      },
      {
        label: "Theme contrast",
        risk: "Text or icons disappear in one of the two themes.",
        check: "Switch themes on every screen and measure text against its background.",
        improvement: "Keep a contrast table for both themes and recheck it on each release.",
      },
    ],
    href: "https://velo-track.vercel.app/",
  },
  {
    slug: "studyflow",
    name: "StudyFlow",
    kind: "Android app",
    blurb:
      "A focus timer and weekly timetable that records the study sessions that happened — and the ones that were missed, with the reason.",
    checks: [
      "Timer accuracy while the app is backgrounded or the screen locks",
      "Weekly timetable and subject-level totals adding up",
      "Missed-session reasons recorded without blocking the next session",
      "Heatmap and insight screens at small screen widths",
    ],
    riskAreas: [
      {
        label: "Background timer",
        risk: "The timer drifts or stops when the app is backgrounded or the screen locks.",
        check: "Start a session, lock the screen for ten minutes, then compare the recorded time with the clock.",
        improvement: "Show a 'running since' timestamp so drift is visible on the screen.",
      },
      {
        label: "Weekly totals",
        risk: "Subject totals do not sum to the weekly total, or a session is counted twice.",
        check: "Add sessions across several subjects and reconcile every total against the session list.",
        improvement: "Add a visible 'total = sum of subjects' check line.",
      },
      {
        label: "Missed sessions",
        risk: "Marking a session missed blocks or deletes the next one.",
        check: "Miss a session, record a reason, then start the next and confirm both survive.",
        improvement: "Keep missed sessions in a separate review list instead of the live timetable.",
      },
      {
        label: "Heatmap width",
        risk: "Heatmap cells or labels collapse or overflow on a narrow phone.",
        check: "Open the heatmap at 320 and 390 pixels wide and confirm square cells and readable labels.",
        improvement: "Fall back to a weekly list below 360 pixels.",
      },
      {
        label: "Session edit",
        risk: "Editing a past session leaves the old duration inside the totals.",
        check: "Edit a session's duration and confirm the totals update with no duplicate row.",
        improvement: "Recalculate totals from the session list rather than a stored sum.",
      },
    ],
    href: "https://small-town-studio.vercel.app/apps/studyflow",
  },
  {
    slug: "kiranatrack",
    name: "KiranaTrack",
    kind: "Android app · Web app",
    blurb:
      "Billing, stock and expiry tracking for a kirana store, with reorder suggestions read from the shop's own sales numbers.",
    checks: [
      "Billing totals, line items and rounding on a full cart",
      "Stock and expiry calculations after a sale, return and edit",
      "Reorder recommendations matching the stock on hand",
      "The web app's layout and forms on a phone-sized screen",
    ],
    riskAreas: [
      {
        label: "Cart totals",
        risk: "The billing total ignores a line, or rounding drifts by a rupee.",
        check: "Build a full cart with odd prices and quantities, then recompute the total by hand.",
        improvement: "Show subtotal, tax and round-off as separate rows.",
      },
      {
        label: "Stock after sale",
        risk: "Stock does not decrement, or a return adds the wrong amount.",
        check: "Sell, return and edit an item, comparing stock after each step.",
        improvement: "Show a stock movement log per item with a running balance.",
      },
      {
        label: "Expiry order",
        risk: "Expired stock is counted as sellable, or the wrong batch expires first.",
        check: "Create batches with near dates and confirm the expiry order and warnings.",
        improvement: "Flag near-expiry items on the dashboard before they reach the counter.",
      },
      {
        label: "Reorder advice",
        risk: "A reorder suggestion ignores stock on hand or is built from stale sales.",
        check: "Change stock and sales, then confirm the suggestion changes with them.",
        improvement: "Show the inputs behind each suggestion so it can be argued with.",
      },
      {
        label: "Mobile forms",
        risk: "Fields overlap or the save button hides behind the keyboard on a phone.",
        check: "Fill every form at 360 pixels wide with the on-screen keyboard open.",
        improvement: "Keep a sticky save bar above the keyboard.",
      },
    ],
    href: "https://kiranatrack-web-app.vercel.app/",
  },
  {
    slug: "ola-ride-analytics",
    name: "OLA Ride Analytics",
    kind: "Dashboard",
    blurb:
      "A ride-booking dashboard over 50,000 records: booking volume, fares, distance, ratings and cancellations by vehicle type, zone and payment method.",
    checks: [
      "Filters and cross-filtering returning the expected subset",
      "Chart totals reconciling with the underlying dataset",
      "Zero and empty-result states rather than a blank panel",
      "Legends, axis labels and table text readable without zooming",
    ],
    riskAreas: [
      {
        label: "Filters",
        risk: "A filter returns the wrong subset or silently resets another filter.",
        check: "Apply each filter alone, then combine them, comparing row counts with the table.",
        improvement: "Show active filters as removable chips above the dashboard.",
      },
      {
        label: "Chart totals",
        risk: "Chart totals do not match the table or the underlying rows.",
        check: "Sum the table by hand and compare it with the chart and the headline tiles.",
        improvement: "Print the row count under every chart.",
      },
      {
        label: "Empty results",
        risk: "A filter with no matches leaves a blank panel that looks broken.",
        check: "Filter to an impossible combination and confirm a clear empty state.",
        improvement: "Offer a 'clear filters' action inside the empty state.",
      },
      {
        label: "Readability",
        risk: "Axis labels, legends or table text are too small or get clipped.",
        check: "Read every chart at 100 percent zoom and confirm no label is truncated.",
        improvement: "Let any chart expand to full width on demand.",
      },
      {
        label: "Cross-filter",
        risk: "Clicking a chart segment filters the wrong field or drops the first filter.",
        check: "Click one segment, then a second, and confirm both filters are applied.",
        improvement: "Show a breadcrumb of the current drill path with a reset.",
      },
    ],
  },
  {
    slug: "taskpulse",
    name: "TaskPulse",
    kind: "Android app",
    blurb:
      "A to-do list built around the moment a task is due: live countdown, lead time, stacked nudges and a snooze that keeps the task in play.",
    checks: [
      "Reminders firing at the chosen lead time, including after a reboot",
      "Snooze keeping the task in play instead of closing it",
      "Category icons and tones applying consistently",
      "Times shown with AM/PM everywhere they appear",
    ],
    riskAreas: [
      {
        label: "Reminder time",
        risk: "A reminder fires at the wrong lead time or not at all.",
        check: "Set each lead time and confirm the alert lands on the exact minute.",
        improvement: "Show 'next alert at' on every scheduled task.",
      },
      {
        label: "After reboot",
        risk: "Scheduled reminders are lost when the phone restarts.",
        check: "Schedule a reminder, reboot the device, then wait and confirm it still fires.",
        improvement: "Reschedule on boot and show a restored reminder notice.",
      },
      {
        label: "Snooze",
        risk: "Snooze closes the task instead of keeping it in play.",
        check: "Snooze a due task and confirm it returns and stays open.",
        improvement: "Show the snooze count on the task so repeat delays are visible.",
      },
      {
        label: "Category tones",
        risk: "A category's icon or colour applies on one screen but not another.",
        check: "Set each category, then check the list, the detail and the reminder.",
        improvement: "Preview the icon and tone inside the category picker.",
      },
      {
        label: "Time format",
        risk: "A time shows in 24-hour form in one place and 12-hour form in another.",
        check: "Compare every time display belonging to the same task.",
        improvement: "Format every time through one shared helper.",
      },
    ],
    href: "https://small-town-studio.vercel.app/apps/taskpulse",
  },
  {
    slug: "vanya-roots",
    name: "Vanya Roots Cactus",
    kind: "E-commerce site",
    blurb:
      "A farmer-direct storefront for fresh Opuntia pads, sold from 5 kg to 1,000 kg to farming, research and skincare buyers.",
    checks: [
      "Product pages, pricing and weight ranges reading correctly",
      "Enquiry and order forms validating before they submit",
      "Mobile layout and navigation across the catalogue",
      "Contact paths reaching the right destination",
    ],
    riskAreas: [
      {
        label: "Price & weight",
        risk: "A weight range shows the wrong price, or two ranges overlap.",
        check: "Open every weight option and compare the price and unit with the price list.",
        improvement: "Show the price per kilogram beside every option.",
      },
      {
        label: "Enquiry form",
        risk: "The form submits empty, or the message is lost when validation fails.",
        check: "Submit empty, invalid and valid entries, confirming each outcome.",
        improvement: "Keep the entered values after a validation error.",
      },
      {
        label: "Mobile catalogue",
        risk: "Product images or navigation overflow on a phone.",
        check: "Browse the whole catalogue at 390 pixels wide and follow every nav path.",
        improvement: "Move filters into a bottom sheet on small screens.",
      },
      {
        label: "Contact paths",
        risk: "A contact link opens the wrong app or a dead address.",
        check: "Tap every contact path on a phone and on desktop.",
        improvement: "Add a copy-to-clipboard fallback beside the address.",
      },
      {
        label: "Confirmation",
        risk: "No confirmation follows an enquiry, so the buyer sends it twice.",
        check: "Submit an enquiry and confirm a visible acknowledgement appears.",
        improvement: "Show a reference number and an expected reply time.",
      },
    ],
    href: "https://vanyarootscactus.vercel.app/",
  },
];

/* ==========================================================================
   QA Lab
   --------------------------------------------------------------------------
   How a defect moves through testing, plus the failure patterns that recur.
   None of this is a report on a named product: the stages are craft, and each
   product's risk areas are things tested for, not bugs that were found.
   ========================================================================== */

export type QaItem = {
  label: string;
  /** What a visitor sees when it goes wrong. */
  symptom: string;
  /** Why it happens. */
  cause: string;
  /** The correction. */
  fix: string;
  /** The habit that stops it recurring. */
  prevent: string;
};

export type QaStage = {
  id: string;
  label: string;
  kicker: string;
  summary: string;
  items: QaItem[];
};

export const QA_STAGES: QaStage[] = [
  {
    id: "detect",
    label: "Detect",
    kicker: "Stage 01",
    summary:
      "Something is wrong. The first job is to notice it before a user does, then describe what was seen without guessing at the cause.",
    items: [
      {
        label: "Functional break",
        symptom:
          "A button does nothing, a form will not submit, or a saved record disappears on reload.",
        cause:
          "A handler is unwired, a validation branch rejects valid input, or the save never reaches storage.",
        fix:
          "Reproduce it, log the exact action and any console error, and hand the developer the failing path.",
        prevent:
          "A smoke pass over every primary action before any build is called done.",
      },
      {
        label: "Visual drift",
        symptom:
          "Text overlaps, a card jumps out of line, or a section is clipped at one width.",
        cause:
          "Fixed widths, missing wrapping, or a layout only ever checked at the designer's own screen size.",
        fix:
          "Measure the element, find the width where it breaks, and report the breakpoint with a screenshot.",
        prevent:
          "Check every screen at 320, 390, 768, 1024 and 1440 before sign-off.",
      },
      {
        label: "Data mismatch",
        symptom:
          "A total does not match its rows, a count is off by one, or a filter shows the wrong set.",
        cause:
          "A stale cached value, rounding applied in the wrong place, or two sources of truth.",
        fix:
          "Recompute by hand from the raw rows and attach both numbers to the report.",
        prevent:
          "Every screen that shows a total also shows the count it is derived from.",
      },
    ],
  },
  {
    id: "reproduce",
    label: "Reproduce",
    kicker: "Stage 02",
    summary:
      "A bug you cannot trigger again is a rumour. Reproduce it from a clean state, on a named device, with the steps written down.",
    items: [
      {
        label: "Exact steps",
        symptom: "The developer cannot make the bug happen from the report.",
        cause:
          "The report records the result but not the order of actions that produced it.",
        fix:
          "Rewrite as numbered steps from a known starting state, one action per line.",
        prevent:
          "Capture the steps while testing, not from memory afterwards.",
      },
      {
        label: "Environment",
        symptom: "The bug appears on one phone or browser and nowhere else.",
        cause:
          "The report omits device, operating system, browser version, network and account state.",
        fix:
          "Add a short environment block and try the same steps on a second device.",
        prevent:
          "Keep a standing test matrix of the devices that are actually supported.",
      },
      {
        label: "Intermittent",
        symptom: "It fails maybe one time in five and never on demand.",
        cause:
          "A race between a request and a render, or state left over from an earlier session.",
        fix:
          "Log the time and state of each attempt, then narrow the window until it fails reliably.",
        prevent:
          "Treat a flaky case as a real defect, never as noise.",
      },
    ],
  },
  {
    id: "report",
    label: "Report",
    kicker: "Stage 03",
    summary:
      "The report is the product of testing. It has to survive being read by someone who was not there.",
    items: [
      {
        label: "Title & severity",
        symptom: "A wall of text in the title, or every bug marked critical.",
        cause:
          "No agreed severity scale, so priority is guessed differently by every reporter.",
        fix:
          "One line naming the broken behaviour, then severity set against impact and reach.",
        prevent: "A shared severity table with one example per level.",
      },
      {
        label: "Steps",
        symptom: "The report has the expected result but no route to it.",
        cause:
          "Screenshots pasted without the actions that led to them.",
        fix:
          "Preconditions, numbered steps, expected, actual and evidence, in that order.",
        prevent:
          "A report template that will not submit with an empty steps field.",
      },
      {
        label: "Expected vs actual",
        symptom: "The developer fixes something adjacent to the real problem.",
        cause:
          "The report says 'broken' instead of what should have happened.",
        fix:
          "State the expected outcome and quote the actual text or value.",
        prevent:
          "Every report carries both fields, even for an obvious bug.",
      },
    ],
  },
  {
    id: "fix",
    label: "Fix",
    kicker: "Stage 04",
    summary:
      "Testing does not stop when the ticket changes hands. The fix is reviewed for cause, scope and blast radius.",
    items: [
      {
        label: "Root cause",
        symptom: "The same bug returns a week after it was closed.",
        cause:
          "The symptom was patched, not the condition that produced it.",
        fix:
          "Ask for the cause in the fix note, then check the explanation against the steps.",
        prevent:
          "A fix is only closed with a one-line cause on the ticket.",
      },
      {
        label: "Regression risk",
        symptom: "A fix breaks a screen nobody thought was connected.",
        cause:
          "Shared state or a shared component changed for one caller.",
        fix:
          "List what else uses the changed path and re-test those screens.",
        prevent:
          "A short blast-radius note on every fix that touches shared code.",
      },
      {
        label: "Fix scope",
        symptom: "A small fix arrives bundled with unrelated changes.",
        cause:
          "The developer cleans up while in the file, mixing concerns in one change.",
        fix:
          "Ask for the fix alone, so it can be verified and reverted on its own.",
        prevent: "One behaviour per change, reviewed before merge.",
      },
    ],
  },
  {
    id: "retest",
    label: "Retest",
    kicker: "Stage 05",
    summary:
      "A fix is a claim until it is re-run. Same steps, clean state, and the cases around it.",
    items: [
      {
        label: "Original case",
        symptom:
          "A fix is marked done without anyone re-running the failing steps.",
        cause: "The ticket moves on trust instead of evidence.",
        fix:
          "Run the exact original steps from a clean state and record the result.",
        prevent:
          "A fix cannot close without a retest line naming who ran it.",
      },
      {
        label: "Around the fix",
        symptom:
          "The original case passes but the neighbouring cases now fail.",
        cause:
          "Only the reported path was retested, not the family around it.",
        fix:
          "Re-run the sibling cases, plus the empty and error states.",
        prevent:
          "Retest the whole test case, not just the failing step.",
      },
      {
        label: "Other device",
        symptom: "Fixed on desktop, still broken on a phone.",
        cause:
          "A device-specific path was never in the original repro.",
        fix:
          "Re-run the case on the smallest and the largest supported screens.",
        prevent:
          "Add the device to the case so the next retest includes it.",
      },
    ],
  },
  {
    id: "prevent",
    label: "Prevent",
    kicker: "Stage 06",
    summary:
      "Only prevention lowers the next defect count. A closed ticket with no case behind it teaches nothing.",
    items: [
      {
        label: "Test case",
        symptom:
          "The same defect is found again months later by someone else.",
        cause: "The case lived in a chat message and died there.",
        fix:
          "Write the steps into the suite with the expected result and link the ticket.",
        prevent: "Every confirmed bug leaves a case behind.",
      },
      {
        label: "Checklist",
        symptom: "A whole class of defect keeps slipping through.",
        cause:
          "The checklist covers features, not the failure modes behind them.",
        fix:
          "Add the failure mode as a line item with a concrete check.",
        prevent: "Review the checklist after every escaped bug.",
      },
      {
        label: "Guardrail",
        symptom:
          "A rule exists in a document nobody reads before shipping.",
        cause:
          "Prevention depends on memory rather than a step in the process.",
        fix:
          "Turn the rule into a required field, a test, or an item on the release list.",
        prevent:
          "Automate the check where the cost is low; keep the rest on the release gate.",
      },
    ],
  },
];

/** Defect categories, as a share of what manual testing tends to catch. */
export const QA_CHART_CATEGORIES = [
  { label: "Validation & input", value: 28 },
  { label: "Layout & responsive", value: 22 },
  { label: "Data & totals", value: 20 },
  { label: "State & session", value: 17 },
  { label: "Performance & loading", value: 13 },
];

/** Where a defect is caught decides what it costs to fix. Relative units. */
export const QA_CHART_COSTS = [
  { label: "Design review", value: 1 },
  { label: "Development", value: 4 },
  { label: "QA", value: 10 },
  { label: "Staging", value: 25 },
  { label: "Production", value: 60 },
];

/** Symptom to prevention, for three failures every tester meets. */
export const QA_FLOWS = [
  {
    id: "form",
    label: "Form accepts bad input",
    symptom:
      "An empty or malformed field submits without a message, or the error appears somewhere else.",
    cause:
      "Validation runs on the server only, or the client rule checks a different field from the one being submitted.",
    fix:
      "Validate on submit and on blur, show the message beside the field, and keep the entered values.",
    prevent:
      "One shared validation schema used by both the form and the endpoint.",
  },
  {
    id: "totals",
    label: "Totals do not add up",
    symptom:
      "The cart total differs from the line items by a small amount, or a count is off by one.",
    cause:
      "Rounding applied per line and again on the sum, or a stored total that was never recalculated.",
    fix:
      "Compute the total from the current lines in one place and show the row count beside it.",
    prevent:
      "A test case that recomputes every total from its raw rows.",
  },
  {
    id: "mobile",
    label: "Layout breaks on mobile",
    symptom:
      "A card overflows the screen, or the save button hides under the keyboard.",
    cause:
      "Fixed pixel widths and no test below tablet size.",
    fix:
      "Use wrapping and min-width zero, then test at 360 pixels with the keyboard open.",
    prevent:
      "Every screen checked at 320 and 390 pixels before sign-off.",
  },
];

/** How testing findings split by severity. Illustrative, sums to 100. */
export const QA_SEVERITY = [
  { label: "Critical", value: 8 },
  { label: "High", value: 18 },
  { label: "Medium", value: 42 },
  { label: "Low", value: 32 },
];

/** A healthy testing loop spends effort everywhere, not only on detection. */
export const QA_EFFORT = [
  { label: "Detect", value: 22 },
  { label: "Reproduce", value: 14 },
  { label: "Report", value: 18 },
  { label: "Fix", value: 10 },
  { label: "Retest", value: 16 },
  { label: "Prevent", value: 20 },
];
