# Facts and decisions the owner still needs to supply

Everything below shows on the site as an honest placeholder ("Angabe folgt" / "to follow") or is marked as unconfirmed in `src/data/companies.json`. Nothing here was invented.

## Group and legal
- [ ] Legal details for the Impressum: legal form, registered office, representative(s), register court and HRB number, VAT ID. The same is needed for each company.
- [ ] Group contact: email address, postal address, phone number. The home page says these "will be added".
- [ ] Web3Forms access key for the contact form. Replace `WEB3FORMS_ACCESS_KEY_PLACEHOLDER` in `src/lib/site.ts`. Until then the form tells visitors it is being set up and sends nothing.
- [ ] Datenschutz text that covers the contact form (Web3Forms as processor).
- [ ] Press kit (logos, company profile) and the careers page: both are mentioned as "in preparation".

## Group structure (src/data/companies.json)
- [ ] Confirm the tree: Exzellent Gruppe → Exzellent → Zellingo, and Exzellent Gruppe → RRR Gruppe directly. (RRR Gruppe directly under the parent is our reading of your message.)
- [ ] Confirm which company owns which product:
  - Exzellent: Exzellent app, Exzellent Hub, candidate aptitude test, Expats arrival and Residences
  - Zellingo: Sprachwerk, Sprach Café, Sprachwerk games
  - RRR Gruppe: Extraterrestrial, Mars and Energy programmes
- [ ] Confirm each status (Running / In development / Planned). Current guesses: app, Sprachwerk, Sprach Café running; Hub, aptitude test, games in development; Expats arrival and Residences and all three RRR programmes planned.
- [ ] One-line descriptions for the RRR Gruppe programmes (currently only "programme for … ") and for the Exzellent app (currently "Exzellent's learning app").
- [ ] Public addresses: zellingo.com and rrrgruppe.de are linked but not live yet; extraterrestrial./mars./energy.rrrgruppe.de are not linked until they exist.

## Zellingo page
- [ ] Registered office, founding date and contact person (fact sheet shows "Angabe folgt").
- [ ] Approve the copy: "a language lab is a place where language is practised, not only explained" and the "in class, in conversation, at play" line are our wording.
- [ ] Sprachwerk facts used: A1–C1, telc exam focus, 40 h per sub-level, weekday 2 × 2 h or weekend 2 × 3 h. Sprach Café: free evenings in Berlin and Cottbus. Sprachwerk games: A1–B2. Confirm these are fine to publish.

## Technical notes
- The @fontsource-variable packages register "Newsreader Variable" and "Hanken Grotesk Variable", but the web-family tokens ask for "Newsreader" / "Hanken Grotesk", so the fonts never applied. `src/styles/site.css` puts the Variable names first; the fix belongs upstream in EXZELLENT/web-family.
- Other pages from the brief (About, Products index, Careers, News/Press, Kontakt, Impressum, Datenschutz) are not built yet; the navigation only links to what exists.
