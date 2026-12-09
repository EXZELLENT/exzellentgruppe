# TODO for the owner

Everything below is missing or unconfirmed. Nothing here was invented: where a fact is missing, the site shows honest placeholder copy.

## Needs a decision or confirmation
- **Which company runs which product.** `src/data/companies.json` did not exist, so it was created from BRIEF.md. The brief lists the products but not their owners. Current assumption: Exzellent → Exzellent app, Exzellent Hub, Expats arrival and Residences, aptitude test. Zellingo → Sprachwerk, Sprach Café, Sprachwerk games. RRR Gruppe → programmes. Please confirm or correct.
- **Product list.** The brief says it is still being confirmed. The home page says "provisional" under the product register; remove that line once confirmed.
- **Product names in German.** Used: "Exzellent App", "Expats: Ankunft und Residences", "Eignungstest", "Sprachwerk Spiele", "Programme der RRR Gruppe". Confirm the official names.
- **One-line descriptions** of each product were written from the brief's wording only (for example "Ankommen und Wohnen für Expats", "Spiele zum Deutschlernen"). Please check each.
- **Is Exzellent Hub a public product** or an internal tool? It is listed publicly now because the brief lists it.
- **Contact promises** on the home page: "we pass your message to the right company", "documents for banks on request", "a press area will follow", "open roles will appear on a careers page". Confirm these are true.
- **URL names**: the Zellingo page is at `/gesellschaften/zellingo/` (German) and `/en/companies/zellingo/` (English). Confirm the German word (Gesellschaften or Unternehmen).

## Missing facts
- **Web3Forms access key.** Placeholder in `src/data/site.json` (`WEB3FORMS_ACCESS_KEY_PLACEHOLDER`). Until it is replaced, the contact form shows "still being set up" and sends nothing.
- **Contact details**: email address, phone, postal address. None are shown.
- **Legal details** for Impressum and Datenschutz: legal form, registered seat, representative, HRB, VAT ID. The footer links point to exzellentgruppe.de/impressum and /datenschutz, which do not exist yet. The privacy page must mention Web3Forms.
- **Zellingo**: locations, management, course levels, times, prices, Sprach Café places and dates, scope of and access to the games, direct links to Sprachwerk and Sprach Café. Shown as "wird ergänzt / to be added".
- **RRR Gruppe**: names and descriptions of the extraterrestrial, Mars and energy programmes. Only the brief's one sentence is used.
- **Exzellent**: any description of the app and the education business beyond the brief's one sentence.
- **Group facts** for partners, banks and press: founding year, people, figures. None are shown.
- **Logo.** No logo was supplied; the header uses the name set in type.
- **Social sharing image** and favicon.

## Not built yet (later, per the brief)
Unternehmen/About, the other company pages (Exzellent, RRR Gruppe), Products index, Karriere, News/Presse, Kontakt, Impressum, Datenschutz. The main navigation therefore links to sections of the home page.
