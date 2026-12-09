import data from '../data/companies.json';

export type Lang = 'de' | 'en';
export type Status = 'live' | 'development' | 'planned';
export type Text = { de: string; en: string };
export interface Product { id: string; name: Text; summary: Text; status: Status | string; url: string | null; audiences: string[] }
export interface Company {
  id: string; parent: string | null; number: string; name: string; domain: string; url: string;
  page: Text | null; field: Text; summary: Text; products: Product[];
}

export const companies = data.companies as Company[];
export const asOf = data.asOf as Text;
/** Who a product is for. Our reading, still to be confirmed by the owner (see TODO-OWNER.md). */
export const audiences = data.audiences as Record<string, Text>;
export const root = companies.find((c) => c.parent === null)!;
export const childrenOf = (id: string) => companies.filter((c) => c.parent === id);
export const byId = (id: string) => companies.find((c) => c.id === id)!;

/** Chain from the root down to the given company. */
export function pathTo(id: string): Company[] {
  const chain: Company[] = [];
  let c: Company | undefined = byId(id);
  while (c) { chain.unshift(c); c = c.parent ? byId(c.parent) : undefined; }
  return chain;
}

/** Build an internal link that respects the GitHub Pages base path. */
export function href(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  return `${base}/${clean}`;
}

export const homePath = (lang: Lang) => (lang === 'de' ? '' : 'en/');

/** Every top-level page, by language. Paths are relative to the base; build links with route() or href(). */
export const routes = {
  home: { de: '', en: 'en/' },
  about: { de: 'unternehmen/', en: 'en/about/' },
  products: { de: 'produkte/', en: 'en/products/' },
  careers: { de: 'karriere/', en: 'en/careers/' },
  news: { de: 'presse/', en: 'en/news/' },
  contact: { de: 'kontakt/', en: 'en/contact/' },
  impressum: { de: 'impressum/', en: 'en/legal-notice/' },
  privacy: { de: 'datenschutz/', en: 'en/privacy/' },
} as const satisfies Record<string, Record<Lang, string>>;
export type RouteKey = keyof typeof routes;
export const route = (key: RouteKey, lang: Lang) => href(routes[key][lang]);

/** Anchor on the About page where the companies are listed. */
export const companiesAnchor: Record<Lang, string> = { de: 'gesellschaften', en: 'companies' };
/** Link to a company's own page, or to the company list on the About page if it has none. */
export const companyHref = (c: Company, lang: Lang) =>
  c.page ? href(c.page[lang]) : `${route('about', lang)}#${companiesAnchor[lang]}`;

/** Main navigation, in order. */
export const navOrder = ['about', 'companies', 'products', 'careers', 'news', 'contact'] as const;
export type NavKey = (typeof navOrder)[number];
export const navHref = (key: NavKey, lang: Lang) =>
  key === 'companies' ? `${route('about', lang)}#${companiesAnchor[lang]}` : route(key, lang);

/** Web3Forms access key: replace the placeholder once the owner has created the form (see TODO-OWNER.md).
 *  Used by the contact form and by the speculative-application form on the careers page. */
export const WEB3FORMS_KEY = 'WEB3FORMS_ACCESS_KEY_PLACEHOLDER';

export const statusGlyph: Record<string, string> = { live: '●', development: '◐', planned: '○' };

export const t = {
  de: {
    skip: 'Zum Inhalt springen',
    nav: { label: 'Hauptnavigation', menu: 'Menü', about: 'Unternehmen', companies: 'Gesellschaften', products: 'Produkte', careers: 'Karriere', news: 'Presse', contact: 'Kontakt' },
    langSwitch: { label: 'English', short: 'EN', hreflang: 'en' },
    status: { live: 'In Betrieb', development: 'In Entwicklung', planned: 'In Planung' } as Record<string, string>,
    company: 'Gesellschaft',
    visit: 'Website besuchen',
    companyPage: 'Zur Unternehmensseite',
    opensNew: '(öffnet extern)',
    asOfLabel: 'Stand',
    pending: 'folgt',
    home: {
      title: 'Exzellent Gruppe: Sprache, Bildung und Raumfahrt',
      description: 'Die Exzellent Gruppe ist die Muttergesellschaft von Exzellent, Zellingo und der RRR Gruppe. Hier finden Sie, was die Gruppe betreibt und wie Sie sie erreichen.',
      runningHead: 'Exzellent Gruppe',
      h1a: 'Sprache, Bildung',
      h1b: 'und der Blick',
      h1c: 'nach oben.',
      lede: 'Die Exzellent Gruppe ist die Muttergesellschaft hinter einem Bildungsunternehmen, seinen Sprachlaboren und einem jungen Raumfahrtvorhaben. Diese Seite zeigt, wie die Teile zusammengehören, was sie betreiben und wie Sie uns erreichen.',
      contents: 'Inhalt',
      figLabel: 'Abbildung 1',
      figTitle: 'Struktur der Gruppe',
      figHint: 'Wählen Sie eine Gesellschaft, um ihre Produkte und Adressen zu sehen.',
      legend: 'Legende',
      overviewTitle: 'Alles, was die Gruppe betreibt',
      overviewLead: 'Alle Produkte und Programme, nach Gesellschaft geordnet.',
      readersTitle: 'Für unsere Leser',
      readersLead: 'Diese Seite richtet sich an Partner, Banken, Presse und Menschen, die bei uns arbeiten möchten. Für jede Gruppe gilt derzeit:',
      readers: [
        { term: 'Partner', text: 'Sie möchten mit einer unserer Gesellschaften zusammenarbeiten? Schreiben Sie uns. Wir leiten Ihre Anfrage an die richtige Stelle weiter.', link: '#kontakt', linkText: 'Anfrage senden' },
        { term: 'Banken und Investoren', text: 'Registerangaben, Sitz und Vertretung der Gesellschaften ergänzen wir im Impressum, sobald sie vollständig vorliegen.', link: 'impressum', linkText: 'Impressum' },
        { term: 'Presse', text: 'Eine Pressemappe mit Logos und Unternehmensprofil ist in Vorbereitung. Bis dahin beantworten wir Anfragen direkt.', link: 'news', linkText: 'News und Presse' },
        { term: 'Bewerbung', text: 'Offene Stellen veröffentlichen wir auf der Karriereseite. Dort können Sie sich auch initiativ bewerben.', link: 'careers', linkText: 'Zur Karriereseite' },
      ],
    },
    contact: {
      title: 'Kontakt',
      lead: 'Schreiben Sie uns. Wir antworten von der Gesellschaft aus, die Ihr Anliegen betrifft.',
      addressNote: 'Postanschrift und Telefonnummer werden ergänzt.',
      name: 'Name', email: 'E-Mail', topic: 'Anliegen', message: 'Nachricht',
      topics: ['Partnerschaft', 'Presse', 'Bewerbung', 'Sonstiges'],
      consent: 'Ich habe die Datenschutzhinweise gelesen und bin einverstanden, dass meine Angaben zur Beantwortung verwendet werden.',
      privacy: 'Datenschutzhinweise',
      send: 'Nachricht senden',
      notReady: 'Das Formular wird gerade eingerichtet und versendet noch nichts. Bitte versuchen Sie es in Kürze erneut.',
      sending: 'Wird gesendet …',
      ok: 'Danke. Ihre Nachricht ist angekommen.',
      fail: 'Das hat nicht geklappt. Bitte versuchen Sie es später erneut.',
      required: 'Pflichtfeld',
    },
    co: {
      crumbs: 'Brotkrumen',
      companies: 'Gesellschaften',
      position: 'Stellung in der Gruppe',
      factsTitle: 'Steckbrief',
      facts: { website: 'Website', parent: 'Gehört zu', children: 'Dazu gehört', field: 'Bereich', offers: 'Angebote', seat: 'Sitz', founded: 'Gegründet', contact: 'Ansprechpartner' },
      pending: 'Angabe folgt',
      offersTitle: 'Angebote',
      allProducts: 'Im Produktindex ansehen',
      siblingsTitle: 'Weitere Gesellschaften der Gruppe',
      toPage: 'Zur Unternehmensseite',
      reach: (name: string) => `${name} erreichen`,
      toContact: 'Zum Kontaktformular',
    },
  },
  en: {
    skip: 'Skip to content',
    nav: { label: 'Main navigation', menu: 'Menu', about: 'About', companies: 'Companies', products: 'Products', careers: 'Careers', news: 'News', contact: 'Contact' },
    langSwitch: { label: 'Deutsch', short: 'DE', hreflang: 'de' },
    status: { live: 'Running', development: 'In development', planned: 'Planned' } as Record<string, string>,
    company: 'Company',
    visit: 'Visit website',
    companyPage: 'Company page',
    opensNew: '(external)',
    asOfLabel: 'As of',
    pending: 'to follow',
    home: {
      title: 'Exzellent Gruppe: language, education and space',
      description: 'Exzellent Gruppe is the parent company of Exzellent, Zellingo and RRR Gruppe. See what the group runs and how to reach it.',
      runningHead: 'Exzellent Gruppe',
      h1a: 'Language, learning',
      h1b: 'and a view',
      h1c: 'beyond.',
      lede: 'Exzellent Gruppe is the parent company behind an education business, its language labs and a young space venture. This page shows how the parts fit together, what they run and how to reach us.',
      contents: 'Contents',
      figLabel: 'Figure 1',
      figTitle: 'Group structure',
      figHint: 'Choose a company to see its products and addresses.',
      legend: 'Key',
      overviewTitle: 'Everything the group runs',
      overviewLead: 'All products and programmes, by company.',
      readersTitle: 'For our readers',
      readersLead: 'This site is for partners, banks, the press and people who would like to work with us. For each, this is where things stand:',
      readers: [
        { term: 'Partners', text: 'Would you like to work with one of our companies? Write to us and we will pass your request to the right people.', link: '#kontakt', linkText: 'Send a request' },
        { term: 'Banks and investors', text: 'Registration details, registered office and representatives will be added to the legal notice as soon as they are complete.', link: 'impressum', linkText: 'Legal notice' },
        { term: 'Press', text: 'A press kit with logos and a company profile is being prepared. Until then we answer requests directly.', link: 'news', linkText: 'News and press' },
        { term: 'Careers', text: 'Open roles are listed on the careers page, where you can also send a speculative application.', link: 'careers', linkText: 'Go to careers' },
      ],
    },
    contact: {
      title: 'Contact',
      lead: 'Write to us. The company your message concerns will answer.',
      addressNote: 'Postal address and phone number will be added.',
      name: 'Name', email: 'Email', topic: 'Topic', message: 'Message',
      topics: ['Partnership', 'Press', 'Careers', 'Other'],
      consent: 'I have read the privacy notice and agree that my details are used to answer my message.',
      privacy: 'Privacy notice',
      send: 'Send message',
      notReady: 'This form is being set up and does not send anything yet. Please try again soon.',
      sending: 'Sending …',
      ok: 'Thank you. Your message has arrived.',
      fail: 'That did not work. Please try again later.',
      required: 'required',
    },
    co: {
      crumbs: 'Breadcrumb',
      companies: 'Companies',
      position: 'Place in the group',
      factsTitle: 'Fact sheet',
      facts: { website: 'Website', parent: 'Part of', children: 'Includes', field: 'Field', offers: 'Offers', seat: 'Registered office', founded: 'Founded', contact: 'Contact person' },
      pending: 'to follow',
      offersTitle: 'Offers',
      allProducts: 'See them in the product index',
      siblingsTitle: 'Other companies in the group',
      toPage: 'Company page',
      reach: (name: string) => `Reaching ${name}`,
      toContact: 'Go to the contact form',
    },
  },
};
