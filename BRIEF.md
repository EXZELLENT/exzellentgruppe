# exzellentgruppe.de: build brief

Exzellent Gruppe is the parent company. It owns **Exzellent** (exzellent.co, the learning app and education business), which runs **Zellingo** (zellingo.com, language labs: Sprachwerk German courses and Sprach Café events), and **RRR Gruppe** (rrrgruppe.de, space exploration: extraterrestrial, Mars and energy programmes). This site carries the most information: who the group is, everything it runs, and how to reach it. Readers: partners, banks, press, job seekers.

**Temperament:** calm, editorial, trustworthy, like a well-made annual report. Warm paper, ink, one deep green accent. Display face Newsreader (serif), text Hanken Grotesk. Motion almost none: slow fades only.

**Signature moment:** the group tree on the home page. Drawn from `src/data/companies.json`; click a company to open its products and link out.

**Pages (full site, later):** Home · Unternehmen/About · Companies (one page each) · Products (filterable index) · Karriere/Careers (roles from jobs.json, apply form) · News/Presse (Markdown posts, press kit) · Kontakt · Impressum · Datenschutz.

**For the bake-off build:** Home + **Companies → Zellingo** page.

**Products to list (owner still confirming):** Exzellent app, Exzellent Hub (CRM, tasks, chat), Sprachwerk courses, Sprach Café, Expats arrival and Residences, candidate aptitude test, Sprachwerk games, RRR Gruppe programmes.

## Bake-off rules (both models build from this same brief)
- Two sessions build this site at the same time: Fable 5.2 on branch `design/fable`, Opus 5.5 on `design/opus`. Work only on your own branch, never on main. The owner compares the two home pages and picks one; the winner then finishes the whole site.
- Deliver for the comparison: the **home page** and **one inner page** (named below), each in German (`/`) and English (`/en/`), fully designed, responsive (375 px to 1440 px), with the signature moment working.
- Shared base: `src/family/` (tokens, footer) comes from EXZELLENT/web-family. Use its tokens; do not fork the grid, spacing or footer. Brand colours and the display face are already set in the brand CSS.
- Hosting is GitHub Pages (static). Dynamic = data files in `src/data/*.json`, client-side islands, public APIs, forms via Web3Forms (key comes later: leave a clearly marked placeholder). Links must use `import.meta.env.BASE_URL`.
- Never invent facts: no made-up numbers, partners, customers, missions, testimonials, team members or legal details. Where content is missing, write honest placeholder copy and list it in `TODO-OWNER.md`.
- Original work only: no templates, no stock "team laughing" photos. No pill labels over headings, no rows of identical cards, no marquees, no gradient blobs. Self-hosted fonts only.
- Accessibility WCAG 2.2 AA; everything animated stops under prefers-reduced-motion; Lighthouse performance 90+ on mobile.
- When done: commit and push your branch, open a draft PR into main titled "Bake-off: <model> design", and put screenshots of both pages (mobile + desktop) and how to preview (`npm install && npm run dev`) in the PR description.
- Full spec: https://claude.ai/artifact/1rQBk8wyij4QMfCviStxtp
