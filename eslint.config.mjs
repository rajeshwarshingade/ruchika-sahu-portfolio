import next from "eslint-config-next/core-web-vitals";

/**
 * ESLint flat config.
 *
 * ESLint 9 dropped `.eslintrc.*` support and this project had no
 * `eslint.config.*`, so the `lint` script failed with "ESLint couldn't find an
 * eslint.config.(js|mjs|cjs) file" on every run. The script was therefore never
 * actually enforcing anything.
 *
 * `core-web-vitals` rather than the base config: this is a public portfolio, so
 * the React and accessibility rules are the ones worth having on.
 */
const config = [
  {
    // The export output is committed at the repo root for GitHub Pages, and the
    // dev/trace files are the same artifacts in another form. Linting them is
    // noise and they are not source.
    ignores: [
      ".next/**",
      "node_modules/**",
      "next-env.d.ts",
      "out/**",
      // Root-level build output Pages serves. Everything here is generated.
      "_next/**",
      "_not-found/**",
      "Projects/**",
      "public/**",
      "images/**",
      "resume/**",
      "404/**",
    ],
  },
  ...next,
];

export default config;