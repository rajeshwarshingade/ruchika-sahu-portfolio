import type { Metadata, Viewport } from "next";
import { Inter, Teko } from "next/font/google";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

import { LINKS, PRIMARY_EDUCATION, PROFILE, SKILL_GROUPS } from "@/data/profile";

import "./globals.css";

/**
 * The site is published from a GitHub Pages project repository. Until a custom
 * domain is attached, the repository path is the canonical base, and public
 * assets are served beneath it.
 *
 * `PROFILE.photo` already carries the base path (see `asset` in the data file),
 * so structured data joins it to the origin only — joining to `SITE_URL` would
 * apply the prefix twice and point at a URL that does not exist.
 */
const SITE_ORIGIN = "https://rajeshwarshingade.github.io";
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const SITE_URL = `${SITE_ORIGIN}${BASE_PATH}`;

/**
 * Two families, each with a clear job.
 *
 * Teko carries every display and interface element — name, headings, nav,
 * buttons, labels — with the full 400–700 weight range the condensed face
 * offers. Inter carries body prose, where a narrow face at paragraph length
 * would start to cost reading speed. The contrast is the point: Teko is tall
 * and condensed, Inter is neutral and open.
 */
const heading = Teko({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: PROFILE.title,
    template: "%s | Ruchika Sahu",
  },
  /*
   * Leads with the work rather than the tool list. Every tester's CV says
   * "manual testing, bug reporting"; the part worth reading is that the reports
   * are reproducible and the findings come with a fix.
   */
  description:
    "Tester working on manual and website testing, bug reporting and UI/UX " +
    "review. Checks navigation, forms and user journeys by hand, documents " +
    "defects with steps to reproduce and evidence, and re-tests fixes. BCA " +
    "student at Abhyuday University and Tester at SmallTown Studio.",
  keywords: [
    "Ruchika Sahu",
    "Tester",
    "QA Tester",
    "Manual Testing",
    "Website Testing",
    "Functional Testing",
    "Bug Reporting",
    "Test Cases",
    "UI/UX Review",
    "Usability Testing",
    "Regression Testing",
    "Attention to Detail",
    "Python",
    "SQL",
    "Excel",
  ],
  authors: [{ name: PROFILE.name }],
  creator: PROFILE.name,
  openGraph: {
    title: `${PROFILE.name} — Tester`,
    description:
      "Manual and website testing, clear bug reports, and UI/UX reviews that end in a concrete fix.",
    url: SITE_URL,
    siteName: PROFILE.name,
    locale: "en_IN",
    type: "profile",
  },
  twitter: {
    card: "summary",
    title: `${PROFILE.name} — Tester`,
    description:
      "Manual testing, reproducible bug reports, and UI/UX review — the documents testing actually produces.",
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: `${BASE_PATH}/favicon.svg`, type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#fdf5f7",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/**
 * Structured data.
 *
 * The same facts a visitor can see, in a form a search engine can read. There
 * is no `sameAs` entry for a code host — LinkedIn is the only profile this page
 * points at.
 */
const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      mainEntity: {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: PROFILE.name,
        givenName: "Ruchika",
        familyName: "Sahu",
        url: SITE_URL,
        image: `${SITE_ORIGIN}${PROFILE.photo}`,
        jobTitle: "Tester",
        description:
          "Tester working on manual and website testing, bug reporting and " +
          "UI/UX review. Checks navigation, forms and user journeys by hand, " +
          "documents defects with steps to reproduce and evidence, and " +
          "re-tests fixes.",
        email: PROFILE.email,
        sameAs: [LINKS.linkedin],
        worksFor: {
          "@type": "Organization",
          name: "SmallTown Studio",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: PRIMARY_EDUCATION.institution,
          url: PRIMARY_EDUCATION.institutionUrl,
        },
        knowsAbout: [
          "Manual Testing",
          "Website Testing",
          "Bug Reporting",
          "Test Cases",
          "UI/UX Review",
          ...SKILL_GROUPS.flatMap((group) => [...group.items]),
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: PROFILE.location.locality,
          addressRegion: PROFILE.location.region,
          addressCountry: PROFILE.location.country,
        },
      },
    },
    {
      "@type": "WebSite",
      name: `${PROFILE.name} — Tester Portfolio`,
      alternateName: [PROFILE.name, `${PROFILE.name} Portfolio`],
      url: SITE_URL,
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${body.variable} ${heading.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          // Static, build-time content from our own data file — there is no
          // user input anywhere in it, so it cannot contain markup to escape.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
      </head>
      <body className="flex min-h-full flex-col">
        <a href="#main" className="skip-link neu-btn neu-btn-primary">
          Skip to main content
        </a>

        <SiteHeader />

        <main id="main" className="flex-1 pt-24">
          {children}
        </main>

        <SiteFooter />
      </body>
    </html>
  );
}
