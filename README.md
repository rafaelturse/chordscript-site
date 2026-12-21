# ChordScript — Website

🔗 [chordscript.app](https://chordscript.app)

The official website of **ChordScript**, a chord chart, sheet music and practice app for iPhone and iPad. It hosts the landing page, the privacy policy and the support page in 21 languages.

## Pages

| Page    | English      | Other languages            |
| ------- | ------------ | -------------------------- |
| Home    | `/`          | `/pt-br/`, `/es/`, `/he/`… |
| Privacy | `/privacy/`  | `/pt-br/privacy/`…         |
| Support | `/support/`  | `/pt-br/support/`…         |

Languages: English, Português (Brasil), Español, Français, Italiano, Deutsch, Nederlands, Polski, Română, Svenska, Norsk, Dansk, Suomi, Ελληνικά, Русский, Українська, עברית, 日本語, 한국어, 中文 and Tagalog.

## Stack

- **Framework:** [Next.js 16](https://nextjs.org) (App Router, static export)
- **Library:** [React 19](https://react.dev)
- **Language:** [TypeScript](https://www.typescriptlang.org)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com)
- **Linting:** ESLint (`eslint-config-next`)
- **Deployment:** GitHub Pages via GitHub Actions

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3003](http://localhost:3003).

| Script          | What it does                                                       |
| --------------- | ------------------------------------------------------------------ |
| `npm run dev`   | Starts the development server on port 3003                         |
| `npm run build` | Generates the static site in `out/`                                |
| `npm run lint`  | Runs ESLint                                                        |
| `npm run sync`  | Copies the translated texts from the app repository (`../chordscript`) |
| `npm run sync:logo` | Copies the animated logo's geometry and motion from the app repository |

## Structure

```text
app/
  (default)/        English pages at the root
  [lang]/           Other languages, one folder per language
  globals.css       Tailwind and light/dark colors
components/         Header, footer, language menu, cards
  pages/            Home, Privacy and Support content
content/
  site.ts           Website texts in 21 languages
  app.json          Texts synced from the app (features, permissions, terms)
lib/
  site.ts           Domain, contact, TestFlight link, languages and pages
  i18n.ts           Translations
  metadata.ts       Titles, canonical URLs and hreflang alternates
public/             Icons and CNAME
scripts/sync.mts    Reads the app texts
scripts/syncLogo.mts  Reads the app logo into components/logo/motion (never edit those files by hand)
components/logo/electronicPhase.ts  The rhythm of the wave on the site: a 126 BPM electronic track (groove, breakdown, build, drop); the app has its own
```

## Texts and translations

- Website-only texts live in `content/site.ts`, with every key in all 21 languages.
- Texts shared with the app (features, permissions, terms) come from the app repository. Run `npm run sync` after changing them there; never edit `content/app.json` by hand.
- Contact email and the public TestFlight link are set in `lib/site.ts`. Empty values are hidden on the site.

## Deployment

Every push to `main` builds the site and publishes `out/` to GitHub Pages (`.github/workflows/deploy.yml`). The custom domain `chordscript.app` points to GitHub Pages through the DNS of the registrar.

## License

Copyright © 2026 Rafael Turse. All rights reserved. See [LICENSE](LICENSE).
