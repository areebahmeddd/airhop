# Landing

React landing page for [airhop.1mindlabs.org](https://airhop.1mindlabs.org).

## Tech Stack

| Layer                 | Choice                     |
| --------------------- | -------------------------- |
| Framework             | React 19 + Vite            |
| Language              | TypeScript                 |
| Styling               | Tailwind CSS v4            |
| Animation             | Motion                     |
| Map                   | d3-geo + topojson-client   |
| Icons                 | Lucide                     |
| Blog posts            | Markdown, parsed by marked |
| Routing               | React Router v7            |
| Linting               | ESLint + typescript-eslint |
| Formatting            | Prettier                   |
| Dependency Management | npm                        |
| Deployment            | Cloudflare Pages           |

## Performance Metrics

[Lighthouse](https://developer.chrome.com/docs/lighthouse) 13.9.0 against the deployed site (`https://airhop.1mindlabs.org`), using headless Chrome with simulated throttling. Values are the **median of 3 mobile and 2 desktop runs**.

| Category         | Mobile | Desktop |
| ---------------- | ------ | ------- |
| Performance      | 96     | 99      |
| Accessibility    | 100    | 100     |
| Best Practices   | 92     | 92      |
| SEO              | 100    | 100     |
| Agentic Browsing | 100    | 100     |

| Metric                         | Mobile | Desktop | Good         |
| ------------------------------ | ------ | ------- | ------------ |
| Time to First Byte (TTFB)      | 456 ms | 166 ms  | under 800 ms |
| First Contentful Paint (FCP)   | 1.74 s | 0.56 s  | under 1.8 s  |
| Speed Index                    | 1.74 s | 0.56 s  | n/a          |
| Largest Contentful Paint (LCP) | 3.28 s | 0.92 s  | under 2.5 s  |
| Total Blocking Time (TBT)      | 78 ms  | 0 ms    | under 200 ms |
| Cumulative Layout Shift (CLS)  | 0.001  | 0.001   | under 0.1    |

### Notes

- **INP is not measured here.** It requires real user interactions, and TBT is a lab metric that does not replace it. Use [CrUX](https://developer.chrome.com/docs/crux) or Search Console Core Web Vitals for field data. TTFB above is a lab figure and depends on the Cloudflare edge that served it.
- **CLS is effectively zero.** Lazy-loaded sections reserve their space using sized placeholders, including the screenshot frame, relay map, and release badge.
- **Mobile LCP is above the 2.5 s target.** The page is client-rendered, so the main entry chunk must download and execute before the hero can paint. The bottleneck is client-side execution, which prerendering the hero or deferring below-the-fold sections would address.
- **Best Practices is 92 because of Cloudflare Bot Fight Mode.** Its injected bot-detection script is blocked by the site's `script-src 'self'` CSP, producing a console error. The script uses a per-request token, so it cannot be safely allowlisted with a fixed hash. Disabling Bot Fight Mode restores the score to 100. Adding `'unsafe-inline'` to the CSP is not recommended.

## Internationalization

The site ships in 54 languages: Amharic, Arabic, Assamese, Bengali, Burmese, Chinese (Simplified), Chinese (Traditional), Dutch, English, Filipino, French, Georgian, German, Greek, Gujarati, Haitian Creole, Hausa, Hindi, Indonesian, Italian, Japanese, Kannada, Khmer, Korean, Kurdish (Kurmanji), Kurdish (Sorani), Lao, Malagasy, Malay, Malayalam, Marathi, Nepali, Odia, Oromo, Pashto, Persian, Polish, Portuguese (Brazil), Portuguese (Portugal), Punjabi, Russian, Sinhala, Somali, Spanish, Swahili, Swedish, Tamil, Telugu, Thai, Tigrinya, Turkish, Ukrainian, Urdu and Vietnamese.

There is no i18n library. Catalogs are TypeScript modules in `src/i18n/locales/`, with `en.ts` as the source of truth, following the same design as the app: [`.github/skills/i18n.md`](../.github/skills/i18n.md).

- **Completeness is a type.** Every locale is annotated `Strings`, derived from `en.ts`, so a missing or stray key fails `tsc` and nothing falls back at runtime. Adding a language is a catalog plus entries in `languages.ts` and `LOADERS`; the compiler names whatever is left out.
- **Language names come from `Intl.DisplayNames`**, not the catalogs. The platform already ships that CLDR data, and hand-writing every language's name in every language grows quadratically.
- **The URL is the language.** English at the root, the rest behind a prefix (`/es`, `/pt-br`, `/zh-hans`). `main.tsx` reads it once and hands it to `BrowserRouter` as a `basename`, so links stay in-locale and each route is declared once. Switching is a full page load, so only one catalog is ever downloaded.
- **The device language is suggested, never forced.** Redirecting on a perceived language hides the other versions from users and crawlers, so `LanguageSuggestion` offers a dismissible strip instead. A pick or a dismissal is remembered, and the strip never returns. Kurdish goes by script, as in the app: `ku-Arab` is Sorani, any other `ku` is Kurmanji.
- **Plurals go through `useTPlural`.** `Intl.PluralRules` selects the CLDR category, so Arabic gets six categories, Polish and Ukrainian four, and Japanese one. Languages whose default digits are not Latin pin `Intl` to Latin digits so counts read against neighboring version strings. Plurals, dates and language names each fall back to English where the browser has no data for the language, such as Haitian Creole.
- **Logical properties only**: `ps-`, `pe-`, `ms-`, `me-`, `start-`, `end-`, `text-start`. Physical ones do not flip, and only a right-to-left page shows the mistake. Diagrams, the relay map and version strings are pinned `dir="ltr"`; they are data, not prose.
- **Mono is Latin-only.** System monospace faces carry no Arabic, Devanagari or Han, and letter-spacing breaks Arabic joining, so translated labels take `.label` and translated mono text takes `.mono`, both falling back to sans for every script except Latin and Cyrillic. Written that way round, a new script needs no stylesheet change. Raw `font-mono` is for machine data.
- **Deep pages stay English.** Architecture, blog, FAQ, brand and legal bodies are wrapped in `EnglishContent`: legal text is authoritative in English and the specs track `docs/spec/`. Their chrome and metadata are still translated.

## SEO and Crawlers

Route metadata lives once in `src/lib/seo.ts` and is emitted twice, by `useSEO` during client-side navigation and by `plugins/static-html.ts` at build time, so the two always agree.

- **The static files are not optional.** The site is a SPA behind a `/* /index.html 200` rewrite, so without a real file per route every route serves the homepage's `<head>`, and crawlers that do not execute JavaScript see one canonical URL for the whole site. The build therefore writes `dist/<locale>/<route>/index.html` for every route in every language.
- **`hreflang` is generated, never hand-kept.** Google discards annotations that are not reciprocal, so every page has to name every other. `x-default` points at the English root for readers no version matches.

When adding a route:

1. Add its metadata to `SEO` in `src/lib/seo.ts`. It is emitted in every language, so its `titleKey` and `descriptionKey` must exist in every catalog, which `tsc` enforces.
2. Add the route to `ROUTES` in `src/App.tsx`. If its body is English, wrap that body in `EnglishContent`.
3. Update `public/llms.txt` if the route should be included there.

## Blog

Posts are Markdown files, and `plugins/markdown.ts` parses them at build time, so the browser never downloads a parser. Each post is its own chunk, loaded when it is opened.

When adding a post:

1. Create `src/content/blog/<slug>/post.md` without a title line, and put its PNG figures in `images/` beside it. A line in italics right under a figure becomes its caption.
2. Add its title, description, date and up to 3 tags to the top of `BLOG_POSTS` in `src/lib/blog.ts`. Set `updated` when a post changes after its date.
3. Link to other posts as `/blog/<slug>/`.

The route, metadata and sitemap entry follow from that list. An unsupported Markdown feature, such as a table, fails the build.

## Getting Started

### Prerequisites

- Node.js 22+
- npm 12+

### Installation

```bash
git clone https://github.com/areebahmeddd/airhop
cd airhop/landing
npm install
```

### Running Locally

```bash
npm run dev
```

Available at `http://localhost:5173`
