# Facts and decisions the owner still needs to supply

Everything below shows on the site as an honest placeholder (`[… : folgt]` / `[… : to follow]`, or "Angabe folgt") or is marked as unconfirmed in the data files. Nothing here was invented. Placeholders use the `Pending` component (`src/components/Pending.astro`), so searching the code for `<P label=` or `<Pending` finds every one.

## Legal (Impressum and Datenschutz): not legally reviewed
Both pages are structured after § 5 DDG and Art. 13 DSGVO and carry a visible "Entwurf, nicht rechtlich geprüft" notice. Have them reviewed before launch, then remove the notice in `src/components/LegalPage.astro`.
- [ ] Group: legal form, street, postcode and city, authorised representative(s), email, phone, register court and HRB number, VAT ID (§ 27a UStG), person responsible for content (§ 18 Abs. 2 MStV).
- [ ] Statement on consumer dispute resolution (§ 36 VSBG).
- [ ] The same details for Exzellent, Zellingo and RRR Gruppe (Impressum, section "Gesellschaften der Gruppe"), or a decision that they get their own Impressum on their own sites.
- [ ] Datenschutz: data protection officer (if any), basis for transfers to the USA (GitHub Pages hosting), how long server logs are kept, Web3Forms provider details and data processing agreement, retention periods for enquiries and applications, competent supervisory authority.
- [ ] Confirm the facts the privacy notice states about the site as built: no cookies, no analytics, fonts self-hosted, hosting on GitHub Pages.
- Paths are fixed because the sister sites link to them: `/impressum/` and `/datenschutz/` (English: `/en/legal-notice/`, `/en/privacy/`).

## Group and contact
- [ ] Group contact: postal address, email, phone. The contact page shows them as placeholders.
- [ ] Web3Forms access key. Replace `WEB3FORMS_ACCESS_KEY_PLACEHOLDER` in `src/lib/site.ts`. It is used by both the contact form and the speculative-application form on the careers page. Until then both forms tell visitors they are being set up and send nothing.

## About page (/unternehmen/, /en/about/)
- [ ] Mission statement (Leitbild) and values. Both show as placeholders; we did not write any. If you want, we can draft them with you.
- [ ] History, founding date, management. Shown as placeholders in "Die Gruppe in Kürze".
- [ ] Approve our wording: "Eine Gruppe, drei Felder", "Sie selbst betreibt keine Produkte. Sie gibt den Gesellschaften einen gemeinsamen Rahmen."

## Group structure and products (src/data/companies.json)
- [ ] Confirm the tree: Exzellent Gruppe → Exzellent → Zellingo, and Exzellent Gruppe → RRR Gruppe directly.
- [ ] Confirm which company owns which product:
  - Exzellent: Exzellent app, Exzellent Hub, candidate aptitude test, Expats arrival and Residences
  - Zellingo: Sprachwerk, Sprach Café, Sprachwerk games
  - RRR Gruppe: Extraterrestrial, Mars and Energy programmes
- [ ] Confirm each status (Running / In development / Planned). Current guesses: app, Sprachwerk, Sprach Café running; Hub, aptitude test, games in development; Expats arrival and Residences and all three RRR programmes planned.
- [ ] Confirm the audiences used by the product filter (our reading): learners, newcomers to Germany, teams and teachers, job candidates, partners and research. The products page says they are provisional.
- [ ] One-line descriptions for the RRR Gruppe programmes (currently only "programme for … ") and for the Exzellent app (currently "Exzellent's learning app").
- [ ] Public addresses: zellingo.com and rrrgruppe.de are linked but not live yet; extraterrestrial./mars./energy.rrrgruppe.de are not linked until they exist.

## Company pages (Exzellent, Zellingo, RRR Gruppe)
- [ ] Registered office, founding date and contact person for each (fact sheets show "Angabe folgt").
- [ ] Approve the copy in `src/lib/copy.ts` (`companyCopy`). Hero lines are ours: Exzellent "Werkzeuge für Lernende, für Lehrende, für das eigene Team"; Zellingo "Deutsch lernen im Kurs, im Gespräch, im Spiel"; RRR Gruppe "Drei Programme: extraterrestrisch, Mars, Energie". Zellingo: "a language lab is a place where language is practised, not only explained" is our wording.
- [ ] Sprachwerk facts used: A1–C1, telc exam focus, 40 h per sub-level, weekday 2 × 2 h or weekend 2 × 3 h. Sprach Café: free evenings in Berlin and Cottbus. Sprachwerk games: A1–B2. Confirm these are fine to publish.

## Careers (/karriere/, /en/careers/)
- [ ] Approve the four-step process; it is our draft: apply → the company concerned reads it and gets back to you → a conversation → for some roles, the aptitude test (still in development). Note step 2 promises a reply.
- [ ] Roles go into `src/data/jobs.json` (`jobs` array, shape shown in `_example`). Empty now, so the page says no roles are open.

## News and press (/presse/, /en/news/)
- [ ] The launch post ("Die Exzellent Gruppe hat eine neue Website") is dated 9 December 2026 and says the site is at exzellentgruppe.de. Change the date in `src/content/news/*/` to the real launch day.
- [ ] Press kit: logos (light and dark), fact sheet, press contact. Listed as "in preparation"; nothing is offered for download yet.

## Technical notes
- When exzellentgruppe.de is connected: in `.github/workflows/deploy.yml` drop `PAGES_BASE`, set `PAGES_SITE: https://exzellentgruppe.de`, and add `public/CNAME`. Canonical URLs, hreflang, the sitemap, robots.txt and social-card URLs all follow automatically. Until then they point to exzellent.github.io/exzellentgruppe/, and robots.txt is not at a host root, so crawlers will not read it there.
- Sitemap: `@astrojs/sitemap` writes `sitemap-index.xml` and `sitemap-0.xml`; `sitemap.xml` is a small alias of the index.
- Social image: `public/og.png`, rendered from `scripts/og/og.html` with `node scripts/og/render.mjs` (needs a local Chrome).
- The font workaround is gone: `src/family/` now names the faces "Newsreader Variable" and "Hanken Grotesk Variable" itself.
