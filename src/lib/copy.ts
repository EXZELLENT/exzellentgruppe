/**
 * Page copy for the inner pages. Everything here is either taken from src/data/companies.json
 * or is our own wording that the owner still has to approve (see TODO-OWNER.md).
 * Missing facts are never filled in: they show as visible placeholders.
 */
import type { Lang } from './site';

type CompanyCopy = {
  title: string; description: string;
  /** Hero line: a lead-in and three short steps, set as a staggered stack. */
  lead: string; ways: [string, string, string];
  what: string[];
  /** Extra facts per product id, shown as a small table under the product. */
  facts?: Record<string, [string, string][]>;
  reachText: string;
};

export const companyCopy: Record<string, Record<Lang, CompanyCopy>> = {
  exzellent: {
    de: {
      title: 'Exzellent: Bildungsunternehmen der Exzellent Gruppe',
      description: 'Exzellent ist das Bildungsunternehmen der Exzellent Gruppe: die Lern-App, Werkzeuge für Lernende, Lehrende und das eigene Team, und die Sprachlabore von Zellingo.',
      lead: 'Werkzeuge',
      ways: ['für Lernende,', 'für Lehrende,', 'für das eigene Team.'],
      what: [
        'Exzellent betreibt die Lern-App unter exzellent.co. Daneben entstehen Werkzeuge, die über den Unterricht hinausgehen: ein gemeinsamer Arbeitsplatz für Kundenbeziehungen, Aufgaben und Chat, ein Eignungstest für Bewerberinnen und Bewerber und ein Angebot für Menschen, die neu in Deutschland ankommen.',
        'Unter der Marke Zellingo führt Exzellent außerdem die Sprachlabore der Gruppe: Sprachwerk, das Sprach Café und die Sprachwerk-Spiele.',
      ],
      reachText: 'Für Fragen zu Exzellent und seinen Produkten nutzen Sie das Kontaktformular der Gruppe. Wir leiten Ihre Nachricht an die richtige Stelle weiter.',
    },
    en: {
      title: 'Exzellent: the education business of Exzellent Gruppe',
      description: 'Exzellent is the education business of Exzellent Gruppe: the learning app, tools for learners, teachers and its own team, and the Zellingo language labs.',
      lead: 'Tools',
      ways: ['for learners,', 'for teachers,', 'for its own team.'],
      what: [
        'Exzellent runs the learning app at exzellent.co. Alongside it, tools are being built that reach beyond the classroom: one workspace for customer relations, tasks and chat, an aptitude test for job candidates, and an offer for people who are new to Germany.',
        'Under the Zellingo brand, Exzellent also runs the group\'s language labs: Sprachwerk, Sprach Café and the Sprachwerk games.',
      ],
      reachText: 'For questions about Exzellent and its products, use the group\'s contact form. We will pass your message to the right people.',
    },
  },
  zellingo: {
    de: {
      title: 'Zellingo: Sprachlabore der Exzellent Gruppe',
      description: 'Zellingo bündelt die Sprachangebote von Exzellent: Sprachwerk-Deutschkurse, das Sprach Café und Sprachspiele.',
      lead: 'Deutsch lernen',
      ways: ['im Kurs,', 'im Gespräch,', 'im Spiel.'],
      what: [
        'Zellingo ist die Marke, unter der Exzellent alle Sprachlabore zusammenführt. Ein Sprachlabor ist bei uns ein Ort, an dem Sprache geübt wird, nicht nur erklärt.',
        'Drei Wege führen dorthin: der strukturierte Kurs bei Sprachwerk, der offene Abend im Sprach Café und kurze Spiele, die zwischendurch wiederholen, was im Kurs gelernt wurde.',
      ],
      facts: {
        sprachwerk: [
          ['Stufen', 'A1 bis C1'],
          ['Umfang', '40 Stunden je Teilstufe, 80 Stunden je Niveau'],
          ['Abendkurs', '2 × 2 Stunden pro Woche'],
          ['Wochenendkurs', '2 × 3 Stunden pro Woche'],
        ],
        sprachcafe: [['Orte', 'Berlin und Cottbus'], ['Eintritt', 'kostenlos']],
        'sprachwerk-games': [['Stufen', 'A1 bis B2']],
      },
      reachText: 'Für Kurse und Termine wenden Sie sich direkt an Sprachwerk oder das Sprach Café. Für alles andere nutzen Sie das Kontaktformular der Gruppe.',
    },
    en: {
      title: 'Zellingo: the language labs of Exzellent Gruppe',
      description: 'Zellingo brings Exzellent\'s language offers together: Sprachwerk German courses, Sprach Café and language games.',
      lead: 'Learning German',
      ways: ['in class,', 'in conversation,', 'at play.'],
      what: [
        'Zellingo is the brand under which Exzellent brings all its language labs together. To us, a language lab is a place where language is practised, not only explained.',
        'There are three ways in: the structured course at Sprachwerk, the open evening at Sprach Café, and short games that revisit what was learned in class.',
      ],
      facts: {
        sprachwerk: [
          ['Levels', 'A1 to C1'],
          ['Length', '40 hours per sub-level, 80 hours per level'],
          ['Evening course', '2 × 2 hours a week'],
          ['Weekend course', '2 × 3 hours a week'],
        ],
        sprachcafe: [['Cities', 'Berlin and Cottbus'], ['Entry', 'free']],
        'sprachwerk-games': [['Levels', 'A1 to B2']],
      },
      reachText: 'For courses and dates, contact Sprachwerk or Sprach Café directly. For anything else, use the group\'s contact form.',
    },
  },
  'rrr-gruppe': {
    de: {
      title: 'RRR Gruppe: Raumfahrt in der Exzellent Gruppe',
      description: 'Die RRR Gruppe ist der Raumfahrtzweig der Exzellent Gruppe. Sie baut drei Programme auf: extraterrestrische Forschung, Mars und Energie.',
      lead: 'Drei Programme',
      ways: ['extraterrestrisch,', 'Mars,', 'Energie.'],
      what: [
        'Die RRR Gruppe ist der Raumfahrtzweig der Exzellent Gruppe und gehört ihr direkt. Sie steht am Anfang: Alle drei Programme sind in Planung.',
        'Ziele, Partner und Zeitpläne der Programme veröffentlichen wir hier, sobald sie feststehen. Bis dahin zeigt diese Seite nur, was bereits entschieden ist.',
      ],
      reachText: 'Anfragen zur RRR Gruppe und ihren Programmen, auch von möglichen Partnern, nehmen wir über das Kontaktformular der Gruppe entgegen.',
    },
    en: {
      title: 'RRR Gruppe: space exploration in Exzellent Gruppe',
      description: 'RRR Gruppe is the space venture of Exzellent Gruppe. It is setting up three programmes: extraterrestrial research, Mars and energy.',
      lead: 'Three programmes',
      ways: ['extraterrestrial,', 'Mars,', 'energy.'],
      what: [
        'RRR Gruppe is the space venture of Exzellent Gruppe and is owned by it directly. It is at the very beginning: all three programmes are planned.',
        'Aims, partners and timelines will be published here once they are settled. Until then, this page only shows what has been decided.',
      ],
      reachText: 'Enquiries about RRR Gruppe and its programmes, including from possible partners, are welcome through the group\'s contact form.',
    },
  },
};

export const about = {
  de: {
    title: 'Unternehmen: Auftrag und Aufbau der Exzellent Gruppe',
    description: 'Wie die Exzellent Gruppe aufgebaut ist, wofür sie steht und was über ihre Geschichte und Leitung noch folgt.',
    runningHead: 'Unternehmen',
    h1a: 'Eine Gruppe,',
    h1b: 'drei Felder.',
    lede: 'Die Exzellent Gruppe hält Unternehmen in drei Feldern: Bildung, Sprache und Raumfahrt. Sie selbst betreibt keine Produkte. Sie gibt den Gesellschaften einen gemeinsamen Rahmen.',
    factsTitle: 'Die Gruppe in Kürze',
    facts: { name: 'Name', website: 'Website', companies: 'Gesellschaften', fields: 'Felder', products: 'Produkte und Programme', seat: 'Sitz', founded: 'Gegründet', leadership: 'Leitung', register: 'Registereintrag' },
    productsCount: (live: number, total: number) => `${total}, davon ${live} in Betrieb`,
    missionTitle: 'Auftrag',
    mission: [
      'Was die Gruppe heute tut, lässt sich genau sagen: Sie hält ein Bildungsunternehmen mit einer Lern-App, die Sprachlabore dieses Unternehmens und ein junges Raumfahrtvorhaben.',
      'Ein ausformuliertes Leitbild, das sagt, warum diese drei Felder zusammengehören, liegt noch nicht vor. Wir veröffentlichen es hier, sobald es feststeht, und schreiben vorher keines hin.',
    ],
    missionPending: 'Leitbild',
    valuesTitle: 'Werte',
    valuesText: 'Auch die Werte der Gruppe denken wir uns nicht für diese Website aus. Sie stehen hier, sobald die Gruppe sie festgelegt hat.',
    valuesPending: 'Werte',
    structureTitle: 'Aufbau der Gruppe',
    structureLead: 'Die Muttergesellschaft hält zwei Gesellschaften direkt. Zellingo gehört zu Exzellent.',
    structureNote: 'Die Startseite zeigt die Struktur als Grafik.',
    toTree: 'Zur Grafik',
    holds: 'hält',
    productsOf: (n: number) => (n === 1 ? '1 Produkt' : `${n} Produkte`),
    openTitle: 'Die Gruppe in Kürze',
    openLead: 'Was feststeht und was noch fehlt. Fehlende Angaben ergänzen wir, sobald sie vorliegen; bis dahin bleiben die Stellen sichtbar leer.',
    open: [
      { term: 'Geschichte', label: 'Chronik' },
      { term: 'Gründung', label: 'Gründungsdatum' },
      { term: 'Leitung', label: 'Geschäftsführung' },
      { term: 'Rechtliches', label: 'Rechtsform, Sitz und Registereintrag', link: 'impressum' as const, linkText: 'Zum Impressum' },
    ],
    nextTitle: 'Weiter',
  },
  en: {
    title: 'About: purpose and structure of Exzellent Gruppe',
    description: 'How Exzellent Gruppe is structured, what it stands for, and what is still to follow about its history and leadership.',
    runningHead: 'About',
    h1a: 'One group,',
    h1b: 'three fields.',
    lede: 'Exzellent Gruppe holds companies in three fields: education, language and space. It runs no products itself. It gives its companies a shared frame.',
    factsTitle: 'The group at a glance',
    facts: { name: 'Name', website: 'Website', companies: 'Companies', fields: 'Fields', products: 'Products and programmes', seat: 'Registered office', founded: 'Founded', leadership: 'Leadership', register: 'Commercial register' },
    productsCount: (live: number, total: number) => `${total}, of which ${live} running`,
    missionTitle: 'Purpose',
    mission: [
      'What the group does today can be said precisely: it holds an education business with a learning app, that business\'s language labs, and a young space venture.',
      'A written mission statement, saying why these three fields belong together, does not exist yet. We will publish it here once it is settled, and will not fill the gap before then.',
    ],
    missionPending: 'Mission statement',
    valuesTitle: 'Values',
    valuesText: 'Nor do we make up the group\'s values for this website. They will appear here once the group has set them.',
    valuesPending: 'Values',
    structureTitle: 'How the group is structured',
    structureLead: 'The parent company holds two companies directly. Zellingo belongs to Exzellent.',
    structureNote: 'The home page shows the structure as a chart.',
    toTree: 'Go to the chart',
    holds: 'holds',
    productsOf: (n: number) => (n === 1 ? '1 product' : `${n} products`),
    openTitle: 'The group at a glance',
    openLead: 'What is settled and what is still missing. We will add missing details once they are available; until then the gaps stay visible.',
    open: [
      { term: 'History', label: 'History' },
      { term: 'Founding', label: 'Founding date' },
      { term: 'Leadership', label: 'Management' },
      { term: 'Legal', label: 'Legal form, registered office and register entry', link: 'impressum' as const, linkText: 'Go to the legal notice' },
    ],
    nextTitle: 'Next',
  },
};

export const products = {
  de: {
    title: 'Produkte: alles, was die Exzellent Gruppe betreibt',
    description: 'Alle Produkte und Programme der Exzellent Gruppe in einem Index, nach Gesellschaft und Zielgruppe filterbar.',
    runningHead: 'Produkte',
    h1: 'Produkte und Programme',
    lede: 'Alles, was die Gesellschaften der Gruppe betreiben, entwickeln oder planen, auf einer Liste. Bei jedem Eintrag steht, wie weit er ist.',
    filterTitle: 'Filter',
    company: 'Gesellschaft',
    audience: 'Für wen',
    all: 'Alle',
    reset: 'Filter zurücksetzen',
    count: (n: number, total: number) => (n === total ? `${total} Einträge` : `${n} von ${total} Einträgen`),
    empty: 'Für diese Auswahl gibt es keinen Eintrag.',
    cols: { name: 'Produkt', company: 'Gesellschaft', audience: 'Für wen', status: 'Stand' },
    noAddress: 'Noch keine öffentliche Adresse',
    audienceNote: 'Die Zuordnung zu Zielgruppen ist vorläufig.',
  },
  en: {
    title: 'Products: everything Exzellent Gruppe runs',
    description: 'All products and programmes of Exzellent Gruppe in one index, filterable by company and audience.',
    runningHead: 'Products',
    h1: 'Products and programmes',
    lede: 'Everything the group\'s companies run, build or plan, on one list. Each entry shows how far along it is.',
    filterTitle: 'Filter',
    company: 'Company',
    audience: 'For whom',
    all: 'All',
    reset: 'Reset filters',
    count: (n: number, total: number) => (n === total ? `${total} entries` : `${n} of ${total} entries`),
    empty: 'There is no entry for this selection.',
    cols: { name: 'Product', company: 'Company', audience: 'For whom', status: 'Status' },
    noAddress: 'No public address yet',
    audienceNote: 'The audience labels are provisional.',
  },
};

export const careers = {
  de: {
    title: 'Karriere bei der Exzellent Gruppe',
    description: 'Wie Bewerbungen bei der Exzellent Gruppe ablaufen, welche Stellen offen sind und wie Sie sich initiativ bewerben.',
    runningHead: 'Karriere',
    h1a: 'Arbeiten in',
    h1b: 'der Gruppe.',
    lede: 'Stellen gibt es in allen Gesellschaften: bei Exzellent, Zellingo und der RRR Gruppe. Hier steht, wie eine Bewerbung abläuft, was gerade offen ist und wie Sie sich melden, wenn nichts Passendes dabei ist.',
    processTitle: 'So läuft eine Bewerbung',
    processLead: 'Der Ablauf ist für alle Gesellschaften gleich.',
    steps: [
      { title: 'Sie bewerben sich', text: 'auf eine ausgeschriebene Stelle oder initiativ über das Formular unten. Ein Anschreiben in ganzen Sätzen genügt; einen Lebenslauf können Sie als Link mitschicken.' },
      { title: 'Die Gesellschaft liest mit', text: 'Ihre Bewerbung geht an die Gesellschaft, für die Sie sich interessieren. Dort entscheidet man, ob es weitergeht, und meldet sich bei Ihnen.' },
      { title: 'Ein Gespräch', text: 'Wenn es passt, lernen wir uns in einem Gespräch kennen: über die Aufgabe, Ihre Erfahrung und die Bedingungen.' },
      { title: 'Für manche Rollen: ein Eignungstest', text: 'Für einige Stellen entsteht ein Eignungstest, den Sie nach Anmeldung online ablegen. Ob er für eine Stelle gilt, steht in der Ausschreibung.' },
    ],
    jobsTitle: 'Offene Stellen',
    jobsEmpty: 'Zurzeit ist keine Stelle ausgeschrieben.',
    jobsEmptyText: 'Neue Stellen erscheinen hier, sobald sie offen sind. Wenn Sie nicht warten möchten, bewerben Sie sich initiativ.',
    jobFacts: { company: 'Gesellschaft', location: 'Ort', type: 'Art', since: 'Ausgeschrieben' },
    apply: 'Bewerben',
    formTitle: 'Initiativ bewerben',
    formLead: 'Sagen Sie uns, wer Sie sind und was Sie bei uns tun möchten. Wir leiten Ihre Bewerbung an die passende Gesellschaft weiter.',
    form: {
      area: 'Interesse an', areas: ['Egal, offen für alles', 'Exzellent', 'Zellingo', 'RRR Gruppe'],
      role: 'Welche Aufgabe suchen Sie?', link: 'Lebenslauf oder Profil (Link)', linkHint: 'Zum Beispiel ein Link zu Ihrem Lebenslauf, LinkedIn oder Portfolio.',
      message: 'Anschreiben', send: 'Bewerbung senden', subject: 'exzellentgruppe.de: Initiativbewerbung',
    },
  },
  en: {
    title: 'Careers at Exzellent Gruppe',
    description: 'How applications at Exzellent Gruppe work, which roles are open, and how to apply speculatively.',
    runningHead: 'Careers',
    h1a: 'Working in',
    h1b: 'the group.',
    lede: 'Roles come up in every company of the group: Exzellent, Zellingo and RRR Gruppe. This page explains how an application works, what is open right now, and how to get in touch if nothing fits.',
    processTitle: 'How an application works',
    processLead: 'The process is the same for every company.',
    steps: [
      { title: 'You apply', text: 'for an advertised role, or speculatively through the form below. A cover letter in full sentences is enough; you can add a link to your CV.' },
      { title: 'The company reads it', text: 'Your application goes to the company you are interested in. They decide whether to take it further and get back to you.' },
      { title: 'A conversation', text: 'If it fits, we get to know each other in a conversation: about the role, your experience and the terms.' },
      { title: 'For some roles: an aptitude test', text: 'An aptitude test is being built for some roles, taken online after signing in. The job ad says whether it applies.' },
    ],
    jobsTitle: 'Open roles',
    jobsEmpty: 'There are no open roles right now.',
    jobsEmptyText: 'New roles will appear here as soon as they open. If you would rather not wait, apply speculatively.',
    jobFacts: { company: 'Company', location: 'Location', type: 'Type', since: 'Posted' },
    apply: 'Apply',
    formTitle: 'Apply speculatively',
    formLead: 'Tell us who you are and what you would like to do with us. We will pass your application to the right company.',
    form: {
      area: 'Interested in', areas: ['Any, open to everything', 'Exzellent', 'Zellingo', 'RRR Gruppe'],
      role: 'What kind of role are you looking for?', link: 'CV or profile (link)', linkHint: 'For example a link to your CV, LinkedIn or portfolio.',
      message: 'Cover letter', send: 'Send application', subject: 'exzellentgruppe.de: speculative application',
    },
  },
};

export const news = {
  de: {
    title: 'News und Presse: Exzellent Gruppe',
    description: 'Neuigkeiten aus der Exzellent Gruppe und Material für die Presse.',
    runningHead: 'News und Presse',
    h1: 'News und Presse',
    lede: 'Was es Neues aus der Gruppe gibt, und was die Presse bei uns findet.',
    postsTitle: 'Neuigkeiten',
    readMore: 'Weiterlesen',
    kitTitle: 'Pressemappe',
    kitLead: 'Die Pressemappe ist in Vorbereitung. Sie wird enthalten:',
    kit: [
      { name: 'Logos', text: 'Die Wort-Bild-Marken der Gruppe und ihrer Gesellschaften, für helle und dunkle Hintergründe.' },
      { name: 'Fact Sheet', text: 'Die Gruppe auf einer Seite: Gesellschaften, Felder, Produkte, Sitz und Ansprechpartner.' },
      { name: 'Pressekontakt', text: 'Eine feste Ansprechperson für Presseanfragen.' },
    ],
    kitStatus: 'In Vorbereitung',
    kitContact: 'Bis die Mappe vorliegt, beantworten wir Presseanfragen direkt über das Kontaktformular. Wählen Sie dort das Anliegen „Presse“.',
    toContact: 'Presseanfrage senden',
    back: 'Alle Neuigkeiten',
    published: 'Veröffentlicht am',
  },
  en: {
    title: 'News and press: Exzellent Gruppe',
    description: 'News from Exzellent Gruppe and material for the press.',
    runningHead: 'News and press',
    h1: 'News and press',
    lede: 'What is new in the group, and what the press can find here.',
    postsTitle: 'News',
    readMore: 'Read more',
    kitTitle: 'Press kit',
    kitLead: 'The press kit is being prepared. It will contain:',
    kit: [
      { name: 'Logos', text: 'The logos of the group and its companies, for light and dark backgrounds.' },
      { name: 'Fact sheet', text: 'The group on one page: companies, fields, products, registered office and contacts.' },
      { name: 'Press contact', text: 'A named person for press enquiries.' },
    ],
    kitStatus: 'In preparation',
    kitContact: 'Until the kit is ready, we answer press enquiries directly through the contact form. Choose the topic “Press” there.',
    toContact: 'Send a press enquiry',
    back: 'All news',
    published: 'Published',
  },
};

export const contactPage = {
  de: {
    title: 'Kontakt: Exzellent Gruppe',
    description: 'So erreichen Sie die Exzellent Gruppe und ihre Gesellschaften.',
    runningHead: 'Kontakt',
    h1: 'Schreiben Sie uns.',
    lede: 'Ein Formular für die ganze Gruppe. Wir leiten Ihre Nachricht an die Gesellschaft weiter, die sie betrifft, und antworten von dort.',
    detailsTitle: 'Anschrift und Telefon',
    details: { post: 'Postanschrift', email: 'E-Mail', phone: 'Telefon' },
    directTitle: 'Direkt zu den Angeboten',
    directLead: 'Für Kurse, Termine und die Lern-App erreichen Sie die Angebote auch direkt:',
  },
  en: {
    title: 'Contact: Exzellent Gruppe',
    description: 'How to reach Exzellent Gruppe and its companies.',
    runningHead: 'Contact',
    h1: 'Write to us.',
    lede: 'One form for the whole group. We pass your message to the company it concerns, and they answer.',
    detailsTitle: 'Address and phone',
    details: { post: 'Postal address', email: 'Email', phone: 'Phone' },
    directTitle: 'Straight to the offers',
    directLead: 'For courses, dates and the learning app, you can also go to the offers directly:',
  },
};
