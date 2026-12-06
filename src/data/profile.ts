/**
 * Everything on the site, in one file.
 *
 * A tester's portfolio rather than a rÃ©sumÃ© rendered as a web page. The
 * rÃ©sumÃ© lists duties; this page has to answer the two questions a hiring
 * manager actually has:
 *
 *   1. Can she find the problems a real user would hit, and describe them so a
 *      developer can fix them without a meeting?
 *   2. Is the report trustworthy â€” does it say what was checked, what was not,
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
  role: "Tester â€” Manual & UI/UX",
  /**
   * The two identities, in priority order.
   *
   * Manual testing leads because that is the role being targeted and the thing
   * she does by hand. UI/UX review follows because it is the part of testing
   * that needs judgement rather than a checklist.
   */
  roles: ["Tester", "UI/UX Reviewer"] as const,
  /** Used in <title> and the meta description. */
  title:
    "Ruchika Sahu | Tester â€” Manual Testing, Bug Reporting, UI/UX Review",
  /**
   * One sentence that names the outcome, not the tool list.
   *
   * Every applicant writes "manual testing, bug reporting". The differentiator
   * here is the part that makes a report useful: the steps are reproducible,
   * the expected result is stated, and the finding comes with a fix.
   */
  headline:
    "I test websites and apps by hand â€” the flows, forms and journeys a real person takes â€” then report what breaks with steps anyone can reproduce.",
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
    "I use AI assistants to draft test cases, brainstorm scenarios and tighten documentation â€” then verify the output myself and keep sensitive information out of the prompt. The tool speeds up the first draft; the judgement about whether it is right is still mine.",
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
  /** Capsule label â€” the type of work, not the employer. */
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
    title: "Tester â€” SmallTown Studio",
    name: "SmallTown Studio",
    period: "2025 â€” Present",
    kind: "Tester",
    blurb:
      "Hands-on testing of the studio's websites and apps, from the first navigation click to the last form field, with the findings written up for the team that fixes them.",
    points: [
      "Test websites and apps end to end â€” navigation, links, forms and the journeys a real user takes â€” against the behaviour the feature is meant to have.",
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
        "Spotting the small inconsistency â€” a link that goes nowhere, a label that changes case, an error message that never appears.",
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
    period: "2024 â€” 2027",
    result: "Pursuing",
    place: "Khargone",
    note: "The degree running alongside the testing work.",
    institutionUrl: "https://abhyudayuniversity.ac.in",
  },
  {
    title: "Diploma in Computer Applications (DCA)",
    institution:
      "Makhanlal Chaturvedi National University of Journalism & Communication",
    period: "2024 â€” 2025",
    result: "63%",
    place: "Bhopal",
  },
  {
    title: "Class XII",
    institution: "Khalsa Academy Higher Secondary School",
    period: "2022 â€” 2023",
    result: "53%",
    place: "Zirniya",
  },
  {
    title: "Class X",
    institution: "Zirniya Public High School",
    period: "2020 â€” 2021",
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
      title: "BCA coursework â€” programming and computer applications",
      org: "Abhyuday University",
      period: "2024 â€” 2027",
    },
    {
      title: "AI-assisted testing â€” drafting cases, then verifying them",
      org: "Self-directed practice",
      period: "2025 â€” Present",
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
      period: "2025 â€” Present",
      title: "Testing live products at SmallTown Studio",
      context: "Work",
      detail:
        "Moved from practising test cases to testing websites and apps that real people use, and reporting findings the team acts on.",
    },
    {
      period: "2024 â€” 2025",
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
      "A bug report, a test-case matrix and a UI review â€” the documents testing actually produces.",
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
      "sees â€” not just in the happy path the developer tested.",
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
      "Steps to reproduce, expected versus actual, and the evidence â€” written so the fix does not need a meeting.",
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
      "re-test the affected areas once a fix lands â€” because a bug marked " +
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
      "Anything unexpected is captured immediately â€” steps, environment, " +
      "expected, actual, screenshot â€” while it is still reproducible. A bug " +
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
  "matrix and a UI review. They are worked samples, labelled as such â€” the " +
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
    kind: "Bug report Â· sample",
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
            value: "Chrome 131 Â· Android 14 Â· 390 Ã— 844",
          },
        ],
      },
      {
        type: "list",
        title: "Steps to reproduce",
        items: [
          "Open the sign-up page.",
          "Enter â€œruchika@â€ in the Email field.",
          "Tap â€œCreate accountâ€.",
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
              "An inline error under the field â€” â€œEnter a valid email addressâ€ â€” and the form does not submit.",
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
    kind: "Test cases Â· sample",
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
          "Pass â€” the expected behaviour was observed on the tested environment.",
          "Fail â€” the actual behaviour differs; a bug report is linked.",
          "Improve â€” it works, but a usability change would make it clearer.",
        ],
      },
    ],
  },
  {
    slug: "ui-review",
    kind: "UI/UX review Â· sample",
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
            "Cap the prose measure around 65â€“75 characters and let the surrounding space breathe.",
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

export type Project = {
  slug: string;
  name: string;
  /** What kind of product it is. */
  kind: string;
  /** One or two lines on what the product does. */
  blurb: string;
  /** The specific things checked on it. This is the card's substance. */
  checks: string[];
  /** Live product, where a public one exists. */
  href?: string;
};

export const PROJECTS_INTRO =
  "The apps, dashboards and storefronts from the studio's portfolio â€” the " +
  "things the manual testing is done on. Each card lists what I actually " +
  "check, so the claim can be read against the product behind the link.";

export const PROJECTS: Project[] = [
  {
    slug: "velo-track",
    name: "VELO TRACK",
    kind: "Android app Â· Web app",
    blurb:
      "An offline cycling log with several rides per day, a one-line food diary and shareable cards. No account, no GPS, no network calls.",
    checks: [
      "Several rides on one day, with derived stop time and average speed",
      "Dates and times across midnight, including the +1 day case",
      "Food diary entries staying attached to the right day",
      "Empty states on a fresh install, and both themes",
    ],
    href: "https://velo-track.vercel.app/",
  },
  {
    slug: "studyflow",
    name: "StudyFlow",
    kind: "Android app",
    blurb:
      "A focus timer and weekly timetable that records the study sessions that happened â€” and the ones that were missed, with the reason.",
    checks: [
      "Timer accuracy while the app is backgrounded or the screen locks",
      "Weekly timetable and subject-level totals adding up",
      "Missed-session reasons recorded without blocking the next session",
      "Heatmap and insight screens at small screen widths",
    ],
    href: "https://small-town-studio.vercel.app/apps/studyflow",
  },
  {
    slug: "kiranatrack",
    name: "KiranaTrack",
    kind: "Android app Â· Web app",
    blurb:
      "Billing, stock and expiry tracking for a kirana store, with reorder suggestions read from the shop's own sales numbers.",
    checks: [
      "Billing totals, line items and rounding on a full cart",
      "Stock and expiry calculations after a sale, return and edit",
      "Reorder recommendations matching the stock on hand",
      "The web app's layout and forms on a phone-sized screen",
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
    href: "https://vanyarootscactus.vercel.app/",
  },
];
