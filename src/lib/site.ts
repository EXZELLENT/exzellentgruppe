import data from '../data/companies.json';

export type Lang = 'de' | 'en';
export type Status = 'live' | 'development' | 'planned';
export type Text = { de: string; en: string };
export interface Product { id: string; name: Text; summary: Text; status: Status | string; url: string | null }
export interface Company {
  id: string; parent: string | null; number: string; name: string; domain: string; url: string;
  page: Text | null; field: Text; summary: Text; products: Product[];
}

export const companies = data.companies as Company[];
export const asOf = data.asOf as Text;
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

/** Web3Forms access key: replace the placeholder once the owner has created the form (see TODO-OWNER.md). */
export const WEB3FORMS_KEY = 'WEB3FORMS_ACCESS_KEY_PLACEHOLDER';

export const statusGlyph: Record<string, string> = { live: '●', development: '◐', planned: '○' };

export const t = {
  de: {
    skip: 'Zum Inhalt springen',
    nav: { label: 'Hauptnavigation', group: 'Die Gruppe', structure: 'Struktur', zellingo: 'Zellingo', contact: 'Kontakt' },
    langSwitch: { label: 'English', short: 'EN', hreflang: 'en' },
    status: { live: 'In Betrieb', development: 'In Entwicklung', planned: 'In Planung' } as Record<string, string>,
    company: 'Gesellschaft',
    visit: 'Website besuchen',
    companyPage: 'Zur Unternehmensseite',
    opensNew: '(öffnet extern)',
    asOfLabel: 'Stand',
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
        { term: 'Banken und Investoren', text: 'Registerangaben, Sitz und Vertretung der Gesellschaften ergänzen wir im Impressum, sobald sie vollständig vorliegen.', link: 'https://exzellentgruppe.de/impressum', linkText: 'Impressum' },
        { term: 'Presse', text: 'Eine Pressemappe mit Logos und Unternehmensprofil ist in Vorbereitung. Bis dahin beantworten wir Anfragen direkt.', link: '#kontakt', linkText: 'Presseanfrage' },
        { term: 'Bewerbung', text: 'Offene Stellen veröffentlichen wir auf einer Karriereseite, die gerade entsteht. Initiativbewerbungen nehmen wir gern über das Kontaktformular entgegen.', link: '#kontakt', linkText: 'Initiativ bewerben' },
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
    zellingo: {
      title: 'Zellingo: Sprachlabore der Exzellent Gruppe',
      description: 'Zellingo bündelt die Sprachangebote von Exzellent: Sprachwerk-Deutschkurse, das Sprach Café und Sprachspiele.',
      crumbs: 'Brotkrumen',
      companies: 'Gesellschaften',
      lede: 'Die Sprachlabore der Gruppe. Hier lernt man Deutsch im Kurs, im Gespräch und im Spiel.',
      position: 'Stellung in der Gruppe',
      factsTitle: 'Steckbrief',
      facts: { website: 'Website', parent: 'Gehört zu', field: 'Bereich', offers: 'Angebote', seat: 'Sitz', founded: 'Gegründet', contact: 'Ansprechpartner' },
      pending: 'Angabe folgt',
      whatTitle: 'Was Zellingo macht',
      what: [
        'Zellingo ist die Marke, unter der Exzellent alle Sprachlabore zusammenführt. Ein Sprachlabor ist bei uns ein Ort, an dem Sprache geübt wird, nicht nur erklärt.',
        'Drei Wege führen dorthin: der strukturierte Kurs bei Sprachwerk, der offene Abend im Sprach Café und kurze Spiele, die zwischendurch wiederholen, was im Kurs gelernt wurde.',
      ],
      offersTitle: 'Angebote',
      courseFacts: [
        ['Stufen', 'A1 bis C1'],
        ['Umfang', '40 Stunden je Teilstufe, 80 Stunden je Niveau'],
        ['Abendkurs', '2 × 2 Stunden pro Woche'],
        ['Wochenendkurs', '2 × 3 Stunden pro Woche'],
      ],
      cafeFacts: [['Orte', 'Berlin und Cottbus'], ['Eintritt', 'kostenlos']],
      gamesFacts: [['Stufen', 'A1 bis B2']],
      siblingsTitle: 'Weitere Gesellschaften der Gruppe',
      showInTree: 'In der Struktur zeigen',
      contactTitle: 'Zellingo erreichen',
      contactText: 'Für Kurse und Termine wenden Sie sich direkt an Sprachwerk oder das Sprach Café. Für alles andere nutzen Sie das Kontaktformular der Gruppe.',
      toContact: 'Zum Kontaktformular',
    },
  },
  en: {
    skip: 'Skip to content',
    nav: { label: 'Main navigation', group: 'The group', structure: 'Structure', zellingo: 'Zellingo', contact: 'Contact' },
    langSwitch: { label: 'Deutsch', short: 'DE', hreflang: 'de' },
    status: { live: 'Running', development: 'In development', planned: 'Planned' } as Record<string, string>,
    company: 'Company',
    visit: 'Visit website',
    companyPage: 'Company page',
    opensNew: '(external)',
    asOfLabel: 'As of',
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
        { term: 'Banks and investors', text: 'Registration details, registered office and representatives will be added to the legal notice as soon as they are complete.', link: 'https://exzellentgruppe.de/impressum', linkText: 'Legal notice' },
        { term: 'Press', text: 'A press kit with logos and a company profile is being prepared. Until then we answer requests directly.', link: '#kontakt', linkText: 'Press enquiry' },
        { term: 'Careers', text: 'Open roles will be listed on a careers page that is being built. Speculative applications are welcome through the contact form.', link: '#kontakt', linkText: 'Apply speculatively' },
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
    zellingo: {
      title: 'Zellingo: the language labs of Exzellent Gruppe',
      description: 'Zellingo brings Exzellent\'s language offers together: Sprachwerk German courses, Sprach Café and language games.',
      crumbs: 'Breadcrumb',
      companies: 'Companies',
      lede: 'The group\'s language labs. Learn German in class, in conversation and at play.',
      position: 'Place in the group',
      factsTitle: 'Fact sheet',
      facts: { website: 'Website', parent: 'Part of', field: 'Field', offers: 'Offers', seat: 'Registered office', founded: 'Founded', contact: 'Contact person' },
      pending: 'to follow',
      whatTitle: 'What Zellingo does',
      what: [
        'Zellingo is the brand under which Exzellent brings all its language labs together. To us, a language lab is a place where language is practised, not only explained.',
        'There are three ways in: the structured course at Sprachwerk, the open evening at Sprach Café, and short games that revisit what was learned in class.',
      ],
      offersTitle: 'Offers',
      courseFacts: [
        ['Levels', 'A1 to C1'],
        ['Length', '40 hours per sub-level, 80 hours per level'],
        ['Evening course', '2 × 2 hours a week'],
        ['Weekend course', '2 × 3 hours a week'],
      ],
      cafeFacts: [['Cities', 'Berlin and Cottbus'], ['Entry', 'free']],
      gamesFacts: [['Levels', 'A1 to B2']],
      siblingsTitle: 'Other companies in the group',
      showInTree: 'Show in the structure',
      contactTitle: 'Reaching Zellingo',
      contactText: 'For courses and dates, contact Sprachwerk or Sprach Café directly. For anything else, use the group\'s contact form.',
      toContact: 'Go to the contact form',
    },
  },
};
