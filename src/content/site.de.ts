/**
 * Deutsche Texte der Website. Gleiche Struktur wie `en` in site.ts: jede Zeile hier entspricht einer Zeile dort.
 * Ansprache: "Sie". Keine Gedankenstriche. Keine Kundennamen, Logos oder Personennamen.
 */
import type { SiteContent, IntegrationStatus } from './site';

export const de: SiteContent = {
  meta: {
    title: 'Spind',
    description:
      'Spind ist der Smart Locker für die Unternehmens-IT: Mitarbeitende holen, tauschen und geben Geräte rund um die Uhr an jedem Standort ab, und die IT sieht jede Übergabe.',
    ogAlt: 'Spind, der Smart Locker für die Unternehmens-IT',
    homeLabel: 'Spind, Startseite',
  },

  nav: {
    groups: [
      {
        id: 'product',
        label: 'Produkt',
        columns: [
          {
            title: 'Produkt',
            items: [
              { label: 'Module und Größen', text: 'Klein starten, mitwachsen', href: '/locker', icon: 'modules' },
              { label: 'Partner werden', text: 'Mit Spind in Ihrer Region arbeiten', href: '/partners', icon: 'partners' },
            ],
          },
          {
            title: 'Software',
            items: [
              { label: 'Plattform', text: 'Jeder Locker in einer Anwendung', href: '/platform', icon: 'platform' },
              { label: 'Abläufe', text: 'Fünf Aktionen hinter jeder Übergabe', href: '/workflows', icon: 'workflows' },
              { label: 'Integrationen', text: 'Ihre Systeme und Ihre Partner', href: '/integrations', icon: 'integrations' },
              { label: 'Sicherheit', text: 'ISO 27001, Rollen und Protokoll', href: '/security', icon: 'security' },
            ],
          },
        ],
        feature: {
          label: 'Video',
          title: 'Spind in Aktion',
          text: 'Ein kurzer Film einer echten Abholung, von der Anfrage bis zum offenen Fach.',
          cta: 'Video ansehen',
          // Opens the film in an overlay (VideoModal), there is no video page.
          href: '#video',
        },
      },
      {
        id: 'use-cases',
        label: 'Anwendungsfälle',
        columns: [
          {
            title: 'Geräte-Lebenszyklus',
            items: [
              { label: 'Defektes Gerät tauschen', text: 'Neues nehmen, altes abgeben', href: '/use-cases/faulty-device-swap' },
              { label: 'Leihgeräte', text: 'Ein Gerät auf Zeit, z. B. für Projekte', href: '/use-cases/temporary-device' },
              { label: 'Verlorenes Gerät', text: 'Ersatz noch am selben Tag', href: '/use-cases/lost-device' },
              { label: 'EOU-Rollout', text: 'Altgerät rein, Neugerät raus', href: '/use-cases/eou-rollout' },
            ],
          },
          {
            title: 'Menschen und Standorte',
            items: [
              { label: 'Onboarding', text: 'Der erste Tag beginnt am Locker', href: '/use-cases/onboarding' },
              { label: 'Offboarding-Rückgabe', text: 'Rückgabe jederzeit möglich', href: '/use-cases/offboarding' },
              { label: 'IT an vielen Standorten', text: 'Ein Prozess für jede Filiale', href: '/use-cases/multi-site' },
            ],
          },
        ],
        feature: {
          label: 'Business Case',
          title: 'Wie viel IT-Zeit Spind spart',
          text: 'Geben Sie Ihre eigenen Zahlen ein und sehen Sie, wie viele Stunden Ihr IT-Team zurückgewinnt.',
          cta: 'Zum Rechner',
          href: '/business-case',
        },
      },
    ],
    links: [] as { id: string; label: string; href: string }[],
    customers: { label: 'Kundengeschichten', text: 'Wie IT-Teams Spind nutzen', href: '/customers' },
    caseStudies: {
      label: 'Fallstudien',
      feature: {
        label: 'Alle Geschichten',
        title: 'Wie IT-Teams Übergaben mit Spind abwickeln',
        text: 'Alle Kundengeschichten an einem Ort, nach Branche gefiltert.',
        cta: 'Alle Geschichten',
        href: '/customers',
      },
    },
    cta: 'Termin buchen',
    languages: [
      { code: 'en', label: 'English' },
      { code: 'de', label: 'Deutsch' },
    ],
    languageLabel: 'Sprache',
    menu: 'Menü',
    close: 'Menü schließen',
    skip: 'Zum Inhalt springen',
  },

  hero: {
    title: 'Geräte rund um die Uhr verfügbar, ohne den IT-Support zu belasten',
    intro: 'Mitarbeitende fordern ein Gerät in der App an oder halten einfach ihren Ausweis an den Locker, Spind öffnet das richtige Fach, und die IT sieht jede Übergabe.',
    primary: 'Termin buchen',
    secondary: 'So funktioniert es',
    lockerLabel: 'Vorderansicht eines Spind Lockers mit Master-Modul und Fächern, ein Fach ist offen',
    screen: {
      idleTitle: 'Gerät abholen',
      idleText: 'Ausweis antippen',
      start: 'Start',
      openTitle: 'Fach {n} ist offen',
      openText: 'Gerät nehmen und schließen',
      footer: 'Rund um die Uhr',
    },
  },

  /** Home "Use cases": every use case as a card with its picture (sections/UseCases.astro). */
  useCasesHome: {
    title: 'Ein Locker für jede Geräteübergabe',
  },

  problem: {
    title: 'Geräteübergaben passen nicht mehr zur heutigen Arbeitsweise',
    intro: '',
    cards: [
      { icon: 'waste', title: 'Verschwendetes Talent', text: 'Erfahrene Leute verbringen Stunden mit Übergaben statt mit ihrer Arbeit' },
      { icon: 'hybrid', title: 'Hybrides Arbeiten', text: 'Mitarbeitende sind selten vor Ort, wenn die IT da ist' },
      { icon: 'sites', title: 'Viele Standorte', text: 'Jede Filiale erwartet denselben Service, doch nur wenige haben IT vor Ort' },
      { icon: 'offhours', title: 'Außerhalb der Bürozeiten', text: 'Geräte fallen um 6 Uhr und am Wochenende aus, nicht nur von 9 bis 17 Uhr' },
    ],
    vis: {
      waste: {
        tickets: [
          { title: 'Laptoptausch', min: '45 Min.', icon: 'swap' },
          { title: 'Onboarding-Laptop', min: '50 Min.', icon: 'onboarding' },
          { title: 'Handy abholen', min: '30 Min.', icon: 'pickup' },
          { title: 'Laptop-Rückgabe', min: '40 Min.', icon: 'return' },
          { title: 'Leihgerät', min: '35 Min.', icon: 'validity' },
        ],
      },
      hybrid: { office: 'Büro', home: 'Zuhause', employee: 'Mitarbeitende', it: 'IT' },
      sites: { it: 'IT' },
      offhours: { day: 'Samstag', time: '06:12', closed: 'Service Desk geschlossen' },
    },
  },

  sectionLabels: {
    'use-cases': 'Anwendungsfälle',
    partners: 'Partnerprogramm',
    problem: 'Das Problem',
    'how-it-works': 'So funktioniert es',
    modules: 'Module und Größen',
    workflows: 'Anwendungsfälle',
    compare: 'Heute vs Spind',
    platform: 'Plattform',
    integrations: 'Integrationen',
    clients: 'Kunden',
    quotes: 'Kunden',
    pricing: 'Preise',
    'go-live': 'Einführung',
    faq: 'Häufige Fragen',
    'integration-faq': 'Häufige Fragen',
    video: 'Video',
    service: 'Service',
    flow: 'So funktioniert es',
    more: 'Weitere Anwendungsfälle',
    glance: 'Auf einen Blick',
    situation: 'Das Problem',
    log: 'Protokoll',
    benefits: 'Was sich ändert',
    connects: 'Integrationen',
    proof: 'Kunden',
    'uc-faq': 'Häufige Fragen',
    map: 'Architektur',
    systems: 'Systeme',
    services: 'Services',
    levels: 'Partnerzugang',
    security: 'Sicherheit',
    anatomy: 'So läuft eine Übergabe',
    actions: 'Aktionen',
    roles: 'Rollen',
    hardware: 'Hardware',
    'site-needs': 'Vor Ort',
    'workflow-faq': 'Häufige Fragen',
    'platform-faq': 'Häufige Fragen',
    'locker-faq': 'Häufige Fragen',
    'product-more': 'Produkt',
    contact: 'Kontakt',
    'business-case': 'Business Case',
    stories: 'Kundengeschichten',
    cta: 'Nächster Schritt',
    features: 'Funktionen',
  } as Record<string, string>,

  how: {
    title: 'In 4 Schritten von der Anfrage zum Gerät',
    intro: '',
    steps: [
      { key: 'request', role: 'Mitarbeitende', title: 'Anfragen', text: 'Mitarbeitende fragen in der App oder im Firmen-Chat an, oder gehen einfach direkt zum Locker.', shot: 'Eine Mitarbeiterin fordert am Smartphone einen Ersatz-Laptop an' },
      { key: 'identify', role: 'Mitarbeitende', title: 'Ausweisen', text: 'Sie halten ihren RFID-Ausweis an, scannen den QR-Code oder geben die PIN aus der Anfrage ein.', shot: 'Eine Mitarbeiterin hält ihren Firmenausweis an den Locker' },
      { key: 'open', role: 'Spind', title: 'Öffnen', text: 'Spind öffnet das richtige Fach: Sie nehmen das neue Gerät und lassen das alte da.', shot: 'Ein offenes, blau beleuchtetes Fach mit einem Laptop' },
      { key: 'tracked', role: 'IT', title: 'Protokolliert', text: 'Jede Aktion wird mit Person, Gerät, Fach und Uhrzeit protokolliert, so sieht die IT jede Übergabe.', shot: 'Die IT prüft das Übergabe-Protokoll am Laptop' },
    ],
    photoPlaceholder: 'Foto folgt',
    lockerLabel: 'Spind Locker mit dem aktuellen Schritt: Anfrage, Ausweis, offenes Fach oder protokolliert',
    screen: { request: 'Neue Anfrage', code: 'Ausweis, QR, PIN', open: 'Fach 08 offen', logged: 'Protokolliert' },
    screenSub: { request: 'Defektes Gerät tauschen', code: 'Ausweis antippen oder Code scannen', open: 'Neues nehmen, altes hineinlegen', logged: 'Tausch für die IT gespeichert' },
    drawerLabel: 'Fach',
  },

  modules: {
    title: 'Gebaut nach Industriestandards',
    intro: '',
    labels: { master: 'Otto', s24: 'Lotte', n8: 'Bruno', m124: 'Greta' },
    height: '850 MM',
    lockerLabel: 'Spind Module nebeneinander: Otto, Lotte, Bruno und Greta, 850 mm hoch',
    fitTitle: 'Beispiel Fachgröße',
    fit: [
      { device: 'iPhone 17 Pro Max', size: '163 × 78 × 9', opening: '175 × 90', result: '12 mm Luft', drawer: 'small', draw: { w: 175, h: 90, dw: 163, dh: 9 } },
      { device: 'MacBook Pro 16″', size: '356 × 248 × 17', opening: '500 × 90', result: '144 mm Luft', drawer: 'wide', draw: { w: 500, h: 90, dw: 356, dh: 17 } },
    ],
    fitHead: { size: 'Größe (mm)', opening: 'Öffnung B × H (mm)' },
    fitHint: 'Fahren Sie über ein Fach, um zu sehen, was hineinpasst',
  },

  workflows: {
    compareTitle: 'Was sich mit Spind ändert',
    today: 'Heute',
    withLead: 'Mit',
    withBrand: 'Spind',
    compare: [
      ['Ticket schreiben', 'In der App anfragen oder Ausweis am Locker antippen'],
      ['Auf einen Termin warten', 'Jederzeit abholen, rund um die Uhr'],
      ['Übergabe durch die IT', 'Keine IT-Person vor Ort nötig'],
      ['Dem Altgerät hinterherlaufen', 'Das Altgerät kommt zurück ins Fach'],
      ['Ein eigener Prozess pro Standort', 'Ein Prozess für jede Filiale'],
    ],
  },

  platform: {
    title: 'Jeder Standort in einer Übersicht',
    intro: '',
    features: [
      { key: 'status', title: 'Live-Status', text: 'Verfügbarkeit jedes Lockers im Blick' },
      { key: 'capacity', title: 'Kapazität', text: 'Was mit dem vorhandenen Platz möglich ist' },
      { key: 'requests', title: 'Anfragen', text: 'Offen, erledigt, storniert oder abgelaufen' },
      { key: 'expiry', title: 'Code-Gültigkeit', text: 'Legen Sie fest, wie lange Codes gelten' },
      { key: 'log', title: 'Aktivitätsprotokoll', text: 'Jede Befüllung, Abholung und Rückgabe pro Locker' },
      { key: 'maps', title: 'Karten', text: 'Jeden Locker nach Filiale, Ort oder Seriennummer finden' },
    ],
    mockLabel: 'Unsere Anwendung: Locker-Übersicht und letzte Anfragen',
    snaps: {
      status: { title: 'Foyer, Gebäude A', legend: ['Frei', 'Belegt', 'Reserviert'] },
      capacity: { title: 'Kapazität', rows: [['Otto', 7, 10], ['Lotte', 19, 24], ['Bruno', 3, 8]] as [string, number, number][], note: '29 von 42 Fächern belegt' },
      requests: { title: 'Anfragen', rows: [['Tausch, Laptop', 'Offen'], ['Abholung, Smartphone', 'Erledigt'], ['Leihe, Laptop', 'Erledigt'], ['Rückgabe, Headset', 'Abgelaufen'], ['Abholung, Tablet', 'Storniert']] as [string, string][] },
      expiry: { title: 'Abholcode', code: '4821', validFor: 'Gültig für', options: ['24 h', '48 h', '7 Tage'], picked: 1, until: 'Läuft ab Do 18:00' },
      log: { title: 'Protokoll', rows: [['Mo 08:12', 'Laptop abgeholt', 'Fach 04'], ['Mo 08:13', 'Altgerät zurückgegeben', 'Fach 04'], ['Mo 11:40', 'Fächer befüllt', 'Servicepartner'], ['Di 07:05', 'Smartphone getauscht', 'Fach 09']] as [string, string, string][] },
      maps: { search: 'Filiale oder Seriennummer suchen', pins: ['Zentrale', 'Filiale Graz', 'Lager Linz'] },
    },
  },

  status: { available: 'Verfügbar', request: 'Auf Anfrage', pilot: 'Pilot' } as Record<IntegrationStatus, string>,

  integrations: {
    title: 'Verbunden mit den Tools, die Sie schon nutzen',
    intro: '',
    hubTitle: 'Jede Übergabe landet in Ihren Systemen',
    readFull: 'Mehr lesen',
    lissaHref: '/integrations',
    hubText: 'Spind verbindet sich mit Ihrer Anmeldung, Ihrem MDM, Ihren Asset-Daten und Ihrem Service Desk, sodass jede Übergabe sie von selbst aktualisiert.',
    items: [
      { key: 'lissa', title: 'LISSA Asset', text: 'Jedes Gerät im Fach ist ein Asset mit seiner ganzen Historie.', logo: true, status: 'available' as IntegrationStatus },
      { key: 'access', title: 'Ausweis, QR oder PIN', text: 'Mitarbeitende öffnen Fächer mit RFID-Ausweis, QR-Code oder PIN.', status: 'available' as IntegrationStatus },
      { key: 'endpoint', title: 'Endpoint-Management', text: 'Geräte werden über Ihr MDM registriert und abgesichert.', status: 'available' as IntegrationStatus },
      { key: 'service', title: 'Field Service', text: 'Unser Partner holt defekte Geräte ab und legt neue ein.', status: 'available' as IntegrationStatus },
      { key: 'teams', title: 'Chat-Apps', text: 'Mitarbeitende fragen im Chat an und erhalten einen Abholcode.', status: 'request' as IntegrationStatus },
      { key: 'servicedesk', title: 'Ihr Service Desk', text: 'Informiert ohne Ticket, mit CMDB-Abgleich.', status: 'request' as IntegrationStatus },
    ],
    note: 'Sie brauchen ein bestimmtes System? Wir binden es in der Connect-Phase Ihrer Einführung an.',
    more: 'Alle Integrationen',
  },

  productMore: { title: 'Mehr zum Produkt' },

  platformPage: {
    label: 'Plattform',
    title: 'Jeder Locker, jede Anfrage und jedes Gerät in einer Anwendung',
    intro: 'Die IT legt Anfragen an, verfolgt jede Übergabe und sieht den Bestand jedes Lockers, in der Anwendung hinter jedem Spind.',
    meta: 'Unsere Anwendung für jeden Spind Locker: Live-Status, Kapazität, Anfragen, Code-Gültigkeit, Aktivitätsprotokoll, Karten, Rollen und Sicherheit für Unternehmen.',
    primary: 'Demo buchen',
    secondary: 'Business Case berechnen',
    featuresTitle: 'Was die IT in unserer Anwendung sieht',
    rolesTitle: 'Jeder sieht nur die eigene Arbeit',
    rolesSees: 'Sieht',
    rolesOpens: 'Öffnet',
    rolesPrev: 'Vorherige Rolle',
    rolesNext: 'Nächste Rolle',
    photoPlaceholder: 'Foto folgt',
    roles: [
      { key: 'roles', title: 'Mitarbeitende', examples: 'Ausweis, QR-Code oder PIN', text: 'Fragen ein Gerät in der App, in ihrer Chat-App oder am Locker an und öffnen nur das Fach, das für sie bestimmt ist.', sees: 'Ihre eigenen Anfragen', opens: 'Nur das Fach, das für sie bestimmt ist', link: { label: 'So läuft eine Abholung', href: '/locker#how-it-works' }, photo: 'Eine Mitarbeiterin holt einen Laptop aus einem offenen, blau beleuchteten Fach', img: '/images/roles/employee.jpg' },
      { key: 'lissa', title: 'IT-Team', examples: 'Unsere Anwendung', text: 'Legt Anfragen an, bestimmt, wie lange Codes gelten, und verfolgt jeden Locker, Standort und jede Übergabe.', sees: 'Jeden Locker, Standort und jede Übergabe', opens: 'Jedes Fach, über eine Anfrage', link: { label: 'Was die IT sieht', href: '#features' }, photo: 'Eine IT-Kollegin prüft den Locker mit dem Tablet', img: '/images/partners/filling.jpg' },
      { key: 'partner', title: 'Servicepartner', examples: 'Ausweis, Code oder Login', text: 'Sehen nur ihre eigenen Standorte, Anfragen und Historie und öffnen nur die Fächer ihrer Anfragen.', sees: 'Ihre eigenen Standorte, Anfragen und Historie', opens: 'Nur die Fächer ihrer Anfragen', link: { label: 'So erhalten Partner Zugang', href: '/integrations#levels' }, photo: 'Eine Servicepartnerin öffnet ein Fach mit ihrem Ausweis', img: '/images/partners/partner.jpg' },
      { key: 'tenant', title: 'Unternehmen an einem gemeinsamen Standort', examples: 'Mandantentrennung', text: 'Jedes Unternehmen sieht nur seine eigenen Fächer, Rechte und Geräte, auch in einer gemeinsamen Lobby.', sees: 'Nur die Fächer und Geräte des eigenen Unternehmens', opens: 'Nur die eigenen Fächer, in einer gemeinsamen Lobby', link: { label: 'Sicherheit und Mandantentrennung', href: '/security' }, photo: 'Mitarbeitende zweier Unternehmen nutzen einen Locker in einer gemeinsamen Lobby', img: '/images/roles/tenant.jpg' },
    ],
    faqTitle: 'Fragen zur Plattform',
    faq: [
      { q: 'Können wir belegen, wer welches Gerät wann hatte?', a: 'Ja, jede Befüllung, Abholung, Rückgabe und jeder Tausch wird mit Person, Gerät, Fach und Zeit protokolliert.' },
      { q: 'Sieht ein Servicepartner unsere anderen Standorte?', a: 'Nein, ein Partner sieht nur seine eigenen Standorte, Anfragen und Historie und öffnet nur die Fächer seiner Anfragen.' },
      { q: 'Brauchen wir ein eigenes Asset-Tool?', a: 'Nein, LISSA Asset ist enthalten, daher ist jedes Gerät im Fach ein Asset mit seiner ganzen Historie.' },
      { q: 'Finden wir einen Locker nach Standort oder Seriennummer?', a: 'Ja, die Karte findet jeden Locker nach Niederlassung, Ort oder Seriennummer, mit Live-Status und Kapazität.' },
    ],
    ctaTitle: 'Sehen Sie unsere Anwendung mit Ihren eigenen Standorten',
    ctaText: 'In einer kurzen Demo zeigen wir Ihnen Anfragen, Status und das Aktivitätsprotokoll, mit Ihren Standorten und Geräten als Beispiel.',
    cta: 'Demo buchen',
  },

  securityPage: {
    label: 'Sicherheit',
    meta: 'Sicherheit bei Spind: nach ISO 27001 zertifiziertes Informationssicherheits-Management, lückenloses Protokoll, Rollen und Rechte, Mandantentrennung und Daten in der EU.',
    title: 'Jede Übergabe gesichert, protokolliert und in der EU',
    intro: 'Unser Informationssicherheits-Management ist nach ISO 27001 zertifiziert, jede Befüllung, Abholung, Rückgabe und jeder Tausch wird protokolliert, und jede Rolle und jedes Unternehmen sieht nur, was ihm gehört.',
    primary: 'Termin buchen',
    secondary: 'Business Case berechnen',
    securityTitle: 'Gebaut für Sicherheitsprüfungen im Unternehmen',
    security: [
      { key: 'iso', title: 'ISO 27001 zertifiziert', text: 'Unser Informationssicherheits-Management ist von TÜV Austria nach ISO 27001 zertifiziert.' },
      { key: 'log', title: 'Lückenloses Protokoll', text: 'Jede Befüllung, Abholung, Rückgabe und jeder Tausch wird mit Person, Gerät, Fach und Zeit protokolliert.' },
      { key: 'roles', title: 'Rollen und Rechte', text: 'IT, Partner und Standortpersonal sehen und tun nur, was ihre Rolle erlaubt.' },
      { key: 'tenant', title: 'Mandantentrennung', text: 'An einem gemeinsamen Standort sieht jedes Unternehmen nur seine eigenen Fächer, Rechte und Geräte.' },
      { key: 'eu', title: 'Daten in der EU', text: 'Hosting und Verarbeitung in der EU, DSGVO-konform.' },
      { key: 'shield', title: 'Unterstützung bei Security-Reviews', text: 'Wir beantworten Ihren Fragebogen und sind beim Termin mit Ihrem Security-Team dabei.' },
    ],
    faqTitle: 'Fragen zur Sicherheit',
    faq: [
      { q: 'Wo werden unsere Daten gespeichert?', a: 'In der EU, DSGVO-konform, und unser Informationssicherheits-Management ist von TÜV Austria nach ISO 27001 zertifiziert.' },
      { q: 'Können sich mehrere Unternehmen einen Locker teilen?', a: 'Ja, mit Mandantentrennung sieht jedes Unternehmen nur seine eigenen Fächer, Rechte und Geräte.' },
      { q: 'Wer sieht und öffnet was?', a: 'Jede Rolle sieht und öffnet nur, was sie darf: Mitarbeitende das für sie bestimmte Fach, Servicepartner die Fächer ihrer eigenen Anfragen und die IT jedes Fach, über eine Anfrage.' },
      { q: 'Was wird bei jeder Übergabe festgehalten?', a: 'Die Person, das Gerät mit Seriennummer, der Locker und das Fach sowie Datum und Uhrzeit.' },
      { q: 'Unterstützen Sie uns beim Security-Review?', a: 'Ja, wir beantworten Ihren Security-Fragebogen und sind beim Termin mit Ihrem Security-Team dabei.' },
    ],
    ctaTitle: 'Bringen Sie Ihren Sicherheitsfragebogen mit',
    ctaText: 'Schicken Sie uns Ihren Fragebogen oder buchen Sie ein kurzes Gespräch mit Ihrem Sicherheitsteam. Wir zeigen Ihnen die Zertifizierung, das Protokoll, die Rollen und wo Ihre Daten liegen.',
    cta: 'Termin buchen',
  },

  lockerPage: {
    label: 'Locker',
    title: 'Bauen Sie Ihren eigenen Spind, Modul für Modul',
    intro: 'Starten Sie mit einem Modul und erweitern Sie nach Bedarf: Otto, Lotte, Bruno und Greta sind 850 mm hoch und ergeben zusammen einen Locker für Smartphones, Laptops und Zubehör.',
    meta: 'Der modulare Spind Locker: mit einem Modul starten und mitwachsen. Otto trägt den Bildschirm, Lotte hat 24 kleine Fächer, Bruno 8 breite Fächer und Greta beides, alle 850 mm hoch.',
    primary: 'Termin buchen',
    secondary: 'Business Case berechnen',
    visualLabel: 'Spind Locker mit dem Bildschirmmodul Otto und dem Fachmodul Lotte',
    hardwareTitle: 'Was jeder Spind an Bord hat',
    photoPlaceholder: 'Foto folgt',
    hardware: [
      { key: 'screen', title: 'Touchscreen', examples: 'Am Modul Otto', text: 'Führt Schritt für Schritt durch jede Abholung, Rückgabe und jeden Tausch und nimmt die PIN entgegen, wenn kein Ausweis dabei ist.', photo: 'Nahaufnahme des Touchscreens an Otto während einer Abholung' },
      { key: 'badge', title: 'Ausweisleser', examples: 'RFID', text: 'Liest den Firmenausweis, den Ihre Mitarbeitenden ohnehin dabeihaben, mehr braucht es meist nicht.', photo: 'Eine Mitarbeiterin hält ihren Firmenausweis an den Leser' },
      { key: 'qr', title: 'QR-Scanner', examples: 'Aus der App oder einer Nachricht', text: 'Scannt den Code, den Mitarbeitende oder neue Kolleginnen und Kollegen mit der Anfrage erhalten.', photo: 'Ein Smartphone mit QR-Code vor dem Scanner' },
    ],
    siteTitle: 'Was Ihr Standort braucht',
    site: [
      { label: 'Platz', title: 'Ein Ort, an dem täglich alle vorbeikommen', text: 'Platz für die Module Ihrer Wahl, alle 850 mm hoch.' },
      { label: 'Anschluss', title: 'Strom und Netzwerk', text: 'Beides prüfen wir mit Ihnen am gewählten Ort vor dem Liefertermin.' },
      { label: 'Aufbau', title: 'Für Sie installiert', text: 'Unser Field-Partner installiert Spind und führt die ersten Übergaben mit Ihnen durch.' },
      { label: 'Service', title: 'Für Sie gewartet', text: 'Unser Field-Partner wartet die Locker und befüllt sie, sofern das nicht Ihre eigene IT übernimmt.' },
    ],
    faqTitle: 'Fragen zum Locker',
    // TODO (Pera): confirm the monitor option (larger items) before launch.
    faq: [
      { q: 'Welche Geräte passen in die Fächer?', a: 'Smartphones, Tablets, Laptops und Zubehör wie Headsets oder Scanner: kleine Fächer öffnen 175 × 90 mm, breite Fächer 500 × 90 mm, genug für einen 16″-Laptop.' },
      { q: 'Passen auch größere Geräte wie Monitore hinein?', a: 'Sagen Sie uns, was Sie ausgeben, und wir prüfen mit Ihnen, welcher Aufbau für größere Geräte wie Monitore passt.' },
      { q: 'Wie viele Fächer hat ein Modul?', a: 'Lotte hat 24 kleine Fächer, Bruno 8 breite und Greta eine Mischung aus beiden, und jeder Spind beginnt mit Otto, dem Modul mit dem Touchscreen.' },
      { q: 'Können wir später Module ergänzen?', a: 'Ja, jeder Spind beginnt mit Otto, und Sie ergänzen Lotte, Bruno oder Greta, sobald Sie mehr Fächer brauchen.' },
      { q: 'Können wir den Locker selbst befüllen und leeren?', a: 'Ja, Ihr eigenes IT-Team kann ihn zu einem günstigeren Preis befüllen und leeren, oder unser Field-Partner übernimmt das für Sie.' },
      { q: 'Was braucht der Locker vor Ort?', a: 'Einen Ort, an dem Mitarbeitende täglich vorbeikommen, mit Strom und Netzwerk, was wir vor der Lieferung mit Ihnen prüfen.' },
    ],
    ctaTitle: 'Planen Sie den Locker für Ihren Standort',
    ctaText: 'Starten Sie mit einem Modul an einem Standort und erweitern Sie Module und Standorte nach Bedarf. Sagen Sie uns, welche Geräte Sie ausgeben, und wir schlagen den ersten Aufbau vor.',
    cta: 'Termin buchen',
  },
  workflowsPage: {
    label: 'Abläufe',
    title: 'Fünf Aktionen tragen jede Übergabe',
    intro: 'Mitarbeitende holen ab, geben zurück und tauschen, IT und Partner befüllen und leeren, und jede Aktion ist eine Anfrage mit Code, Fach und Protokolleintrag.',
    meta: 'So laufen Übergaben mit Spind: Anfragen aus der App, aus Chat-Apps, am Locker oder durch die IT, Zugang per Ausweis, QR oder PIN, fünf Aktionen und ein lückenloses Protokoll für jeden Anwendungsfall.',
    primary: 'Termin buchen',
    secondary: 'Business Case berechnen',
    anatomyTitle: 'Jede Übergabe läuft durch dieselben vier Schritte',
    anatomy: [
      {
        step: 'Anfragen',
        title: 'Beginnt dort, wo die Menschen schon sind',
        items: [
          { icon: 'app', label: 'In der App', who: 'Mitarbeitende' },
          { icon: 'teams', label: 'In einer Chat-App', who: '' },
          { icon: 'access', label: 'Am Locker, per Ausweis', who: 'Mitarbeitende' },
          { icon: 'lissa', label: 'In unserer Anwendung', who: 'IT' },
          { icon: 'hr', label: 'Aus Ihrem HR-System', who: '' },
        ],
        note: '',
      },
      {
        step: 'Ausweisen',
        title: 'Öffnet mit dem, was sie ohnehin dabeihaben',
        items: [
          { icon: 'access', label: 'RFID-Firmenausweis', who: '' },
          { icon: 'qr', label: 'QR-Code aus der Anfrage', who: '' },
          { icon: 'pin', label: 'PIN für eine Anfrage', who: '' },
          { icon: 'validity', label: 'Die IT legt fest, wie lange jeder Code gilt', who: '' },
        ],
        note: '',
      },
      {
        step: 'Öffnen',
        title: 'Das richtige Fach öffnet sich für eine Aktion',
        items: [
          { icon: 'pickup', label: 'Abholen', who: 'Mitarbeitende' },
          { icon: 'return', label: 'Zurückgeben', who: 'Mitarbeitende' },
          { icon: 'swap', label: 'Tauschen', who: 'Mitarbeitende' },
          { icon: 'fill', label: 'Befüllen', who: 'IT oder Partner' },
          { icon: 'empty', label: 'Leeren', who: 'IT oder Partner' },
        ],
        note: '',
      },
      {
        step: 'Protokolliert',
        title: 'Jede Aktion wird festgehalten',
        items: [
          { icon: 'check', label: 'Person', who: '' },
          { icon: 'check', label: 'Gerät und Seriennummer', who: '' },
          { icon: 'check', label: 'Locker und Fach', who: '' },
          { icon: 'check', label: 'Datum und Uhrzeit', who: '' },
        ],
        note: '',
      },
    ],
    actionsTitle: 'Fünf Aktionen decken jeden Anwendungsfall ab',
    actionsHead: 'Anwendungsfall',
    actionHead: 'Aktion',
    whoHead: 'Wer es macht',
    textHead: 'Was passiert',
    casesHead: 'Genutzt in',
    actionRoles: [{ key: 'employee', label: 'Mitarbeitende' }, { key: 'it', label: 'IT' }, { key: 'partner', label: 'Partner' }],
    actions: [
      { key: 'pickup', by: ['employee'], title: 'Abholen', who: 'Mitarbeitende', text: 'Nimmt das Gerät, das im Fach wartet.' },
      { key: 'return', by: ['employee'], title: 'Zurückgeben', who: 'Mitarbeitende', text: 'Legt ein Gerät in ein leeres Fach zurück.' },
      { key: 'swap', by: ['employee'], title: 'Tauschen', who: 'Mitarbeitende', text: 'Nimmt das neue Gerät und lässt das alte da.' },
      { key: 'fill', by: ['it', 'partner'], title: 'Befüllen', who: 'IT oder Partner', text: 'Legt Geräte für offene Anfragen in die Fächer.' },
      { key: 'empty', by: ['it', 'partner'], title: 'Leeren', who: 'IT oder Partner', text: 'Holt zurückgegebene und defekte Geräte ab.' },
    ],
    matrix: {
      'faulty-device-swap': ['swap', 'fill', 'empty'],
      'temporary-device': ['pickup', 'return', 'fill'],
      'lost-device': ['pickup', 'fill'],
      'eou-rollout': ['swap', 'fill', 'empty'],
      onboarding: ['pickup', 'fill'],
      offboarding: ['return', 'empty'],
      'multi-site': ['pickup', 'return', 'swap', 'fill', 'empty'],
    } as Record<string, string[]>,
    used: 'Genutzt',
    notUsed: 'Nicht genutzt',
    faqTitle: 'Fragen zu den Abläufen',
    // TODO (Pera): the chat logos rotate Teams, Slack, Stackfield and WhatsApp (his ask); confirm all four are offered before launch.
    faq: [
      { q: 'Wo können Mitarbeitende eine Anfrage starten?', a: 'In der App, in der Chat-App, die sie ohnehin nutzen, oder mit ihrem Ausweis am Locker, die IT startet Anfragen in unserer Anwendung.' },
      { q: 'Brauchen Mitarbeitende die App?', a: 'Nein, sie können einfach ihren Ausweis am Locker antippen, und Spind öffnet das für sie bestimmte Fach.' },
      { q: 'Wie lange gilt ein Abholcode?', a: 'So lange, wie die IT es für jede Anfrage festlegt, und ein abgelaufener Code erscheint in unserer Anwendung als abgelaufen.' },
      { q: 'Kann jemand anderes ein Gerät abholen oder zurückgeben?', a: 'Ja, die IT kann den Code an eine Führungskraft oder einen Kollegen senden, und das Protokoll zeigt, wer welches Fach geöffnet hat.' },
      { q: 'Können Mitarbeitende den Locker nachts und am Wochenende nutzen?', a: 'Ja, Abholen, Zurückgeben und Tauschen funktionieren rund um die Uhr, Befüllen und Leeren laufen nach festem Plan, damit nichts ausgeht.' },
      { q: 'Was passiert, wenn ein Locker knapp wird?', a: 'Unsere Anwendung zeigt, wie viele Geräte jeder Locker noch hat, damit er befüllt wird, bevor er leer ist.' },
    ],
    ctaTitle: 'Skizzieren Sie Ihre Übergaben mit uns',
    ctaText: 'Sagen Sie uns, welche Geräte an welchen Standorten den Besitzer wechseln, und wir zeigen, welche Aktionen und Anwendungsfälle Ihr erster Locker braucht.',
    cta: 'Termin buchen',
  },

  integrationsPage: {
    meta: 'Wie Spind sich mit Ihren Systemen verbindet, von MDM und ITSM bis Identität und HR, und mit den Partnern arbeitet, die Ihre Geräte bewegen.',
    label: 'Integrationen',
    title: 'Spind arbeitet mit Ihren Systemen und Ihren Partnern',
    intro: 'Ihre Software tauscht Daten mit unserer Anwendung aus, und die Menschen, die Ihre Geräte bewegen, vom Field Service bis zum Kurier, erhalten eigenen Zugang zu den Lockern, mit oder ohne eigene Software.',
    primary: 'Integration besprechen',
    secondary: 'Business Case berechnen',
    kindSystem: 'Ihr System',
    kindService: 'Servicepartner',
    mapTitle: 'So greift alles ineinander',
    mapLanes: [
      {
        key: 'systems',
        label: 'Systeme',
        kind: 'Software',
        title: 'Ihre Systeme',
        text: 'Tauschen Daten mit unserer Anwendung aus, damit niemand eine Anfrage zweimal tippt.',
        chips: ['endpoint', 'servicedesk', 'sso', 'hr', 'teams'],
      },
      {
        key: 'services',
        label: 'Services',
        kind: 'Menschen',
        title: 'Ihre Partner',
        text: 'Befüllen, leeren und holen am Locker ab, jeweils mit einer Rolle, die nur die eigene Arbeit zeigt.',
        chips: ['service', 'partner', 'logistics', 'supplier'],
      },
    ],
    mapData: 'Daten austauschen',
    mapAccess: 'Am Locker arbeiten',
    mapRun: 'Anfragen, Rollen und Protokoll',
    mapHub: 'Unsere Anwendung',
    mapHubText: 'Asset-Daten, Anfragen, Rollen und das vollständige Protokoll',
    mapRight: 'Spind Locker',
    mapRightText: 'Mitarbeitende öffnen Fächer mit Ausweis, QR-Code oder PIN.',
    sites: ['Zentrale', 'Filialen', 'Lager'],
    systemsTitle: 'Systeme, die wir anbinden, in drei Stufen',
    systems: [
      { key: 'lissa', stage: 1, title: 'LISSA Asset', short: 'LISSA Asset', examples: 'Inklusive: Asset-Management', text: 'Jedes Gerät im Fach ist ein Asset mit seiner ganzen Historie.', logo: true, status: 'available' as IntegrationStatus },
      { key: 'access', stage: 1, title: 'Ausweise und Zugang', short: 'Ausweise', examples: 'Ihre RFID-Ausweise, QR-Code oder PIN', text: 'Mitarbeitende öffnen Fächer mit dem Ausweis, den sie ohnehin dabeihaben, oder mit QR-Code oder PIN.', status: 'available' as IntegrationStatus },
      { key: 'endpoint', stage: 1, title: 'MDM und Endpoints', short: 'MDM', examples: 'z. B. Microsoft Intune, Jamf', text: 'Geräte werden vor und nach dem Fach über Ihr MDM registriert und abgesichert.', status: 'available' as IntegrationStatus },
      { key: 'sso', stage: 2, title: 'Identität und SSO', short: 'Identität und SSO', examples: 'z. B. Microsoft Entra ID, Okta', text: 'Zugang mit der Unternehmensidentität, Rechte pro Person.', status: 'pilot' as IntegrationStatus },
      { key: 'hr', stage: 2, title: 'HR-Systeme', short: 'HR-System', examples: 'z. B. SAP SuccessFactors, Workday', text: 'Ein- und Austritte steuern die Locker-Rechte automatisch.', status: 'pilot' as IntegrationStatus },
      { key: 'servicedesk', stage: 2, title: 'ITSM und Service Desk', short: 'Service Desk', examples: 'z. B. ServiceNow', text: 'Informiert ohne Ticket, CMDB-Abgleich statt doppelter Pflege.', status: 'request' as IntegrationStatus },
      { key: 'teams', stage: 3, title: 'Chat-Apps', short: 'Chat-Apps', examples: 'LISSA Agent', text: 'Mitarbeitende fragen im Chat an und erhalten einen Abholcode.', status: 'request' as IntegrationStatus },
      { key: 'ai', stage: 3, title: 'KI-Assistenten', short: 'KI-Assistenten', examples: 'MCP-Server', text: 'Assistenten lösen Aktionen aus, etwa Ersatz für Fach 4.', status: 'pilot' as IntegrationStatus },
    ],
    stages: [
      { label: 'Stufe 1', title: 'Ab dem ersten Tag', text: 'Asset-Daten, Ausweiszugang und Ihr MDM funktionieren, sobald der erste Locker läuft.' },
      { label: 'Stufe 2', title: 'Gesteuert aus Ihren Systemen', text: 'Identität, HR und Ihr Service Desk setzen Rechte und Anfragen automatisch.' },
      { label: 'Stufe 3', title: 'Dort, wo Mitarbeitende arbeiten', text: 'Chat-Apps und KI-Assistenten starten Anfragen per Chat oder Sprache.' },
    ],
    notListed: { label: 'Weitere Systeme', title: 'Ihr System fehlt?', text: 'Sehr wahrscheinlich binden wir es trotzdem über unsere REST API oder Webhooks an, und wir prüfen das im ersten Workshop.', cta: 'Integrationsteam fragen' },
    servicesTitle: 'Partner, die an Ihren Lockern arbeiten',
    photoPlaceholder: 'Foto folgt',
    services: [
      { key: 'service', title: 'Spind Field Service', short: 'Unser Field Service', examples: 'Unser Partnernetz', text: 'Befüllt die Fächer, holt defekte und zurückgegebene Geräte ab und wartet die Locker.', photo: 'Unser Techniker legt neue Laptops in die Spind-Fächer' },
      { key: 'partner', title: 'Ihr Servicepartner', short: 'Ihr Servicepartner', examples: 'z. B. Ihr IT-Field-Service-Dienstleister', text: 'Arbeitet weiter für Sie, jetzt am Locker mit eigener Rolle, und Ihre Verträge bleiben, wie sie sind.', photo: 'Ein Techniker des Servicepartners öffnet ein Fach mit dem Ausweis' },
      { key: 'logistics', title: 'Logistik und Kuriere', short: 'Kuriere', examples: 'z. B. Ihr Paket- oder Kurierdienst', text: 'Liefern Geräte direkt ins Fach und holen Rückgaben ab, ohne Umweg über den Empfang.', photo: 'Ein Kurier bringt einen Wagen mit verpackten Geräten zum Locker' },
      { key: 'supplier', title: 'Lieferanten und Staging', short: 'Lieferanten', examples: 'z. B. Ihr Gerätelieferant oder Leasingpartner', text: 'Legen vorbereitete, einsatzbereite Geräte in die Fächer, ohne Umweg über die Zentrale.', photo: 'Ein Lieferant legt vorbereitete Laptops vom Wagen in ein Fach' },
      { key: 'repair', title: 'Reparatur und Aufbereitung', short: 'Reparatur', examples: 'z. B. Ihr Reparatur- oder Recyclingpartner', text: 'Holen defekte und ausgemusterte Geräte ab, löschen sie und bringen sie zurück in den Pool.', photo: 'Ein Techniker nimmt einen defekten Laptop aus dem Fach und legt ihn in eine Kiste' },
      { key: 'filling', title: 'Ihre IT und Ihr Standortpersonal', short: 'Ihre IT', examples: 'Befüllung', text: 'Befüllen und leeren Sie die Locker selbst zu einem günstigeren Preis, mit denselben Anfragen und demselben Protokoll.', photo: 'Eine IT-Kollegin befüllt den Locker, Tablet in der Hand' },
    ],
    levelsTitle: 'Jeder Partner kann mit Spind arbeiten, mit oder ohne Software',
    levels: [
      { key: 'access', label: 'Stufe 1', title: 'Ein Ausweis oder ein Code', text: 'Die IT legt eine Befüll- oder Abholanfrage an, der Partner öffnet genau diese Fächer mit Ausweis, QR-Code oder PIN, und jeder Schritt wird protokolliert.',  },
      { key: 'lissa', label: 'Stufe 2', title: 'Ein Login für unsere Anwendung', text: 'Der Partner meldet sich an und sieht nur seine eigenen Standorte, Anfragen und Historie, sonst nichts.',  },
      { key: 'api', label: 'Stufe 3', title: 'System zu System', text: 'Hat der Partner ein eigenes Dispositions- oder Ticketsystem, laufen Anfragen und Statusmeldungen über unsere REST API und Webhooks.',  },
    ],
    partnerTitle: 'Wir suchen Partner weltweit',
    partnerTypes: [
      { title: 'Field-Service-Partner', text: 'Befüllt, leert und wartet die Locker vor Ort.' },
      { title: 'Reseller', text: 'Bietet Spind den eigenen Kunden an und betreut sie vor Ort.' },
      { title: 'Service-Partner', text: 'Übernimmt IT-Services für die Geräte unserer Kunden vor Ort.' },
      { title: 'Staging-Partner', text: 'Bereitet Geräte vor, damit sie einsatzbereit ankommen.' },
      { title: 'Lösch-Partner', text: 'Löscht zurückgegebene Geräte mit zertifizierter Datenlöschung.' },
      { title: 'Logistik-Partner', text: 'Bringt Geräte zwischen Lieferanten, Standorten und Lockern.' },
    ],
    partnerBand: 'Eines davon ist Ihr Geschäft? Erzählen Sie uns in einem kurzen Formular davon.',
    partnerCta: 'Als Partner bewerben',
    faqTitle: 'Fragen zur Integration',
    faq: [
      { q: 'Müssen wir eines unserer Systeme ersetzen?', a: 'Nein, Ihr MDM, Service Desk und Identity Provider bleiben, wo sie sind, und Spind verbindet sich mit ihnen.' },
      { q: 'Unser Servicepartner hat keine Software. Kann er trotzdem mit Spind arbeiten?', a: 'Ja, er erhält eine Rolle und öffnet die Fächer jeder Anfrage mit Ausweis, QR-Code oder PIN, ein Smartphone genügt.' },
      { q: 'Müssen wir zu Ihrem Field Service wechseln?', a: 'Nein, behalten Sie Ihren eigenen Partner, nutzen Sie unseren, oder befüllen Sie die Locker mit Ihrer IT zu einem günstigeren Preis.' },
      { q: 'Wer baut die Integration?', a: 'Wir, gemeinsam mit Ihrem IT-Team: die Grundlagen in Woche 2 der Einführung, Identität, HR und ITSM in einer zweiten Stufe.' },
      { q: 'Unser System steht nicht auf der Liste. Können Sie es trotzdem anbinden?', a: 'Sehr wahrscheinlich ja, über die REST API oder Webhooks. Wir prüfen das im ersten Workshop.' },
      { q: 'Kann eine Integration alle unsere Standorte bedienen?', a: 'Ja, die Verbindung läuft über unsere Anwendung, daher nutzt jeder neue Locker und Standort sie vom ersten Tag an.' },
    ],
    ctaTitle: 'Skizzieren Sie Ihre Partnersysteme mit uns',
    ctaText: 'Bringen Sie Ihre Systemliste und die Partner, die Ihre Geräte bewegen, zu einem kurzen Termin mit. Wir zeigen, wo Spind andockt und was der erste Standort braucht.',
    cta: 'Termin buchen',
  },

  service: {
    title: 'Sie fassen den Locker nie an',
    intro: '',
    lifecycleTitle: 'Unterstützt den gesamten Geräte-Lebenszyklus',
    lifecycle: [
      { title: 'Pool', text: 'Neue Geräte auf Lager' },
      { title: 'Spind', text: 'Befüllt von unserem Field-Partner' },
      { title: 'Mitarbeitende', text: 'Abgeholt mit Ausweis, QR oder PIN' },
      { title: 'Rückgabe', text: 'Defektes Gerät zurückgegeben' },
      { title: 'Aufbereitung', text: 'Gelöscht, zurück in den Pool' },
    ],
    lifecycleFooter: 'Jeder Schritt nachverfolgt und revisionssicher',
  },

  clients: {
    title: 'Bereits im Einsatz bei Großunternehmen',
    items: [
      { name: 'Verkehrsbetrieb', count: 19500, suffix: '+ Mitarbeitende' },
      { name: 'Stadtwerke', count: 17000, suffix: '+ Mitarbeitende' },
    ],
  },

  businessCase: {
    title: 'Wie viel Geld Spind spart',
    intro: 'Geben Sie Standorte, Übergaben und die Stundenkosten Ihrer IT ein und sehen Sie Ihre monatliche Ersparnis, mit Ihren Zahlen statt unseren.',
    inputsTitle: 'Ihre Zahlen',
    inputs: {
      lockers: { label: 'Locker', hint: 'Ein Spind pro Standort', min: 1, max: 50, step: 1, value: 1 },
      handovers: { label: 'Übergaben pro Locker und Monat', hint: 'Abholungen, Rückgaben und Tausch', min: 5, max: 300, step: 5, value: 40 },
      minutesToday: { label: 'IT-Minuten pro Übergabe heute', hint: 'Termin, Warten, Wege und Papierkram', min: 5, max: 120, step: 5, value: 30 },
      hourlyCost: { label: 'IT-Kosten pro Stunde (€)', hint: 'Einstiegs-Stundensatz einer IT-Fachkraft', min: 20, max: 150, step: 5, value: 45 },
    },
    minutesSpind: 10,
    resultTitle: 'Pro Monat',
    today: 'IT-Kosten heute',
    withSpind: 'IT-Kosten mit Spind',
    withSpindHint: '10 IT-Minuten pro Übergabe',
    handovers: 'Übergaben pro Monat',
    difference: 'Ersparnis pro Monat',
    positive: 'IT-Stunden zurück für echte IT-Arbeit',
    hoursUnit: 'Std.',
    currency: '€',
    note: 'Schätzung aus Ihren Eingaben, Ihr Angebot passen wir nach einem kurzen Gespräch an Ihre Standorte und Geräte an.',
    cta: 'Mit uns prüfen',
  },

  solutions: {
    breadcrumb: 'Anwendungsfälle',
    primary: 'Termin buchen',
    secondary: 'Business Case berechnen',
    facts: { who: 'Für', devices: 'Geräte', start: 'Startet mit', where: 'Wo' },
    sceneLabel: 'Ein typischer Tag heute',
    who: { employee: 'Mitarbeitende', it: 'IT-Team', company: 'Unternehmen' } as Record<string, string>,
    roles: { employee: 'Mitarbeitende', it: 'IT', spind: 'Spind', partner: 'Partner' } as Record<string, string>,
    flowTitle: 'Unser Framework',
    logHead: 'Aktivitätsprotokoll',
    logFieldsLabel: 'Jedes Mal erfasst',
    logFields: ['Person', 'Gerät und Seriennummer', 'Locker und Fach', 'Datum und Uhrzeit'],
    benefitsTitle: 'Was sich mit Spind ändert',
    benefitsToday: 'Heute',
    benefitsSpind: 'Mit Spind',
    connectsTitle: 'Womit es verbunden ist',
    connectsLink: 'Alle Integrationen',
    faqTitle: 'Fragen zu diesem Anwendungsfall',
    moreTitle: 'Weitere Anwendungsfälle',
    expert: {
      label: 'Mit einem Experten sprechen',
      title: 'Planen Sie diesen Anwendungsfall mit Pera',
      text: 'In einem kurzen Gespräch skizzieren wir Ihre Standorte, Geräte und Partner und zeigen, wie es an Ihren Lockern läuft.',
    },
    visualLabel: 'mit einem Spind Locker',
    items: [
      {
        slug: 'faulty-device-swap',
        title: 'Defektes Gerät tauschen',
        heroTitle: 'Ein kaputter Laptop darf keinen Arbeitstag kosten',
        intro: 'Mitarbeitende fordern den Tausch in der App an oder halten einfach ihren Ausweis an den Locker, nehmen das Ersatzgerät und lassen das defekte im Fach, am selben Tag und ohne auf die IT zu warten.',
        facts: {
          who: 'Alle, deren Gerät ausfällt',
          devices: 'Laptops, Smartphones, Headsets und Scanner',
          start: 'Einer Anfrage in der App oder dem Ausweis',
          where: 'An jedem Standort mit Spind, rund um die Uhr',
        },
        situation: {
          title: 'Ein kaputter Laptop, zwei verlorene Tage',
          scene: 'Montag, 7:40 Uhr, eine Stunde vor dem ersten Kundentermin startet der Laptop einer Vertriebsleitung nicht mehr. Das Ticket wird vor Mittag beantwortet, mit einem Übergabetermin am Mittwoch in der Zentrale, und bis dahin wird am Smartphone gearbeitet.',
          pains: [
            { who: 'employee', title: 'Tagelang ohne funktionierendes Gerät', text: 'Die Arbeit wandert aufs Smartphone oder wartet bis zum Termin.' },
            { who: 'it', title: 'Erfahrene Leute bei Übergaben', text: 'Termine buchen, zum Schreibtisch laufen und Daten pflegen dauert länger als die Reparatur.' },
            { who: 'company', title: 'Defekte Geräte, die nie zurückkommen', text: 'Kaputte Laptops liegen wochenlang in Schubladen, ungelöscht und außerhalb jeder Liste.' },
          ],
        },
        steps: [
          { role: 'employee', title: 'Melden', text: 'Mitarbeitende melden den Defekt in der App oder gehen direkt zum Locker.' },
          { role: 'employee', title: 'Ausweisen', text: 'Sie halten ihren RFID-Ausweis an, scannen den QR-Code oder geben die PIN ein.' },
          { role: 'spind', title: 'Tauschen', text: 'Spind öffnet das richtige Fach: Sie nehmen das Ersatzgerät und lassen das defekte da.' },
          { role: 'partner', title: 'Abholen', text: 'Unser Field-Service-Partner holt das defekte Gerät ab und legt neuen Ersatz ein.' },
        ],
        log: {
          title: 'Jeder Tausch ist dokumentiert',
          text: 'Beide Geräte wechseln in einem Besuch den Besitzer, und unsere Anwendung erfasst jeden Schritt mit Person, Fach und Seriennummer.',
          locker: 'Hauptbüro, Lobby',
          entries: [
            { time: '07:52', event: 'Tausch angefragt', detail: 'Vertrieb · Laptop 14″' },
            { time: '07:58', event: 'Fach 08 geöffnet', detail: 'RFID-Ausweis' },
            { time: '07:59', event: 'Ersatzgerät entnommen', detail: 'Laptop SN …4821 · zugewiesen' },
            { time: '07:59', event: 'Defekter Laptop zurück', detail: 'Laptop SN …1177 · zur Reparatur' },
            { time: '14:20', event: 'Abgeholt und nachgefüllt', detail: 'Field-Service-Partner' },
          ],
        },
        benefits: [
          { today: { title: 'Ein Termin für jeden Tausch', text: 'Die IT bucht für jedes Gerät einen Termin, läuft hin oder ruft an.' }, spind: { title: 'Keine Übergabetermine', text: 'Der Tausch läuft ohne Termin, Weg oder Anruf.' } },
          { today: { title: 'Tagelang ohne funktionierendes Gerät', text: 'Der Ersatz muss erst bestellt, verschickt und eingerichtet werden.' }, spind: { title: 'Am selben Tag wieder arbeitsfähig', text: 'Das Ersatzgerät wartet einsatzbereit im Locker.' } },
          { today: { title: 'Daten von Hand gepflegt', text: 'Jemand muss notieren, welches Gerät bei wem ist, und vergisst es oft.' }, spind: { title: 'Daten, die sich selbst pflegen', text: 'Welches Gerät bei wem ist, steht im Protokoll, sobald das Fach schließt.' } },
          { today: { title: 'Nur zu Bürozeiten', text: 'Ein Gerät, das in der Frühschicht ausfällt, wartet, bis der Schalter öffnet.' }, spind: { title: 'Zu jeder Uhrzeit', text: 'Frühschicht, Spätschicht oder Wochenende, der Locker ist offen.' } },
          { today: { title: 'Defekte Geräte verschwinden', text: 'Kaputte Geräte liegen in Schubladen und kommen nie zur Reparatur.' }, spind: { title: 'Defekte Geräte kommen zurück', text: 'Das alte Gerät wird im selben Besuch abgegeben, bereit für die Reparatur.' } },
          { today: { title: 'Einem Ticket nachlaufen', text: 'Mitarbeitende fragen per Mail und Telefon nach, bis jemand antwortet.' }, spind: { title: 'Kein Ticket, dem man nachläuft', text: 'Eine Anfrage oder ein Ausweis genügt, und das Fach öffnet sich.' } },
        ],
        connects: [
          { key: 'access', text: 'Mitarbeitende öffnen das Fach mit dem Ausweis, den sie ohnehin dabeihaben.' },
          { key: 'endpoint', text: 'Das Ersatzgerät ist registriert und abgesichert, bevor es ins Fach kommt.' },
          { key: 'servicedesk', text: 'Der Tausch landet ohne neues Ticket in Ihrem Service Desk.' },
          { key: 'service', text: 'Holt das defekte Gerät ab und legt neuen Ersatz ein.' },
        ],
        faq: [
          { q: 'Was, wenn kein Ersatzgerät mehr im Locker ist?', a: 'Unsere Anwendung zeigt, wie viele Ersatzgeräte jeder Locker noch hat, damit er nachgefüllt wird, bevor er leer ist.' },
          { q: 'Bekommen Mitarbeitende ihre Apps und Einstellungen zurück?', a: 'Das Ersatzgerät ist über Ihr MDM registriert, daher kommen Apps und Einstellungen bei der Anmeldung.' },
          { q: 'Wer repariert das defekte Gerät?', a: 'Unser Field-Service-Partner holt es ab, oder Ihr eigener Servicepartner, und das Protokoll zeigt bei jedem Schritt, wo es ist.' },
        ],
        cta: {
          title: 'Planen Sie Ihren ersten Tausch-Locker',
          text: 'Sagen Sie uns, welche Geräte an welchen Standorten am häufigsten ausfallen, und wir zeigen, wie viele Ersatzgeräte ein Locker braucht.',
        },
      },
      {
        slug: 'temporary-device',
        title: 'Leihgeräte',
        heroTitle: 'Geräte genau so lange verleihen, wie sie gebraucht werden',
        intro: 'Mitarbeitende leihen einen Laptop oder ein Smartphone für ein Projekt, eine Reise oder die Dauer einer Reparatur, holen es am Locker ab und bringen es zum Ende der Leihfrist zurück.',
        facts: {
          who: 'Projekte, Reisen, Schulungen und Reparaturen',
          devices: 'Laptops, Smartphones, Tablets und Headsets',
          start: 'Einer Leihanfrage mit Enddatum',
          where: 'An jedem Standort mit Spind, rund um die Uhr',
        },
        situation: {
          title: 'Leihgeräte verschwinden in Tabellen',
          scene: 'Ein Projektteam braucht für einen dreiwöchigen Test fünf zusätzliche Laptops, und die IT gibt sie an einem Freitagnachmittag aus, die Namen in einer Tabelle. Zwei Monate später sind drei zurück, einer liegt in einer Schublade, und wo der fünfte ist, weiß niemand.',
          pains: [
            { who: 'employee', title: 'Warten auf ein Ersatzgerät', text: 'Auch ein kurzer Bedarf heißt Ticket, Freigabe und Abholtermin.' },
            { who: 'it', title: 'Rückgaben von Hand einfordern', text: 'Jede Leihe braucht eine Erinnerung, jede verspätete Rückgabe noch eine.' },
            { who: 'company', title: 'Geräte, die niemand findet', text: 'Nicht zurückgegebene Leihgeräte sind verlorenes Geld und ein offenes Sicherheitsrisiko.' },
          ],
        },
        steps: [
          { role: 'employee', title: 'Anfragen', text: 'Mitarbeitende fordern in der App ein Gerät für einen festen Zeitraum an.' },
          { role: 'employee', title: 'Abholen', text: 'Sie halten ihren Ausweis an den Locker, und das Fach mit dem Leihgerät öffnet sich.' },
          { role: 'spind', title: 'Erinnern', text: 'Vor dem Ende der Leihe kommt eine Erinnerung mit dem Rückgabedatum.' },
          { role: 'employee', title: 'Zurückgeben', text: 'Sie legen das Gerät zurück ins Fach, und die Leihe schließt sich von selbst.' },
        ],
        log: {
          title: 'Jede Leihe hat Beginn und Ende',
          text: 'Unsere Anwendung zeigt, wer welches Leihgerät bis wann hat, damit keine Leihe unbemerkt über ihr Enddatum läuft.',
          locker: 'Zentrale, 2. Stock',
          entries: [
            { time: 'Mo 09:12', event: 'Leihe angefragt', detail: 'Projektteam · 5 Laptops · 3 Wochen' },
            { time: 'Mo 09:40', event: 'Fächer 03 bis 07 geöffnet', detail: 'RFID-Ausweise' },
            { time: 'Fr 16:00', event: 'Rückgabe-Erinnerung gesendet', detail: 'Leihe endet Montag' },
            { time: 'Mo 08:31', event: 'Laptops zurückgegeben', detail: '5 von 5 · Leihe geschlossen' },
          ],
        },
        benefits: [
          { today: { title: 'Eine Tabelle voller Leihen', text: 'Wer welches Leihgerät hat, steht in einer Datei, die nie aktuell ist.' }, spind: { title: 'Ein Pool statt einer Tabelle', text: 'Leihgeräte liegen im Locker, ihr Status steht in unserer Anwendung.' } },
          { today: { title: 'Warten auf ein Leihgerät', text: 'Das Projekt startet, das Gerät kommt aber erst Tage später.' }, spind: { title: 'Ein Gerät zum Projektstart', text: 'Am selben Tag abholen, auch vor oder nach der Bürozeit.' } },
          { today: { title: 'Jeder Rückgabe nachlaufen', text: 'Die IT schreibt Erinnerungen von Hand, wenn eine Leihe überzieht.' }, spind: { title: 'Rückgaben ohne Nachlaufen', text: 'Die Erinnerung geht vor dem Ende der Leihe von selbst raus.' } },
          { today: { title: 'Kein klares Enddatum', text: 'Niemand weiß genau, wann das Gerät zurückgehen soll.' }, spind: { title: 'Ein klares Enddatum', text: 'Alle wissen, wann das Gerät zurück sein muss.' } },
          { today: { title: 'Neugeräte für kurze Bedarfe', text: 'Ohne Pool bedeutet ein Projekt von zwei Wochen einen Neukauf.' }, spind: { title: 'Weniger Geräte kaufen', text: 'Ein gemeinsamer Pool deckt kurze Bedarfe, die sonst Neukäufe wären.' } },
          { today: { title: 'Ein Termin für die Rückgabe', text: 'Für die Rückgabe muss erst ein Termin mit der IT gefunden werden.' }, spind: { title: 'Rückgabe im Vorbeigehen', text: 'Auf dem Weg nach draußen ins Fach legen, ganz ohne Termin.' } },
        ],
        connects: [
          { key: 'access', text: 'Ausleihende öffnen das Fach mit ihrem eigenen Ausweis.' },
          { key: 'endpoint', text: 'Leihgeräte werden zwischen zwei Leihen über Ihr MDM zurückgesetzt.' },
          { key: 'teams', text: 'Mitarbeitende fragen ein Leihgerät im Chat an.' },
          { key: 'filling', text: 'Ihre IT hält den Leihpool gefüllt, oder unser Partner.' },
        ],
        faq: [
          { q: 'Was passiert, wenn eine Leihe überzogen wird?', a: 'Die Anfrage erscheint in unserer Anwendung als abgelaufen, und die IT sieht sofort, wer das Gerät noch hat.' },
          { q: 'Wer setzt ein Gerät zwischen zwei Leihen zurück?', a: 'Ihre IT oder unser Field-Service-Partner setzt es über Ihr MDM zurück, bevor es wieder ins Fach kommt.' },
          { q: 'Brauchen Leihgeräte einen eigenen Locker?', a: 'Nein, Leihgeräte teilen sich den Locker mit Ersatz- und Neugeräten, jedes in seinem eigenen Fach.' },
        ],
        cta: {
          title: 'Starten Sie einen Leihpool an einem Standort',
          text: 'Sagen Sie uns, welche Geräte Teams am häufigsten leihen, und wir planen den ersten Pool und die Fächer dafür.',
        },
      },
      {
        slug: 'lost-device',
        title: 'Verlorenes Gerät',
        heroTitle: 'Ein verlorenes Smartphone darf niemanden tagelang ausbremsen',
        intro: 'Geht ein Gerät verloren, sperrt die IT es über das MDM, und die Person holt noch am selben Tag Ersatz aus dem Locker.',
        facts: {
          who: 'Alle, die ein Smartphone oder Laptop verlieren',
          devices: 'Smartphones, Laptops und Tablets',
          start: 'Einer Verlustmeldung in der App oder im Chat',
          where: 'Der Locker, der der Person am nächsten ist',
        },
        situation: {
          title: 'Ein verlorenes Smartphone sind zwei Probleme',
          scene: 'Jemand aus dem Außendienst lässt am Donnerstagabend das Firmenhandy im Taxi liegen. Der Verlust wird am Freitag gemeldet und der Ersatz am Montag bestellt, und drei Tage lang ist das Gerät mit allen Kundenkontakten noch aktiv.',
          pains: [
            { who: 'employee', title: 'Tagelang nicht erreichbar', text: 'Ohne Smartphone gibt es keine Anrufe, keine Authenticator-App und keine Kunden-App.' },
            { who: 'it', title: 'Zwei dringende Aufgaben auf einmal', text: 'Das verlorene Gerät sichern und Ersatz finden landen auf demselben Tisch.' },
            { who: 'company', title: 'Daten auf einem offenen Gerät', text: 'Bis es gesperrt ist, ist das verlorene Gerät eine Tür zu Unternehmensdaten.' },
          ],
        },
        steps: [
          { role: 'employee', title: 'Melden', text: 'Mitarbeitende melden den Verlust in der App, in einer Chat-App oder am Locker.' },
          { role: 'it', title: 'Sperren', text: 'Die IT sperrt das verlorene Gerät mit einem Schritt über das MDM.' },
          { role: 'employee', title: 'Abholen', text: 'Ein Ersatzgerät wartet im Fach und öffnet sich mit dem eigenen Ausweis.' },
          { role: 'spind', title: 'Protokolliert', text: 'Verlust und Ersatz werden mit Person und Gerät protokolliert.' },
        ],
        log: {
          title: 'Verlust und Ersatz in einem Datensatz',
          text: 'Die IT sieht, wann der Verlust gemeldet, wann das Gerät gesperrt und welcher Ersatz ausgegeben wurde, bereit für Ihr Security-Team.',
          locker: 'Filiale 07, Halle 3',
          entries: [
            { time: 'Fr 07:05', event: 'Verlust gemeldet', detail: 'Außendienst · Smartphone SN …3306' },
            { time: 'Fr 07:09', event: 'Verlorenes Gerät gesperrt', detail: 'Über Ihr MDM' },
            { time: 'Fr 07:31', event: 'Fach 14 geöffnet', detail: 'RFID-Ausweis' },
            { time: 'Fr 07:31', event: 'Ersatzgerät entnommen', detail: 'Smartphone SN …7741 · zugewiesen' },
          ],
        },
        benefits: [
          { today: { title: 'Sperren und Ersetzen getrennt', text: 'Das verlorene Gerät wird in einem Tool gesperrt, das neue in einem anderen bestellt.' }, spind: { title: 'Erst sichern, dann ersetzen', text: 'Sperren und Ersatz ausgeben sind ein Ablauf.' } },
          { today: { title: 'Tagelang ohne Smartphone', text: 'Der Ersatz kommt per Kurier, oft erst zwei Tage später.' }, spind: { title: 'In Stunden wieder erreichbar', text: 'Der Ersatz wartet am eigenen Standort.' } },
          { today: { title: 'Lücken im Nachweis', text: 'Wer wann was verloren hat, ist beim nächsten Audit schwer zu belegen.' }, spind: { title: 'Ein Nachweis für jedes Audit', text: 'Jeder Verlust ist mit Person, Gerät und Zeit dokumentiert.' } },
          { today: { title: 'Drei Anrufe für eine Meldung', text: 'Servicedesk, Führungskraft und IT wollen es jeweils einzeln wissen.' }, spind: { title: 'Eine Meldung statt drei Anrufen', text: 'Einmal melden, den Rest übernimmt die IT.' } },
          { today: { title: 'Ein Kurier für jedes Smartphone', text: 'Jeder Ersatz wird verpackt, verschickt und bis zum Standort verfolgt.' }, spind: { title: 'Kein Kurier für ein Smartphone', text: 'Der Ersatz ist schon vor Ort, nicht in einem Paket.' } },
          { today: { title: 'Nachts geht nichts', text: 'Ein Smartphone, das in der Nachtschicht verloren geht, wartet bis zum Morgen.' }, spind: { title: 'Auch in der Nachtschicht', text: 'Der Locker gibt Ersatz zu jeder Uhrzeit aus.' } },
        ],
        connects: [
          { key: 'endpoint', text: 'Sperrt das verlorene Gerät und registriert den Ersatz.' },
          { key: 'teams', text: 'Mitarbeitende melden den Verlust im Chat.' },
          { key: 'access', text: 'Der Ersatz öffnet sich mit dem eigenen Ausweis.' },
          { key: 'servicedesk', text: 'Der Verlust wird zur Nachverfolgung in Ihrem Service Desk erfasst.' },
        ],
        faq: [
          { q: 'Was, wenn auch der Ausweis verloren ist?', a: 'Die IT erstellt für diese eine Anfrage eine PIN, und das Fach öffnet sich ohne Ausweis.' },
          { q: 'Kann der Ersatz an einem anderen Standort warten?', a: 'Ja, die IT wählt beim Anlegen der Anfrage den Locker, der der Person am nächsten ist.' },
          { q: 'Was, wenn das verlorene Gerät wieder auftaucht?', a: 'Es kommt wie jede Rückgabe ins Fach, und die IT entscheidet, ob es entsperrt oder aufbereitet wird.' },
        ],
        cta: {
          title: 'Ersatz dort, wo Menschen arbeiten',
          text: 'Sagen Sie uns, wie oft und wo Geräte verloren gehen, und wir schlagen vor, wie viele Ersatzgeräte jeder Standort braucht.',
        },
      },
      {
        slug: 'eou-rollout',
        title: 'EOU-Rollout',
        heroTitle: 'Neue Geräte ausrollen, ganz ohne Termine',
        intro: 'Mitarbeitende geben ihr Altgerät zurück und holen das neue im selben Besuch ab, wann es ihnen passt, und die IT befüllt die Locker nur einmal.',
        facts: {
          who: 'Austauschzyklen und System-Upgrades',
          devices: 'Laptops und Smartphones, Hunderte auf einmal',
          start: 'Einer Zuweisung in unserer Anwendung',
          where: 'An jedem Standort im Rollout',
        },
        situation: {
          title: 'Ein Rollout von 800 Laptops sind 1.600 Übergaben',
          scene: 'Jeder Laptop in einem Rollout wechselt zweimal die Hand: Der neue geht raus, und der alte muss zurück. Die IT bucht wochenlang Termine, Menschen verpassen sie und buchen neu, und Monate später stehen in der Asset-Liste noch alte Laptops, die niemand findet.',
          pains: [
            { who: 'employee', title: 'Ein Termin für einen Laptop', text: 'Übergabetermine fallen in Meetings, Urlaube und Dienstreisen.' },
            { who: 'it', title: 'Wochen voller Übergabetermine', text: 'Fachleute verteilen im Rollout Kartons, statt Probleme zu lösen.' },
            { who: 'company', title: 'Altgeräte, die nie zurückkommen', text: 'Jedes fehlende Altgerät sind ungelöschte Daten und verlorener Restwert.' },
          ],
        },
        steps: [
          { role: 'it', title: 'Planen', text: 'Die IT weist die neuen Geräte in unserer Anwendung zu.' },
          { role: 'partner', title: 'Befüllen', text: 'Unser Field-Partner befüllt die Fächer mit vorbereiteten, einsatzbereiten Geräten.' },
          { role: 'employee', title: 'Tauschen', text: 'Mitarbeitende geben das Altgerät ab und öffnen das Fach mit dem neuen.' },
          { role: 'partner', title: 'Aufbereiten', text: 'Altgeräte werden abgeholt, gelöscht und auf dem Weg zurück in den Pool protokolliert.' },
        ],
        log: {
          title: 'Fortschritt auf einen Blick',
          text: 'Unsere Anwendung zeigt, welche Tausche offen, erledigt oder abgelaufen sind, pro Standort und Person, damit die IT nur dort nachfasst, wo es nötig ist.',
          locker: 'Zentrale, Lobby',
          entries: [
            { time: 'Mo 08:00', event: 'Rollout-Welle 3 zugewiesen', detail: '120 Mitarbeitende · 3 Standorte' },
            { time: 'Mo 18:30', event: 'Fächer befüllt', detail: 'Field-Partner · 40 Laptops' },
            { time: 'Di 07:46', event: 'Alter Laptop zurück', detail: 'SN …0932 · Nutzungsende' },
            { time: 'Di 07:46', event: 'Neuer Laptop entnommen', detail: 'SN …5518 · zugewiesen' },
            { time: 'Fr 17:00', event: 'Stand Welle 3', detail: '96 erledigt · 18 offen · 6 abgelaufen' },
          ],
        },
        benefits: [
          { today: { title: 'Ein Termin pro Person', text: 'Die IT plant Hunderte Termine und verschiebt die verpassten.' }, spind: { title: 'Keine Terminplanung', text: 'Mitarbeitende tauschen in einem Zeitfenster, nicht zu einem gebuchten Termin.' } },
          { today: { title: 'Tausch zur festen Uhrzeit', text: 'Mitarbeitende unterbrechen die Arbeit für einen Termin, den jemand anderes gewählt hat.' }, spind: { title: 'Tauschen, wann es passt', text: 'Vor der Arbeit, nach dem Mittag oder auf dem Heimweg.' } },
          { today: { title: 'Altgeräte bleiben draußen', text: 'Ausgemusterte Laptops liegen noch lange nach dem Tausch in Schreibtischen.' }, spind: { title: 'Altgeräte kommen zurück', text: 'Rückgabe und Abholung passieren im selben Besuch am Locker.' } },
          { today: { title: 'Einrichten am ersten Morgen', text: 'Das neue Gerät braucht noch Registrierung und Updates, bevor es läuft.' }, spind: { title: 'Ein einsatzbereites Gerät', text: 'Vorbereitet und registriert, bevor es ins Fach kommt.' } },
          { today: { title: 'Der Fortschritt in einer Tabelle', text: 'Wer schon getauscht hat, wird pro Standort von Hand gesammelt.' }, spind: { title: 'Der Rollout live im Blick', text: 'Offene, erledigte und abgelaufene Tausche pro Standort an einem Ort.' } },
          { today: { title: 'Zwei Wege für einen Tausch', text: 'Altgerät abgeben und Neugerät abholen sind zwei getrennte Termine.' }, spind: { title: 'Ein Weg, zwei Erledigungen', text: 'Altgerät abgeben und neues Gerät mitnehmen im selben Besuch.' } },
        ],
        connects: [
          { key: 'endpoint', text: 'Neue Geräte sind registriert, bevor sie ins Fach kommen.' },
          { key: 'lissa', text: 'Alte und neue Geräte wechseln im Asset-Datensatz den Besitzer.' },
          { key: 'service', text: 'Befüllt die vorbereiteten Geräte und holt die alten ab.' },
          { key: 'supplier', text: 'Kann vorbereitete Geräte direkt aus dem Staging einlegen.' },
        ],
        faq: [
          { q: 'Wie viele Menschen bedient ein Locker im Rollout?', a: 'Die Fächer werden in Wellen nachgefüllt, daher bedient ein Locker viel mehr Mitarbeitende, als er Fächer hat.' },
          { q: 'Was, wenn jemand nie zum Locker kommt?', a: 'Der Tausch erscheint in unserer Anwendung als offen oder abgelaufen, und die IT fasst nur bei diesen Personen nach.' },
          { q: 'Wer löscht die Altgeräte?', a: 'Unser Field-Partner holt sie zum Löschen und Aufbereiten ab, oder Ihr eigener Servicepartner, und jedes Gerät bleibt im Protokoll.' },
        ],
        cta: {
          title: 'Planen Sie Ihre nächste Rollout-Welle',
          text: 'Nennen Sie uns Umfang und Standorte, und wir zeigen, wie viele Locker und Nachfüllrunden es braucht.',
        },
      },
      {
        slug: 'onboarding',
        title: 'Onboarding',
        heroTitle: 'Neue Mitarbeitende haben ab der ersten Minute einen Laptop',
        intro: 'Die IT bereitet das Starterpaket vor, und neue Mitarbeitende holen es am Locker an ihrem eigenen Standort ab, auch wenn die IT nicht da ist.',
        facts: {
          who: 'Neue Mitarbeitende und interne Wechsel',
          devices: 'Starterpaket: Laptop, Smartphone und Headset',
          start: 'Einer neuen Person in unserer Anwendung',
          where: 'Am eigenen Standort der neuen Person',
        },
        situation: {
          title: 'Der erste Tag beginnt oft mit Warten',
          scene: 'Eine neue Person startet am Montag um 8:00 Uhr in einer Filiale. Der Laptop wurde am Donnerstag in der Zentrale vorbereitet und steckt noch im Kurierwagen, also vergeht der erste Vormittag an einem geliehenen Platz mit Gastzugang.',
          pains: [
            { who: 'employee', title: 'Ein zäher erster Eindruck', text: 'Der erste Tag geht ans Warten statt ans Ankommen.' },
            { who: 'it', title: 'Starttermine per E-Mail', text: 'Jede neue Person heißt, Führungskräfte, Kuriere und Standorte von Hand abzustimmen.' },
            { who: 'company', title: 'Bezahlte Tage ohne Arbeit', text: 'Eine neue Person ohne Gerät kostet Gehalt und kann nicht loslegen.' },
          ],
        },
        steps: [
          { role: 'it', title: 'Vorbereiten', text: 'Die IT weist die Startgeräte in unserer Anwendung zu.' },
          { role: 'partner', title: 'Befüllen', text: 'Unser Field-Partner legt das Paket am richtigen Standort ins Fach.' },
          { role: 'spind', title: 'Willkommen', text: 'Die neue Person erhält vor dem ersten Tag QR-Code und PIN.' },
          { role: 'employee', title: 'Starten', text: 'Sie holt das Paket am Locker ab, und die Zuweisung wird protokolliert.' },
        ],
        log: {
          title: 'Bereit vor dem ersten Tag',
          text: 'Die IT sieht, ob jedes Paket vor dem Starttermin im Fach liegt und wann die neue Person es abgeholt hat.',
          locker: 'Filiale 02, Empfang',
          entries: [
            { time: 'Mi 10:15', event: 'Starterpaket zugewiesen', detail: 'Neue Person, Finanzen · Start Montag' },
            { time: 'Do 16:40', event: 'Paket in Fach 21 gelegt', detail: 'Field-Partner' },
            { time: 'Fr 09:00', event: 'Willkommenscode gesendet', detail: 'QR-Code und PIN' },
            { time: 'Mo 07:52', event: 'Paket abgeholt', detail: 'Laptop, Smartphone, Headset · zugewiesen' },
          ],
        },
        benefits: [
          { today: { title: 'Pakete pro Standort gepackt', text: 'Jede Filiale packt und übergibt ihre Pakete selbst, jede ein wenig anders.' }, spind: { title: 'Einmal zentral vorbereiten', text: 'Pakete werden an einem Ort zugewiesen und erreichen jeden Standort gleich.' } },
          { today: { title: 'Der erste Tag ohne Laptop', text: 'Neue Mitarbeitende verbringen die ersten Stunden mit Warten auf ihre Ausstattung.' }, spind: { title: 'Arbeiten ab der ersten Minute', text: 'Das Paket wartet am eigenen Standort.' } },
          { today: { title: 'Jemand um 8:00 Uhr vor Ort', text: 'Die Übergabe am ersten Tag braucht die IT in der Filiale, bevor die Arbeit beginnt.' }, spind: { title: 'Keine Übergabe am ersten Tag', text: 'Niemand muss um 8:00 Uhr in der Filiale sein.' } },
          { today: { title: 'Ein Ticket am ersten Tag', text: 'Die erste Aufgabe ist die Frage, wo der Laptop ist.' }, spind: { title: 'Willkommen statt Warten', text: 'Der Code kommt vor dem ersten Tag, ganz ohne Ticket.' } },
          { today: { title: 'Unklare Zuordnung', text: 'Eilig übergebene Geräte werden später zugeordnet oder gar nicht.' }, spind: { title: 'Klare Zuständigkeit', text: 'Jedes Gerät ist ab der ersten Abholung der neuen Person zugeordnet.' } },
          { today: { title: 'Filialen kommen zuletzt', text: 'Standorte ohne IT warten länger als die Zentrale.' }, spind: { title: 'Gleich an jedem Standort', text: 'Filialen ohne IT onboarden genauso wie die Zentrale.' } },
        ],
        connects: [
          { key: 'hr', text: 'Eine neue Person im HR-System bereitet die Paketanfrage vor.' },
          { key: 'sso', text: 'Die neue Person meldet sich mit der Unternehmensidentität an.' },
          { key: 'endpoint', text: 'Das Paket ist vor der Abholung registriert und bereit.' },
          { key: 'service', text: 'Legt das Paket am richtigen Standort ins richtige Fach.' },
        ],
        faq: [
          { q: 'Kann die neue Person das Paket vor dem Starttermin abholen?', a: 'Die IT legt fest, wie lange der Willkommenscode gilt, daher kann die Abholung einen Tag früher oder am ersten Tag starten.' },
          { q: 'Was, wenn sich der Starttermin verschiebt?', a: 'Die IT ändert die Anfrage in unserer Anwendung, und das Paket bleibt bis dahin verschlossen im Fach.' },
          { q: 'Braucht die neue Person die App?', a: 'Nein, QR-Code oder PIN kommen vor dem ersten Tag, und mehr braucht es am Locker nicht.' },
        ],
        cta: {
          title: 'Ein guter erster Tag an jedem Standort',
          text: 'Sagen Sie uns, wie viele Menschen pro Monat wo starten, und wir planen die Fächer für ihre Pakete.',
        },
      },
      {
        slug: 'offboarding',
        title: 'Offboarding-Rückgabe',
        heroTitle: 'Jedes Gerät zurück, wenn Menschen gehen',
        intro: 'Ausscheidende geben Laptops, Smartphones und Zubehör am letzten Tag in ein Fach zurück, auch nach Feierabend, und jede Rückgabe wird unter ihrem Namen protokolliert.',
        facts: {
          who: 'Ausscheidende, Externe und interne Wechsel',
          devices: 'Laptops, Smartphones, Tablets und Zubehör',
          start: 'Einer Rückgabeanfrage der IT',
          where: 'An jedem Standort mit Spind, auch nach Feierabend',
        },
        situation: {
          title: 'Ausscheidende lassen sich Zeit, manchmal auch mit dem Laptop',
          scene: 'Der letzte Arbeitstag ist ein Freitag, und der IT-Schalter schließt um vier, also bleibt der Laptop am Empfang und das Smartphone geht in der Tasche mit nach Hause. Drei Wochen später schreibt die IT noch E-Mails wegen eines Ladegeräts und eines Headsets.',
          pains: [
            { who: 'employee', title: 'Ein holpriger Abschied', text: 'Der letzte Tag wird zur Suche nach jemandem, der die Geräte annimmt.' },
            { who: 'it', title: 'Wochenlanges Nachfassen', text: 'Jede fehlende Rückgabe heißt Erinnerungen, Anrufe und eine Notiz an die Führungskraft.' },
            { who: 'company', title: 'Daten, die das Haus verlassen', text: 'Ein nicht zurückgegebenes Gerät sind Unternehmensdaten außerhalb Ihrer Kontrolle.' },
          ],
        },
        steps: [
          { role: 'it', title: 'Ankündigen', text: 'Die IT legt die Rückgabe in unserer Anwendung an.' },
          { role: 'employee', title: 'Ausweisen', text: 'Die ausscheidende Person nutzt ihren Ausweis oder den QR-Code für ein leeres Fach.' },
          { role: 'employee', title: 'Zurückgeben', text: 'Sie legt die Geräte ins Fach und schließt es.' },
          { role: 'partner', title: 'Abholen', text: 'Unser Field-Partner holt die Geräte ab, und jeder Schritt wird protokolliert.' },
        ],
        log: {
          title: 'Ein Nachweis für jede Rückgabe',
          text: 'Jede Rückgabe wird pro Gerät, Person und Locker protokolliert, damit die Akte mit einem Nachweis schließt statt mit einer Vermutung.',
          locker: 'Zentrale, Lobby',
          entries: [
            { time: 'Mo 11:20', event: 'Rückgabe angefragt', detail: 'Ausscheidend, Marketing · letzter Tag Freitag' },
            { time: 'Fr 18:47', event: 'Fach 05 geöffnet', detail: 'QR-Code' },
            { time: 'Fr 18:48', event: 'Laptop und Smartphone zurück', detail: 'SN …2290 · SN …6013' },
            { time: 'Mo 09:30', event: 'Zum Löschen abgeholt', detail: 'Field-Partner' },
          ],
        },
        benefits: [
          { today: { title: 'Jeder Person nachlaufen', text: 'Die IT erinnert so lange, bis die Geräte endlich zurückkommen.' }, spind: { title: 'Kein Nachlaufen mehr', text: 'Rückgabeanfrage und Status liegen an einem Ort.' } },
          { today: { title: 'Rückgabe zu Schalterzeiten', text: 'Wer geht, muss die Rückgabe um die Zeiten des IT-Schalters herum planen.' }, spind: { title: 'Letzter Tag, jede Uhrzeit', text: 'Die Rückgabe richtet sich nach der Person, nicht nach dem IT-Schalter.' } },
          { today: { title: 'Kein Nachweis der Rückgabe', text: 'Ob die Ausstattung zurückkam, ist Monate später schwer zu belegen.' }, spind: { title: 'Ein Protokoll pro Person', text: 'Jedes Gerät wird mit Person und Zeit ein- und ausgebucht.' } },
          { today: { title: 'Eine Übergabe organisieren', text: 'Jemand aus der IT muss da sein, um die Geräte anzunehmen.' }, spind: { title: 'Keine Übergabe nötig', text: 'Alles kommt in ein Fach, und der Abschied kann weitergehen.' } },
          { today: { title: 'Geräte verstauben im Schrank', text: 'Zurückgegebene Geräte stapeln sich, bevor jemand sie für die Wiederverwendung löscht.' }, spind: { title: 'Zurück in den Pool', text: 'Zurückgegebene Geräte werden gelöscht und für die nächste Person aufbereitet.' } },
          { today: { title: 'Nachfragen nach dem Austritt', text: 'Ehemalige werden Wochen nach dem letzten Tag noch nach Geräten gefragt.' }, spind: { title: 'Ein sauberer Abschluss', text: 'Die Rückgabe ist dokumentiert, also fragt später niemand mehr nach.' } },
        ],
        connects: [
          { key: 'hr', text: 'Ein Austrittsdatum im HR-System bereitet die Rückgabe vor.' },
          { key: 'access', text: 'Ausscheidende öffnen ein leeres Fach mit Ausweis oder QR-Code.' },
          { key: 'lissa', text: 'Zurückgegebene Geräte werden wieder in den Asset-Datensatz gebucht.' },
          { key: 'repair', text: 'Löscht und bereitet die Rückgaben für die nächste Person auf.' },
        ],
        faq: [
          { q: 'Was, wenn die Person keinen Ausweis mehr hat?', a: 'Die IT sendet einen QR-Code oder eine PIN für die Rückgabe, gültig so lange, wie die IT festlegt.' },
          { q: 'Kann jemand anderes die Geräte zurückgeben?', a: 'Ja, die IT kann den Rückgabecode an eine Führungskraft oder ein Teammitglied senden, und das Protokoll zeigt, wer was zurückgegeben hat.' },
          { q: 'Was passiert mit den Daten auf zurückgegebenen Geräten?', a: 'Die Geräte werden zum Löschen und Aufbereiten abgeholt, und das Protokoll zeigt jeden Schritt, bis sie wieder im Pool sind.' },
        ],
        cta: {
          title: 'Jeden Austritt mit einem Nachweis abschließen',
          text: 'Sagen Sie uns, wie viele Menschen pro Monat wo gehen, und wir zeigen, wie Rückgaben an jedem Standort laufen.',
        },
      },
      {
        slug: 'multi-site',
        title: 'IT an vielen Standorten',
        heroTitle: 'Derselbe IT-Service an jedem Standort',
        intro: 'Ein Spind in jeder Filiale gibt allen Mitarbeitenden dieselbe Abholung, Rückgabe und denselben Tausch, und unser Partnernetz betreut jeden Locker.',
        facts: {
          who: 'Filialen, Werke, Lager und Campus',
          devices: 'Jedes Gerät, das Ihre Standorte ausgeben',
          start: 'Einem Spind an jedem Standort, der einen braucht',
          where: 'Alle Standorte in einer Ansicht',
        },
        situation: {
          title: 'Die IT sitzt in der Zentrale, Geräte gehen überall kaputt',
          scene: 'Ein Unternehmen hat ein IT-Team in der Zentrale und vierzehn Standorte ohne eines. Ein kaputter Scanner im Lager heißt Ticket, Kurier und zwei Tage Warten, und jeder Standort hat seinen eigenen Weg, damit umzugehen.',
          pains: [
            { who: 'employee', title: 'Service zweiter Klasse', text: 'In der Filiale wartet man Tage auf das, was die Zentrale in Minuten bekommt.' },
            { who: 'it', title: 'Stunden auf der Straße', text: 'Geräte zwischen Standorten zu fahren kostet Zeit und Budget.' },
            { who: 'company', title: 'Vierzehn Wege für eine Sache', text: 'Ohne gemeinsamen Prozess gibt es keinen Überblick und nichts zu vergleichen.' },
          ],
        },
        steps: [
          { role: 'spind', title: 'Aufstellen', text: 'An jedem Standort, der einen braucht, wird ein Spind installiert.' },
          { role: 'it', title: 'Verbinden', text: 'Jeder Locker erscheint auf der Karte in unserer Anwendung.' },
          { role: 'partner', title: 'Betreuen', text: 'Unser Field-Partner befüllt, leert und wartet die Locker.' },
          { role: 'it', title: 'Überblicken', text: 'Die IT sieht Live-Status und Kapazität aller Standorte an einem Ort.' },
        ],
        log: {
          title: 'Jeder Standort in einer Ansicht',
          text: 'Live-Status, Kapazität und Anfragen aller Locker stehen nebeneinander, damit die IT weiß, welcher Standort Nachschub braucht, bevor jemand anruft.',
          locker: 'Alle Standorte',
          entries: [
            { time: '06:10', event: 'Lager Ost · Tausch erledigt', detail: 'Scanner · Fach 12' },
            { time: '07:25', event: 'Filiale 02 · Paket abgeholt', detail: 'Neue Person, Vertrieb' },
            { time: '09:40', event: 'Depot Nord · noch 2 Ersatzgeräte', detail: 'Nachfüllen angefragt' },
            { time: '15:05', event: 'Depot Nord · Fächer befüllt', detail: 'Field-Partner' },
          ],
        },
        benefits: [
          { today: { title: 'Ein Prozess pro Standort', text: 'Jede Filiale handhabt Geräte auf ihre eigene Art.' }, spind: { title: 'Ein Prozess überall', text: 'Jeder Standort folgt denselben Schritten in derselben Anwendung.' } },
          { today: { title: 'Langsamerer Service in Filialen', text: 'Die Zentrale bekommt Ersatz zuerst, die Filialen warten.' }, spind: { title: 'Der Service der Zentrale', text: 'Auch in der Filiale gibt es Ersatz genauso schnell.' } },
          { today: { title: 'Geräte durch die Gegend fahren', text: 'Die IT verbringt Stunden auf der Straße zwischen den Standorten.' }, spind: { title: 'Weniger Fahrten', text: 'Die IT fährt keine Geräte mehr zwischen Standorten hin und her.' } },
          { today: { title: 'Zu, wenn die Schicht läuft', text: 'Werke und Lager arbeiten rund um die Uhr, der IT-Schalter nicht.' }, spind: { title: 'Offen in jeder Schicht', text: 'Werke und Lager laufen rund um die Uhr, der Locker auch.' } },
          { today: { title: 'Lokale Partner steuern', text: 'Jeder Standort hat eigene Ansprechpartner, Verträge und Anrufe.' }, spind: { title: 'Ein Partnernetz', text: 'Wir steuern die Partner, die Ihre Locker vor Ort betreuen.' } },
          { today: { title: 'Warten auf den IT-Besuch', text: 'Die Lösung kommt, wenn die IT das nächste Mal vor Ort ist.' }, spind: { title: 'Kein Warten auf die IT', text: 'Das Gerät ist schon vor Ort.' } },
        ],
        connects: [
          { key: 'lissa', text: 'Jeder Locker, jedes Fach und Gerät aller Standorte in einem Datensatz.' },
          { key: 'sso', text: 'Eine Unternehmensidentität öffnet Locker an jedem Standort.' },
          { key: 'service', text: 'Befüllt und wartet die Locker an jedem Standort.' },
          { key: 'partner', text: 'Ihr lokaler Servicepartner kann einen Standort mit eigenem Zugang übernehmen.' },
        ],
        faq: [
          { q: 'Braucht jeder Standort eigenes IT-Personal?', a: 'Nein, Mitarbeitende nutzen den Locker selbst, und unser Field-Partner befüllt und wartet ihn.' },
          { q: 'Können wir mit einem Standort starten?', a: 'Ja, starten Sie mit einem Standort und stellen Sie überall dort einen Locker auf, wo er sich lohnt, jeder neue erscheint in derselben Ansicht.' },
          { q: 'Wer betreut Locker an entfernten Standorten?', a: 'Unser Partnernetz deckt Ihre Standorte ab, oder Ihr eigener lokaler Servicepartner übernimmt mit eigenem Zugang.' },
        ],
        cta: {
          title: 'Skizzieren Sie Ihre Standorte mit uns',
          text: 'Bringen Sie Ihre Standortliste mit, und wir zeigen, wo sich ein Spind zuerst lohnt.',
        },
      },
    ],
  },

  customers: {
    title: 'Kundengeschichten',
    heroTitle: 'Wie IT-Teams in Großunternehmen Übergaben mit Spind abwickeln',
    intro: 'Vier typische Setups, von einer Büro-Lobby bis zum gemeinsamen Campus, beschrieben nach Branche und Größe.',
    exampleBadge: 'Beispiel',
    exampleNote: 'Anonymisierte Beispielfälle: Sie zeigen typische Setups. Zahlen und Zitate folgen nur mit schriftlicher Freigabe der Kunden.',
    all: 'Alle',
    filterLabel: 'Nach Branche filtern',
    countOne: 'Geschichte',
    countMany: 'Geschichten',
    featured: 'Ausgewählte Geschichte',
    read: 'Geschichte lesen',
    readFull: 'Mehr lesen',
    quotesTitle: 'Was IT-Teams sagen',
    quotesCta: 'Alle Kundengeschichten',
    facts: { industry: 'Branche', employees: 'Mitarbeitende', size: 'Betrieb', sites: 'Standorte', solutions: 'Anwendungsfälle' },
    sections: {
      about: 'Das Unternehmen',
      challenge: 'Die Ausgangslage',
      needs: 'Was sie brauchten',
      solution: 'Das Setup',
      moment: 'Schritt für Schritt',
      rollout: 'Die Einführung',
      results: 'Ergebnisse',
      next: 'Wie es weitergeht',
    },
    toc: 'Auf dieser Seite',
    readTime: 'Min. Lesezeit',
    takeaways: 'Kurz gesagt',
    setupLabel: 'Setup auf einen Blick',
    before: 'Vorher',
    after: 'Mit Spind',
    more: 'Weitere Geschichten',
    ctaTitle: 'Schreiben Sie die nächste Geschichte mit uns',
    ctaText: 'Starten Sie mit einem Spind an einem Standort und sehen Sie die Ergebnisse in wenigen Wochen.',
    ctaButton: 'Pilot planen',
    back: 'Alle Kundengeschichten',
  },

  proof: {
    stories: [
      {
        slug: 'logistics-network',
        industry: 'Logistik',
        industryKey: 'logistics',
        company: 'Logistikunternehmen',
        navLabel: 'Logistikunternehmen, 12 Standorte',
        type: 'Logistikunternehmen',
        employees: '2.400',
        size: 'Schichtbetrieb, keine IT vor Ort',
        sites: '12 Standorte',
        solutions: ['faulty-device-swap', 'multi-site'],
        headline: 'Defekter Scanner um 22 Uhr: Der Fahrer tauscht ihn selbst',
        summary: 'Ein Logistikunternehmen mit zwölf Standorten ohne IT vor Ort hält Scanner und Handhelds im Schichtbetrieb einsatzbereit.',
        metrics: [
          { value: '12', label: 'Standorte ohne IT vor Ort' },
          { value: '24/7', label: 'Tausch, auch am Wochenende' },
          { value: '1', label: 'Übersicht über jeden Tausch' },
        ],
        lede: 'Zwölf Depots, Schichten rund um die Uhr und keine einzige IT-Person vor Ort: Für dieses Logistikunternehmen bedeutete ein kaputter Handscanner früher einen Fahrer ohne Gerät und eine Tour, die zu spät startete. Heute wartet in jedem Depot ein Ersatz im Fach, und der Tausch dauert so lange wie ein Ausweis-Tap.',
        takeaways: [
          'In allen zwölf Depots wartet rund um die Uhr ein Ersatzscanner im Fach.',
          'Fahrer tauschen ein defektes Gerät in Minuten selbst, ohne Hotline und ohne Kurier.',
          'Die IT sieht jeden Tausch pro Depot in einer Übersicht, ein Field-Partner hält die Fächer gefüllt.',
        ],
        about: {
          title: 'Pakete, Paletten und Schichten rund um die Uhr',
          text: [
            'Das Unternehmen transportiert Pakete und Paletten für Handel und Industrie aus zwölf Depots in der ganzen Region. Rund 2.400 Menschen arbeiten dort, die meisten als Fahrer, im Lager und in der Disposition, in Schichten, die vor Sonnenaufgang beginnen und lange nach Büroschluss enden.',
            'Jeder Fahrer und jede Lagerkraft braucht einen Handscanner. Er erfasst jede Abholung, jede Zustellung und jede Unterschrift, eine Tour ohne funktionierenden Scanner kann also nicht starten.',
            'Das IT-Team arbeitet in der Zentrale, und keines der Depots hat eigenes IT-Personal.',
          ],
        },
        challenge: {
          title: 'Zwei Tage ohne Scanner',
          text: [
            'Fiel in einem Depot ein Scanner aus, rief der Fahrer die Hotline an, die IT eröffnete ein Ticket und ein Ersatzgerät ging per Kurier aus der Zentrale raus. Je nach Depot und Tageszeit dauerte das ein bis zwei Tage.',
            'In der Zwischenzeit verliehen die Disponenten Scanner aus anderen Schichten, notierten Seriennummern auf Papier und versuchten, den Überblick zu behalten, wer welches Gerät hatte. Defekte Geräte stapelten sich in Schubladen und Büros, weil niemand Zeit hatte, sie zurückzuschicken.',
            'Am schwierigsten waren Nächte und Wochenenden, denn ein Scanner, der am Freitagabend ausfiel, blieb oft bis Montag kaputt.',
          ],
          pains: [
            { who: 'employee', title: 'Touren starten zu spät', text: 'Ein Fahrer ohne Scanner wartet auf ein Ersatzgerät oder leiht sich eines von Kollegen.' },
            { who: 'it', title: 'Tickets und Kuriere', text: 'Jeder Tausch bedeutet ein Ticket, einen Karton und einen Kurier, oft für ein Gerät, das weniger wert ist als der Aufwand.' },
            { who: 'company', title: 'Kein Überblick', text: 'Niemand weiß, wie viele Ersatzscanner es gibt, wo sie sind und wer sie gerade hat.' },
          ],
        },
        needs: {
          title: 'Ein Tausch ohne IT vor Ort',
          items: [
            { title: 'Zu jeder Stunde bereit', text: 'Schichten beginnen um vier Uhr morgens und enden um Mitternacht, der Ersatz muss also da sein, wann immer die Schicht da ist.' },
            { title: 'Keine IT vor Ort nötig', text: 'Fahrer tauschen ein Gerät selbst, ohne Anruf und ohne Schulung.' },
            { title: 'Ein Ablauf für zwölf Depots', text: 'Jedes Depot arbeitet gleich, und die IT sieht alle an einem Ort.' },
            { title: 'Ein klares Protokoll', text: 'Jeder Tausch zeigt, wer welches Gerät genommen hat, damit zwischen den Schichten kein Scanner verschwindet.' },
          ],
        },
        solution: {
          title: 'Ein Spind in jedem Depot',
          text: [
            'Jedes Depot hat jetzt einen Spind Locker neben dem Dispositionsbüro, auf dem Weg vom Personaleingang zu den Laderampen. Jeder Locker hält Ersatzscanner und Handhelds in kleinen Fächern bereit, geladen und einsatzfähig.',
            'Fällt ein Scanner aus, tippt der Fahrer seinen Firmenausweis am Locker an. Spind öffnet ein Fach mit einem bereiten Ersatz, der Fahrer nimmt ihn und legt das defekte Gerät ins nächste Fach. Der Tausch wird mit Person, beiden Seriennummern und Uhrzeit protokolliert.',
            'Das Licht am Fach zeigt unserem Field-Service-Partner, welche Fächer Aufmerksamkeit brauchen. Auf einer festen Runde holt der Partner die defekten Geräte zur Reparatur ab und füllt die Fächer wieder auf, so wartet immer ein Ersatz.',
          ],
          setup: [
            { label: 'Locker', value: 'Ein Spind pro Depot, 12 insgesamt' },
            { label: 'Module', value: 'Otto mit dem Bildschirm, Lotte mit 24 kleinen Fächern' },
            { label: 'Zugang', value: 'Firmenausweis, QR-Code als Reserve' },
            { label: 'Befüllen und Leeren', value: 'Unser Field-Service-Partner, auf einer festen Runde' },
            { label: 'Verbunden mit', value: 'Ausweissystem, MDM und LISSA Asset' },
          ],
        },
        moment: {
          title: 'Eine Nachttour, Schritt für Schritt',
          text: 'Ein Scanner fällt kurz vor einer Nachttour aus, so wie die IT es am nächsten Morgen im Aktivitätsprotokoll sieht.',
          locker: 'Depot 7 · Laderampe',
          entries: [
            { time: 'Di 21:58', event: 'Fach 04 geöffnet', detail: 'Fahrer, Nachttour 14 · RFID-Ausweis' },
            { time: 'Di 21:58', event: 'Ersatz entnommen', detail: 'Scanner SN …4471 · zugewiesen' },
            { time: 'Di 21:59', event: 'Defekter Scanner zurück', detail: 'Scanner SN …3082 · zur Reparatur markiert' },
            { time: 'Mi 06:40', event: 'Abgeholt und befüllt', detail: 'Field-Service-Partner · Fach 04 bereit' },
          ],
        },
        rollout: {
          title: 'Erst zwei Depots, dann das Netz',
          text: 'Das Unternehmen startete mit einem Pilot in zwei Depots und nahm die anderen zehn in Betrieb, sobald der Ablauf lief.',
          phases: [
            { when: 'Woche 1', title: 'Planen', text: 'In einem Workshop haben IT, Disposition und unser Team die Depots, die Geräte und den richtigen Platz für jeden Locker erfasst.' },
            { when: 'Woche 2', title: 'Verbinden', text: 'Spind wurde mit dem Ausweissystem, dem MDM und den Asset-Daten verbunden, so aktualisiert jeder Tausch, wer welches Gerät hat.' },
            { when: 'Wochen 3–6', title: 'Pilot', text: 'Zwei Depots liefen mit Spind, und die Disponenten zeigten den Tausch jeder Schicht in der Morgenbesprechung.' },
            { when: 'Wochen 7–8', title: 'Ausrollen', text: 'Unser Field-Partner installierte die übrigen Locker, und jedes Depot startete mit demselben Setup.' },
          ],
        },
        results: {
          title: 'Tausch ohne Hotline',
          text: [
            'Ein kaputter Scanner ist kein Ticket mehr. Fahrer tauschen ihn zu Beginn ihrer Tour selbst, zu jeder Uhrzeit, und die Hotline hört nur noch von Problemen, die mehr als ein neues Gerät brauchen.',
            'Disposition und IT sehen jeden Tausch pro Depot in einer Übersicht. Sie wissen, wie viele Ersatzscanner jeder Locker hat, und der Field-Partner füllt die Fächer, bevor sie leer sind.',
            'Weil jeder Tausch mit beiden Seriennummern protokolliert wird, bleiben die Asset-Daten korrekt, ohne dass jemand sie eintippt, und die Frage, wer welchen Scanner hat, hat immer eine Antwort.',
          ],
          compare: [
            ['Ein Ticket und ein Kurier für jeden kaputten Scanner', 'Der Fahrer tauscht ihn am Locker'],
            ['Ein bis zwei Tage ohne Gerät', 'Ein Ersatz in Minuten, auch nachts'],
            ['Ersatzgeräte auf Papier verliehen', 'Jeder Tausch mit Person und Seriennummer protokolliert'],
            ['Defekte Geräte stapeln sich in den Depots', 'Der Field-Partner holt sie auf einer festen Runde ab'],
          ],
        },
        quote: { text: 'Unsere Fahrer verlieren keine Schicht mehr wegen eines kaputten Scanners, sie tauschen ihn vor der Tour.', role: 'IT-Leitung, Logistikunternehmen' },
        voice: { text: 'Ich tippe meinen Ausweis an, nehme den neuen Scanner und bin unterwegs, niemand muss jemanden anrufen.', role: 'Fahrer, Logistikunternehmen' },
        next: {
          title: 'Der erste Tag und die Hochsaison',
          text: 'Das Unternehmen plant, neuen Fahrern ihre Scanner am ersten Tag über Spind zu übergeben und freie Fächer in den Wochen vor Weihnachten für Leihgeräte zu nutzen.',
        },
      },
      {
        slug: 'hospital-network',
        industry: 'Gesundheitswesen',
        industryKey: 'healthcare',
        company: 'Klinikverbund',
        navLabel: 'Klinikverbund',
        type: 'Klinikverbund',
        employees: '5.000',
        size: 'Drei Schichten',
        sites: 'Stationen und Ambulanz',
        solutions: ['faulty-device-swap', 'temporary-device'],
        headline: 'Nachtschicht um drei Uhr morgens: Ersatzgerät in Minuten',
        summary: 'Ein Klinikverbund mit drei Schichten versorgt Pflege und Ärzteschaft rund um die Uhr mit funktionierenden Geräten.',
        metrics: [
          { value: '3', label: 'Schichten abgedeckt' },
          { value: '24/7', label: 'Zugang mit dem Dienstausweis' },
          { value: '100%', label: 'der Zugriffe protokolliert' },
        ],
        lede: 'Im Krankenhaus ist ein Tablet, das nicht mehr funktioniert, kein IT-Problem, sondern ein Versorgungsproblem. Dieser Klinikverbund hat Spind Locker auf seine Stationen gestellt, damit Pflege und Ärzteschaft um drei Uhr morgens genauso schnell ein funktionierendes Gerät bekommen wie mittags.',
        takeaways: [
          'Spind Locker auf den Stationen und in der Ambulanz, geöffnet mit dem Dienstausweis.',
          'Das Nachtpersonal tauscht ein defektes Tablet oder einen Scanner selbst, ohne auf die Tagschicht zu warten.',
          'Jeder Zugriff wird protokolliert, so ist immer klar, wer wann welches Gerät hatte.',
        ],
        about: {
          title: 'Mehrere Häuser, eine Klinik-IT',
          text: [
            'Der Klinikverbund betreibt mehrere Krankenhäuser mit rund 5.000 Mitarbeitenden, von den Stationen und der Intensivmedizin bis zu einer stark frequentierten Ambulanz. Versorgt wird in drei Schichten, an jedem Tag des Jahres.',
            'Pflege und Ärzteschaft arbeiten ständig mit mobilen Geräten: Tablets für die Patientenakte, Handscanner für Medikamente und Proben und Telefone auf jeder Station.',
            'Die Klinik-IT betreut all diese Geräte, ihr Service Desk ist aber nur tagsüber besetzt.',
          ],
        },
        challenge: {
          title: 'Ein kaputtes Tablet wartet nachts auf den Morgen',
          text: [
            'Fiel in der Nachtschicht ein Tablet aus, gab es niemanden, den man anrufen konnte. Das Personal notierte das Problem, teilte sich ein Gerät mit Kollegen oder wechselte auf Papier, bis die Tagschicht kam.',
            'Am Morgen sammelte die IT die defekten Geräte auf den Stationen ein, prüfte sie und brachte Ersatz von Hand, das kostete einen Techniker jede Woche Stunden, die für andere Arbeit fehlten.',
            'Kurzfristiger Bedarf machte es noch schwieriger. Eine Station mit zusätzlichen Betten, eine Schulung oder ein Gastarzt brauchten Geräte für ein paar Tage, und diese Ausleihen standen in Tabellen, die selten aktuell waren.',
          ],
          pains: [
            { who: 'employee', title: 'Zeit fehlt bei den Patienten', text: 'Pflegekräfte teilen Geräte, wechseln auf Papier oder gehen auf eine andere Station, um eines zu leihen.' },
            { who: 'it', title: 'Morgenrunden für Geräte', text: 'Techniker sammeln defekte Geräte Station für Station ein und bringen Ersatz von Hand.' },
            { who: 'company', title: 'Ausleihen ohne Protokoll', text: 'Für ein paar Tage verliehene Geräte stehen in Tabellen und kommen oft zu spät zurück.' },
          ],
        },
        needs: {
          title: 'Selbstbedienung, die zum Krankenhaus passt',
          items: [
            { title: 'Rund um die Uhr offen', text: 'Die Nachtschicht braucht denselben Zugang zu Geräten wie die Tagschicht.' },
            { title: 'Der Ausweis, den alle schon haben', text: 'Keine neue App und kein zusätzliches Passwort, nur der Dienstausweis, der auch die Türen öffnet.' },
            { title: 'Ein vollständiges Protokoll', text: 'Jede Entnahme und Rückgabe muss für Datenschutz und Audits nachvollziehbar sein.' },
            { title: 'Ausleihen mit Enddatum', text: 'Temporäre Geräte kommen pünktlich zurück, ohne dass die IT ihnen hinterherläuft.' },
          ],
        },
        solution: {
          title: 'Locker auf den Stationen, tagsüber befüllt',
          text: [
            'Spind Locker stehen auf den Stationen und in der Ambulanz, nahe an den Stationszimmern. Das Personal öffnet sie mit dem Dienstausweis, so weiß Spind, wer davor steht und welche Fächer diese Person öffnen darf.',
            'Fällt nachts ein Tablet aus, nimmt die Pflegekraft einen bereiten Ersatz aus dem Locker und legt das defekte Gerät in ein Fach. Am Morgen sieht die Klinik-IT den Tausch in unserer Anwendung, holt das defekte Gerät ab und befüllt das Fach in der Tagschicht zu einer festen Zeit, damit nachts nichts ausgeht.',
            'Temporäre Geräte für zusätzliche Betten, Schulungen oder Gastpersonal kommen aus denselben Lockern. Die IT legt das Enddatum fest, die ausleihende Person bekommt vorher eine Erinnerung, und das Gerät kommt zurück ins Fach.',
          ],
          setup: [
            { label: 'Locker', value: 'Auf den Stationen und in der Ambulanz' },
            { label: 'Module', value: 'Otto mit dem Bildschirm, Lotte mit 24 kleinen Fächern' },
            { label: 'Zugang', value: 'Dienstausweis, rund um die Uhr' },
            { label: 'Befüllen und Leeren', value: 'Klinik-IT, in den Tagschichten zu festen Zeiten' },
            { label: 'Verbunden mit', value: 'Ausweissystem, MDM und LISSA Asset' },
          ],
        },
        moment: {
          title: 'Drei Uhr morgens auf Station',
          text: 'Ein Tablet fällt mitten in einer Nachtrunde aus, so wie die Klinik-IT es am nächsten Morgen im Aktivitätsprotokoll sieht.',
          locker: 'Station 3B · Stationszimmer',
          entries: [
            { time: 'Do 03:04', event: 'Fach 02 geöffnet', detail: 'Pflegekraft, Station 3B · Dienstausweis' },
            { time: 'Do 03:04', event: 'Ersatz entnommen', detail: 'Tablet SN …7718 · zugewiesen' },
            { time: 'Do 03:05', event: 'Defektes Tablet zurück', detail: 'Tablet SN …6290 · zur Reparatur markiert' },
            { time: 'Do 10:30', event: 'Abgeholt und befüllt', detail: 'Klinik-IT · Fach 02 bereit' },
          ],
        },
        rollout: {
          title: 'Erst eine Station, dann das ganze Haus',
          text: 'Der Klinikverbund startete auf einer Station mit vielen Nachtdiensten und nahm die anderen Stationen und die Ambulanz Schritt für Schritt dazu.',
          phases: [
            { when: 'Woche 1', title: 'Planen', text: 'IT, Pflegedirektion und Datenschutz legten fest, wo die Locker stehen und wer welche Fächer öffnen darf.' },
            { when: 'Woche 2', title: 'Verbinden', text: 'Spind wurde mit den Dienstausweisen, dem MDM und den Asset-Daten verbunden.' },
            { when: 'Wochen 3–6', title: 'Vorbereiten', text: 'Unser Team baute die Locker, die IT richtete die Fächer ein und die Stationsleitungen zeigten den Tausch jeder Schicht.' },
            { when: 'Wochen 7–8', title: 'Live gehen', text: 'Die erste Station ging live, die nächsten folgten, sobald die Nachtdienste damit vertraut waren.' },
          ],
        },
        results: {
          title: 'Selbstbedienung, rund um die Uhr',
          text: [
            'Entnahme und Rückgabe brauchen kein Ticket. Eine Pflegekraft, deren Tablet um drei Uhr morgens ausfällt, hat zwei Minuten später ein funktionierendes Gerät und ist zurück beim Patienten.',
            'Jeder Zugriff wird mit Person, Gerät und Uhrzeit protokolliert, so ist immer klar, wer welches Gerät hatte. Datenschutz und Audits bekommen ihre Antworten aus dem Protokoll, nicht aus Tabellen.',
            'Die IT beginnt den Tag nicht mehr mit einer Runde über die Stationen. Sie befüllt die Locker zu festen Zeiten in der Tagschicht und nutzt den Rest des Tages für Arbeit, die einen Techniker braucht.',
          ],
          compare: [
            ['Ein kaputtes Tablet wartet auf die Tagschicht', 'Ein Ersatz aus dem Locker zu jeder Stunde'],
            ['Geräte geteilt oder durch Papier ersetzt', 'Jede Pflegekraft hat ein funktionierendes Gerät'],
            ['Die IT sammelt defekte Geräte Station für Station', 'Die IT befüllt die Locker zu festen Zeiten'],
            ['Ausleihen in Tabellen', 'Ausleihen mit Enddatum und vollständigem Protokoll'],
          ],
        },
        quote: { text: 'Um drei Uhr morgens ist ein kaputtes Tablet jetzt ein Weg von zwei Minuten, kein Problem für den nächsten Tag.', role: 'IT-Leitung, Klinikverbund' },
        voice: { text: 'Ich muss niemanden wecken und nicht auf den Morgen warten, ich nehme ein neues Tablet und bin zurück auf Station.', role: 'Pflegekraft, Nachtdienst' },
        next: {
          title: 'Geräte für neues Personal',
          text: 'Der Klinikverbund plant, neuem Personal seine Geräte am ersten Tag über Spind zu übergeben, damit der Start nicht mehr von den Bürozeiten der IT abhängt.',
        },
      },
      {
        slug: 'office-head-office',
        industry: 'Büro',
        industryKey: 'office',
        company: 'Mittelständisches Unternehmen',
        navLabel: 'Büro, 600 Mitarbeitende',
        type: 'Unternehmenszentrale',
        employees: '600',
        size: 'Bürozeiten, IT vor Ort',
        sites: '1 Zentrale',
        solutions: ['faulty-device-swap', 'temporary-device'],
        headline: 'Ersatz-Hardware im Büro, ohne Weg zur IT',
        summary: 'Ein mittelständisches Unternehmen mit 600 Mitarbeitenden holt Zubehör jetzt selbst aus dem Locker.',
        metrics: [
          { value: '600', label: 'Mitarbeitende versorgt' },
          { value: 'Chat', label: 'für die Anfrage' },
          { value: 'Ausweis', label: 'oder QR-Code zum Öffnen' },
        ],
        lede: 'Dieses Unternehmen hat sein eigenes IT-Team vor Ort, und genau das war das Problem: Jede kaputte Maus, jede Dockingstation und jedes Headset landete als Ticket und Weg ins IT-Büro. Ein Spind Locker in der Lobby hat dem IT-Team diese kleinen Übergaben abgenommen.',
        takeaways: [
          'Ein Spind in der Lobby der Zentrale versorgt alle 600 Mitarbeitenden.',
          'Mitarbeitende fordern Ersatz im Firmen-Chat an und öffnen das Fach mit Ausweis oder QR-Code.',
          'Das IT-Team arbeitet an Projekten, statt Headsets auszugeben.',
        ],
        about: {
          title: 'Eine Zentrale mit eigenem IT-Team',
          text: [
            'Das Unternehmen beschäftigt rund 600 Menschen in seiner Zentrale, in Vertrieb, Finanzen, Entwicklung und Verwaltung. Die meisten arbeiten mit Laptop, Dockingstation und Headset, viele teilen ihre Woche zwischen Büro und Homeoffice.',
            'Das eigene IT-Team ist während der Bürozeiten vor Ort. Es betreibt den Service Desk, betreut jedes Gerät und kümmert sich um die Projekte, die das Unternehmen am Laufen halten.',
          ],
        },
        challenge: {
          title: 'Kleine Anfragen, große Unterbrechungen',
          text: [
            'Die meisten Anfragen an das IT-Team waren klein: eine Maus, die nicht mehr funktionierte, ein Dock, das nicht mehr lud, ein Headset mit kaputtem Mikrofon. Jede davon bedeutete trotzdem ein Ticket, eine Antwort und einen Termin, an dem die Person vorbeikommen konnte.',
            'Mitarbeitende liefen quer durchs Gebäude ins IT-Büro, oft mehr als einmal, weil die richtige Person oder das richtige Gerät nicht da war. Das IT-Team wurde den ganzen Tag von Übergaben unterbrochen, die jeweils zwei Minuten dauerten, aber jede längere Aufgabe zerrissen.',
            'Früh morgens und abends, wenn die IT nicht im Büro war, konnte niemand überhaupt Ersatz bekommen.',
          ],
          pains: [
            { who: 'employee', title: 'Warten und Laufen', text: 'Ein kaputtes Headset heißt Ticket, Warten und ein Weg ins IT-Büro, manchmal zweimal.' },
            { who: 'it', title: 'Ständige Unterbrechungen', text: 'Kurze Übergaben zerreißen den Tag und halten das Team von seinen Projekten ab.' },
            { who: 'company', title: 'Verlorene Arbeitszeit', text: 'Auf beiden Seiten summieren sich Stunden, für Geräte, die weit weniger kosten als diese Zeit.' },
          ],
        },
        needs: {
          title: 'Übergaben ohne IT-Büro',
          items: [
            { title: 'Anfragen, wo gearbeitet wird', text: 'Mitarbeitende sind den ganzen Tag im Firmen-Chat, also soll die Anfrage dort beginnen.' },
            { title: 'Abholen ohne Termin', text: 'Der Ersatz ist bereit, wenn die Person es ist, auch vor und nach den Bürozeiten.' },
            { title: 'Geräte sofort einsatzbereit', text: 'Laptops werden über das MDM registriert und funktionieren, sobald sie aus dem Fach kommen.' },
            { title: 'Weniger Tipparbeit für die IT', text: 'Jede Übergabe aktualisiert die Asset-Daten ohne manuellen Schritt.' },
          ],
        },
        solution: {
          title: 'Ein Locker in der Lobby',
          text: [
            'Ein Spind Locker steht in der Lobby der Zentrale, neben dem Empfang und den Aufzügen, wo alle Mitarbeitenden auf dem Weg hinein vorbeikommen. Er hat kleine Fächer für Zubehör und breite Fächer für Laptops und Dockingstationen.',
            'Wer Ersatz braucht, fordert ihn im Firmen-Chat an und bekommt im selben Chat einen Abholcode. Am Locker öffnet die Person das Fach mit Firmenausweis oder QR-Code, nimmt den Ersatz und legt das defekte Gerät zurück.',
            'Das Licht am Fach zeigt der IT, welches Gerät getauscht werden muss. Das IT-Team hält Ersatzzubehör in den Fächern bereit, so braucht ein Tausch meist nicht mehr als einen Ausweis-Tap.',
          ],
          setup: [
            { label: 'Locker', value: 'Ein Spind in der Lobby der Zentrale' },
            { label: 'Module', value: 'Otto mit dem Bildschirm, Greta mit kleinen und breiten Fächern' },
            { label: 'Zugang', value: 'Firmenausweis oder QR-Code' },
            { label: 'Befüllen und Leeren', value: 'Das eigene IT-Team' },
            { label: 'Verbunden mit', value: 'Firmen-Chat, MDM und LISSA Asset' },
          ],
        },
        moment: {
          title: 'Ein Headset-Tausch vor dem ersten Call',
          text: 'Ein Headset fällt kurz vor einem frühen Kunden-Call aus, lange bevor das IT-Team im Büro ist.',
          locker: 'Zentrale · Lobby',
          entries: [
            { time: 'Mo 07:41', event: 'Tausch im Chat angefordert', detail: 'Mitarbeiterin, Vertrieb · Headset' },
            { time: 'Mo 07:46', event: 'Fach 11 geöffnet', detail: 'QR-Code' },
            { time: 'Mo 07:46', event: 'Ersatz entnommen', detail: 'Headset · zugewiesen' },
            { time: 'Mo 07:47', event: 'Defektes Headset zurück', detail: 'Zur Reparatur markiert' },
            { time: 'Mo 12:15', event: 'Abgeholt und befüllt', detail: 'IT-Team · Fach 11 bereit' },
          ],
        },
        rollout: {
          title: 'In acht Wochen live, in einer Lobby',
          text: 'Mit einem Locker an einem Standort kam das Unternehmen in acht Wochen vom ersten Workshop zur ersten Übergabe.',
          phases: [
            { when: 'Woche 1', title: 'Planen', text: 'Das IT-Team listete die Geräte und das Zubehör auf, die am häufigsten den Besitzer wechseln, und wählte den Platz in der Lobby.' },
            { when: 'Woche 2', title: 'Verbinden', text: 'Spind wurde mit dem Firmen-Chat, den Firmenausweisen, dem MDM und den Asset-Daten verbunden.' },
            { when: 'Wochen 3–6', title: 'Vorbereiten', text: 'Unser Team baute den Locker, und die IT legte fest, welche Fächer Ersatzzubehör halten und welche für Anfragen frei bleiben.' },
            { when: 'Wochen 7–8', title: 'Live gehen', text: 'Unser Field-Partner installierte den Locker, und ein kurzer Beitrag im Firmen-Chat zeigte allen Mitarbeitenden, wie es funktioniert.' },
          ],
        },
        results: {
          title: 'Selbstbedienung, auch vor neun',
          text: [
            'Ein kaputtes Headset heißt nicht mehr Ticket und Weg ins IT-Büro. Mitarbeitende tauschen es auf dem Weg hinein in der Lobby, in der Zeit, in der sie auf den Aufzug warten.',
            'Die Anfrage läuft über den Firmen-Chat, der Abholcode kommt im selben Chat, und Laptops kommen über das MDM registriert aus dem Fach. Die Abholung funktioniert auch früh morgens und abends, wenn die IT nicht vor Ort ist.',
            'Das IT-Team befüllt die Fächer zu festen Zeiten und arbeitet sonst ohne Unterbrechungen. Jede Übergabe steht im Protokoll, und die Asset-Daten aktualisieren sich selbst.',
          ],
          compare: [
            ['Ein Ticket für jedes kaputte Zubehör', 'Eine Anfrage im Chat oder nur ein Ausweis-Tap'],
            ['Ein Weg ins IT-Büro, manchmal zweimal', 'Ein Fach in der Lobby, auf dem Weg hinein'],
            ['Nur zu den Bürozeiten der IT', 'Auch früh morgens und abends'],
            ['Übergaben unterbrechen die IT den ganzen Tag', 'Die IT befüllt die Fächer zu festen Zeiten'],
          ],
        },
        quote: { text: 'Ein kaputtes Headset heißt nicht mehr Ticket und Weg zur IT, die Leute tauschen es einfach in der Lobby.', role: 'IT-Leitung, mittelständisches Unternehmen' },
        voice: { text: 'Mein Headset ging zehn Minuten vor einem Kunden-Call kaputt, und ich hatte ein neues, bevor der Call begann.', role: 'Account Managerin, mittelständisches Unternehmen' },
        next: {
          title: 'Leih-Laptops für Projekte',
          text: 'Das IT-Team nutzt die breiten Fächer jetzt für Leih-Laptops, die Teams für Workshops, Messen und Projekte ausleihen und in denselben Locker zurückgeben.',
        },
      },
      {
        slug: 'office-campus',
        industry: 'Campus',
        industryKey: 'campus',
        company: 'Campus-Betreiber',
        navLabel: 'Campus, 10 Unternehmen',
        type: 'Campus-Betreiber',
        employees: '3.500 über alle Mieter',
        size: '10 Mieter-Unternehmen',
        sites: '1 gemeinsame Lobby',
        solutions: ['multi-site', 'onboarding'],
        headline: 'Zehn Unternehmen, ein System, eine Lobby',
        summary: 'Ein Campus-Betreiber bietet seinen Mietern einen gemeinsamen IT-Service rund um die Uhr.',
        metrics: [
          { value: '10', label: 'Unternehmen auf einem System' },
          { value: '1', label: 'gemeinsame Lobby' },
          { value: 'Pro Mieter', label: 'Zugang und Abrechnung' },
        ],
        lede: 'Zehn Unternehmen teilen sich einen Campus, eine Lobby und einen Empfang, aber nicht ihre IT. Der Campus-Betreiber wollte allen einen gemeinsamen IT-Service bieten, ohne dass je ein Unternehmen die Mitarbeitenden oder Geräte eines anderen sieht.',
        takeaways: [
          'Ein Spind System in der gemeinsamen Lobby versorgt zehn Mieter-Unternehmen.',
          'Jedes Unternehmen sieht nur seine eigenen Fächer, Mitarbeitenden und Geräte und wird einzeln abgerechnet.',
          'Mitarbeitende öffnen ihre Fächer rund um die Uhr mit dem eigenen Firmenausweis oder einem QR-Code.',
        ],
        about: {
          title: 'Zehn Unternehmen unter einem Dach',
          text: [
            'Der Campus-Betreiber führt einen Business Park mit Büros für zehn Mieter-Unternehmen und insgesamt rund 3.500 Mitarbeitenden. Die Mieter reichen von einem kleinen Ingenieurbüro bis zur Regionaldirektion eines großen Versicherers.',
            'Der Betreiber stellt die Gebäude, den Empfang, die Sicherheit und gemeinsame Services wie Besprechungsräume und die Kantine. IT ist Sache jedes Mieters: Jedes Unternehmen hat sein eigenes IT-Team oder seinen eigenen Dienstleister, eigene Geräte und eigene Regeln.',
          ],
        },
        challenge: {
          title: 'Ein gemeinsamer Service, den niemand teilen konnte',
          text: [
            'Die Mieter baten den Betreiber immer wieder um Hilfe bei Geräteübergaben. Kuriere ließen Laptops für neue Mitarbeitende am Empfang, reparierte Geräte warteten dort tagelang, und das Empfangsteam unterschrieb für Pakete, die es nicht übergeben konnte.',
            'Ein gemeinsamer IT-Service war sinnvoll, aber nicht als Regal hinter dem Empfang. Jedes Unternehmen darf nur seine eigenen Mitarbeitenden und Geräte sehen, und kein Unternehmen wollte, dass Personal eines anderen Mieters seine Hardware in die Hand nimmt.',
            'Gleichzeitig waren die IT-Teams der Mieter selten auf dem Campus. Manche kamen einmal pro Woche, andere nur, wenn ein Ticket es nötig machte.',
          ],
          pains: [
            { who: 'employee', title: 'Pakete am Empfang', text: 'Neue Mitarbeitende warten am Empfang auf ihren Laptop, wenn er angekommen ist und jemand da ist.' },
            { who: 'it', title: 'Fahrten zum Campus', text: 'Die IT-Teams der Mieter fahren für Übergaben raus, die ein paar Minuten dauern.' },
            { who: 'company', title: 'Keine klare Verantwortung', text: 'Der Empfang unterschreibt für Geräte, die ihm nicht gehören und die er nicht nachverfolgen kann.' },
          ],
        },
        needs: {
          title: 'Ein System, getrennt nach Unternehmen',
          items: [
            { title: 'Strikte Trennung', text: 'Jedes Unternehmen sieht nur seine eigenen Fächer, Mitarbeitenden, Geräte und Historie.' },
            { title: 'Der Ausweis jedes Unternehmens', text: 'Mitarbeitende nutzen den Ausweis ihres eigenen Unternehmens oder einen QR-Code, wenn es keinen gibt.' },
            { title: 'Abrechnung pro Mieter', text: 'Der Betreiber rechnet jedem Unternehmen die Fächer und Übergaben ab, die es nutzt.' },
            { title: 'Offen, wenn der Campus offen ist', text: 'Die Lobby ist rund um die Uhr offen, und der Locker soll es auch sein.' },
          ],
        },
        solution: {
          title: 'Ein Spind, zehn Mieter',
          text: [
            'Ein Spind System steht in der Campus-Lobby, mit mandantengetrenntem Zugang. Jedes Unternehmen bekommt eigene Fächer und einen eigenen Bereich in unserer Anwendung, mit eigenen Rollen und Regeln, und sein IT-Team sieht nur die eigenen Mitarbeitenden, Geräte und das eigene Protokoll.',
            'Mitarbeitende melden sich mit ihrem eigenen Firmenausweis oder einem QR-Code an, und Spind öffnet nur die Fächer, die ihr Unternehmen ihnen zugewiesen hat. Neue Mitarbeitende holen am ersten Tag ihren Laptop, andere tauschen ein defektes Gerät oder geben ihre Ausstattung zurück, wenn sie gehen.',
            'Der Campus-Betreiber stellt die Infrastruktur und befüllt die Locker nach festem Plan mit den Geräten, die IT-Teams und Lieferanten der Mieter anliefern. Abgerechnet wird pro Mieter, so zahlt jedes Unternehmen, was es nutzt.',
          ],
          setup: [
            { label: 'Locker', value: 'Ein Spind System in der gemeinsamen Lobby' },
            { label: 'Module', value: 'Otto mit dem Bildschirm, Lotte, Bruno und Greta' },
            { label: 'Zugang', value: 'Der eigene Firmenausweis oder ein QR-Code' },
            { label: 'Befüllen und Leeren', value: 'Der Campus-Betreiber, nach festem Plan' },
            { label: 'Getrennt', value: 'Fächer, Rollen, Protokoll und Abrechnung pro Mieter' },
          ],
        },
        moment: {
          title: 'Ein erster Tag auf dem Campus',
          text: 'Eine neue Mitarbeiterin eines Mieters holt ihren Laptop vor dem ersten Meeting ab, so wie die IT dieses Unternehmens es sieht.',
          locker: 'Campus-Lobby · Mieter 4',
          entries: [
            { time: 'Fr 14:10', event: 'Abholung angefordert', detail: 'IT Mieter 4 · Laptop für eine Neueinstellung' },
            { time: 'Fr 16:35', event: 'Fach 21 befüllt', detail: 'Campus-Betreiber · Laptop SN …5520' },
            { time: 'Mo 08:12', event: 'Fach 21 geöffnet', detail: 'Neue Mitarbeiterin, Mieter 4 · QR-Code' },
            { time: 'Mo 08:12', event: 'Laptop entnommen', detail: 'SN …5520 · der Mitarbeiterin zugewiesen' },
          ],
        },
        rollout: {
          title: 'Erst drei Mieter, dann der Campus',
          text: 'Der Betreiber startete mit den drei Mietern, die als Erste gefragt hatten, und öffnete das System danach für jedes Unternehmen auf dem Campus.',
          phases: [
            { when: 'Woche 1', title: 'Planen', text: 'Der Betreiber und die ersten Mieter einigten sich auf Rollen, Fachgrößen, Befüllzeiten und Abrechnung.' },
            { when: 'Woche 2', title: 'Verbinden', text: 'Spind wurde mit einem Bereich pro Mieter eingerichtet und mit den Ausweisen jedes Unternehmens verbunden.' },
            { when: 'Wochen 3–6', title: 'Vorbereiten', text: 'Unser Team baute das Locker-System, und das IT-Team jedes Mieters legte seine eigenen Regeln und Fächer fest.' },
            { when: 'Wochen 7–8', title: 'Live gehen', text: 'Unser Field-Partner installierte Spind in der Lobby, und die ersten Mieter übergaben Geräte darüber.' },
          ],
        },
        results: {
          title: 'Derselbe Service für jeden Mieter',
          text: [
            'Jeder Mieter bietet seinen Mitarbeitenden jetzt rund um die Uhr denselben IT-Service, aus derselben Lobby. Neue Mitarbeitende holen ihren Laptop am ersten Tag, und wer geht, gibt seine Ausstattung am letzten Tag zurück, ohne dass jemand am Empfang wartet.',
            'Die Unternehmen bleiben für ihre eigenen Mitarbeitenden und Geräte zuständig, und keines sieht je die Fächer eines anderen. Der Betreiber stellt die Infrastruktur, befüllt die Locker nach festem Plan und rechnet jedem Mieter ab, was er nutzt.',
            'Für den Betreiber ist der gemeinsame IT-Service Teil dessen geworden, was der Campus bietet, neben Besprechungsräumen und der Kantine.',
          ],
          compare: [
            ['Geräte warten am Empfang', 'Eigene Fächer jedes Mieters in der Lobby'],
            ['Die IT der Mieter fährt für jede Übergabe raus', 'Abholung mit dem Firmenausweis, jederzeit'],
            ['Kein gemeinsamer Service, keine Trennung', 'Ein System, strikt nach Mieter getrennt'],
            ['Unklar, wer verantwortlich ist', 'Klare Rollen, volles Protokoll und Abrechnung pro Mieter'],
          ],
        },
        quote: { text: 'Wir bieten jedem Mieter denselben IT-Service, und kein Unternehmen sieht je die Geräte eines anderen.', role: 'Geschäftsführung, Campus-Betreiber' },
        voice: { text: 'Unsere neuen Kolleginnen und Kollegen holen ihren Laptop am ersten Tag in der Lobby, und wir müssen dafür nicht rausfahren.', role: 'IT-Leitung, Mieter-Unternehmen' },
        next: {
          title: 'Mehr Mieter, mehr Module',
          text: 'Der Betreiber plant, Module hinzuzufügen, wenn neue Mieter einziehen, und den gemeinsamen IT-Service als Teil jedes neuen Mietvertrags anzubieten.',
        },
      },
    ],
  },


  roles: {
    title: 'Wer macht was',
    items: [
      { title: 'Mitarbeitende', text: 'Öffnen das richtige Fach mit Ausweis, QR-Code oder PIN, jederzeit.' },
      { title: 'IT-Team', text: 'Legt jede Anfrage in unserer Anwendung an und verfolgt sie.' },
      { title: 'Field-Partner', text: 'Befüllt die Fächer und holt zurückgegebene Geräte ab.' },
    ],
  },

  pricing: {
    title: 'Preise, die zu Ihrem Setup passen',
    text: 'Jeder Spind wird für Ihre Standorte, Geräte und Anwendungsfälle kalkuliert, und wer die Locker selbst befüllt, zahlt weniger, daher erstellen wir Ihr Angebot nach einem kurzen Gespräch.',
    cta: 'Termin buchen',
  },

  goLive: {
    title: 'In 8 Wochen live',
    week: 'Woche',
    intro: '',
    phases: [
      { label: 'Woche 1', from: 1, to: 1, title: 'Planen', text: 'Wir erfassen Standorte, Geräte und Übergabeabläufe in einem Workshop.' },
      { label: 'Woche 2', from: 2, to: 2, title: 'Verbinden', text: 'Wir verbinden Spind mit Ihrer Anmeldung, Ihrem MDM und Ihren Asset-Daten.' },
      { label: 'Wochen 3–6', from: 3, to: 6, title: 'Vorbereiten', text: 'Wir bauen Ihren Locker, richten die Fächer ein und schulen Ihr Team.' },
      { label: 'Wochen 7–8', from: 7, to: 8, title: 'Go-live', text: 'Unser Field-Partner installiert Spind und begleitet die ersten Übergaben.' },
    ],
  },

  video: {
    title: 'Spind in Aktion',
    intro: '',
    src: '',
    poster: '/images/video-poster.jpg',
    play: 'Spind Video abspielen',
    close: 'Video schließen',
    placeholder: '',
  },

  faq: {
    title: 'FAQ',
    items: [
      { q: 'Was ist Spind?', a: 'Ein smarter Locker für die Unternehmens-IT: Mitarbeitende holen, geben zurück und tauschen Geräte rund um die Uhr an jedem Standort, und die IT sieht jede Übergabe.' },
      { q: 'Ist Spind ein Geräteshop oder ein Automat?', a: 'Nein, Sie kaufen Ihre Geräte weiterhin selbst und Spind übergibt sie, es ist also weder ein Shop noch ein Automat für Zubehör.' },
      { q: 'Für welche Unternehmen ist Spind gemacht?', a: 'Für Unternehmen, in denen Geräte oft den Besitzer wechseln: viele Standorte, Schichtarbeit, hybride Teams oder ein Campus, den sich mehrere Firmen teilen.' },
      { q: 'Welche Übergaben kann Spind übernehmen?', a: 'Tausch defekter Geräte, Leihgeräte, verlorene Geräte, Rollouts, Onboarding, Rückgaben beim Offboarding und IT-Service an Standorten ohne IT-Personal.' },
      { q: 'Ersetzt Spind unseren IT-Service-Desk?', a: 'Nein, die IT entscheidet weiterhin, wer welches Gerät bekommt, und Spind übernimmt die Übergabe selbst, die IT gibt die Anfrage nur frei und verfolgt sie.' },
      { q: 'Wie viel IT-Zeit spart Spind?', a: 'Das hängt davon ab, wie viele Übergaben Sie haben, und unser Business-Case-Rechner ermittelt es in einer Minute aus Ihren eigenen Zahlen.' },
      { q: 'Was kostet es?', a: 'Der Preis hängt von Ihren Standorten, Geräten und Anwendungsfällen ab, daher erstellen wir Ihr Angebot nach einem kurzen Gespräch.' },
      { q: 'Wie lange dauert es bis zum Start?', a: 'Etwa 8 Wochen vom ersten Workshop bis zu den ersten Übergaben, und Sie können mit einem Modul an einem Standort beginnen.' },
    ],
  },

  contact: {
    title: 'Planen Sie Ihren ersten Spind-Standort in einem Gespräch',
    intro: 'Zeigen Sie uns Ihre Standorte und Geräte, und in 30 Minuten zeigen wir Ihnen, wie Spind passt und was ein Pilot braucht.',
    form: {
      name: 'Vollständiger Name',
      company: 'Unternehmen',
      email: 'Geschäftliche E-Mail',
      sites: 'Anzahl der Standorte',
      message: 'Nachricht',
      optional: 'optional',
      submit: 'Anfrage senden',
      fewer: 'Weniger Standorte',
      moreSites: 'Mehr Standorte',
      placeholders: {
        name: 'Vor- und Nachname',
        company: 'Name des Unternehmens',
        email: 'name@unternehmen.de',
        sites: '5',
        message: 'Erzählen Sie uns von Ihren Standorten und wie viele Geräte pro Monat übergeben werden.',
      },
      sending: 'Wird gesendet',
      success: 'Vielen Dank, Ihre Anfrage ist unterwegs.',
      failure: 'Etwas ist schiefgelaufen, bitte schreiben Sie uns direkt eine E-Mail.',
      mailtoNote: 'Ihr E-Mail-Programm öffnet sich mit der ausgefüllten Anfrage.',
      errors: {
        required: 'Bitte füllen Sie dieses Feld aus.',
        email: 'Bitte geben Sie eine gültige geschäftliche E-Mail ein, zum Beispiel name@unternehmen.de.',
        sites: 'Bitte geben Sie eine ganze Zahl ab 1 ein.',
        summary: 'Bitte prüfen Sie die markierten Felder.',
      },
      subject: 'Spind Gesprächsanfrage',
    },
  },

  partnerPage: {
    label: 'Partnerprogramm',
    meta: 'Werden Sie Spind-Partner: Field-Service-, Reseller-, Service-, Staging-, Lösch- und Logistik-Partner weltweit, für Device as a Service an jedem Kundenstandort.',
    title: 'Werden Sie Spind-Partner, wo immer Sie arbeiten',
    intro: 'Unsere Kunden haben Standorte in vielen Ländern. Gemeinsam mit Partnern wie Ihnen übergeben, bereiten, löschen und transportieren wir ihre Geräte an jedem davon.',
    typesTitle: 'Wen wir suchen',
    nextTitle: 'Wie es weitergeht',
    next: ['Wir lesen jede Bewerbung und antworten innerhalb einer Woche.', 'In einem kurzen Gespräch klären wir, wo und wie wir zusammenarbeiten.', 'Hat Ihr System eine API, prüfen wir die Anbindung an unseres.'],
    form: {
      company: 'Firma',
      website: 'Website',
      name: 'Vollständiger Name',
      email: 'Geschäftliche E-Mail',
      countries: 'Länder, in denen Sie arbeiten',
      types: 'Was Sie anbieten',
      typesHint: 'Alles Zutreffende auswählen',
      api: 'Lässt sich Ihr System per API mit unserem verbinden?',
      apiOptions: ['Ja', 'Nein', 'Weiß nicht'],
      message: 'Erzählen Sie uns mehr',
      optional: 'optional',
      submit: 'Bewerbung senden',
      placeholders: {
        company: 'Name der Firma',
        website: 'firma.de',
        name: 'Vor- und Nachname',
        email: 'name@firma.de',
        countries: 'z. B. Deutschland, Österreich, Polen',
        message: 'Teamgröße, Zertifizierungen, Ihre Systeme, alles, was uns hilft, Ihre Arbeit zu verstehen.',
      },
      sending: 'Wird gesendet',
      success: 'Danke, Ihre Bewerbung ist unterwegs. Wir antworten innerhalb einer Woche.',
      failure: 'Etwas ist schiefgelaufen, bitte schreiben Sie uns direkt.',
      mailtoNote: 'Ihr E-Mail-Programm öffnet sich mit der ausgefüllten Bewerbung.',
      errors: {
        required: 'Bitte füllen Sie dieses Feld aus.',
        email: 'Bitte geben Sie eine gültige geschäftliche E-Mail ein, z. B. name@firma.de.',
        types: 'Bitte wählen Sie mindestens eine Option.',
        summary: 'Bitte prüfen Sie die markierten Felder.',
      },
      subject: 'Spind-Partnerbewerbung',
    },
  },

  footer: {
    callTitle: 'Planen Sie Ihren Spind mit uns',
    callText: 'Ein Gespräch von 30 Minuten: Ihre Standorte, Ihre Anwendungsfälle und wie ein Pilot aussehen würde.',
    callCta: 'Termin buchen',
    byline: 'Spind',
    impressum: 'Impressum',
    privacy: 'Datenschutz',
    rightsOwner: 'Spind',
    rights: 'Alle Rechte vorbehalten.',
    copyright: 'Copyright',
    legalNav: 'Rechtliches',
    pageNav: 'Bereiche',
    pricing: 'Preise',
    faq: 'FAQ',
  },

  legal: {
    impressum: {
      title: 'Impressum',
      description: 'Impressum der Spind Website.',
      intro: [
        'Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG) und dem serbischen Gesetz über den elektronischen Handel.',
      ],
      sections: [
        {
          heading: 'Anbieter',
          body: [
            'Cimet Software d.o.o.',
            'Trg slobode 2',
            '21000 Novi Sad',
            'Serbien',
          ]
        },
        {
          heading: 'Vertreten durch',
          body: [
            'Pera Jovicki, CEO',
          ]
        },
        {
          heading: 'Kontakt',
          body: [
            'Telefon: +381 60 6001642',
            'E-Mail: hello@cimet.rs',
          ]
        },
        {
          heading: 'Registereintrag',
          body: [
            'Eingetragen bei der serbischen Agentur für Wirtschaftsregister (Agencija za privredne registre, APR).',
            'Registernummer (matični broj): 20632879',
          ]
        },
        {
          heading: 'Steuernummer',
          body: [
            'Steueridentifikationsnummer (PIB): 106567957',
          ]
        },
        {
          heading: 'Verantwortlich für den Inhalt',
          body: [
            'Dario Savanović, Anschrift wie oben',
          ]
        },
        {
          heading: 'Verbraucherstreitbeilegung',
          body: [
            'Unser Angebot richtet sich ausschließlich an Unternehmen. Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.',
          ]
        },
        {
          heading: 'Haftung für Inhalte',
          body: [
            'Wir erstellen die Inhalte dieser Website mit großer Sorgfalt, können aber nicht garantieren, dass sie richtig, vollständig und aktuell sind. Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Wir sind nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung von Informationen nach den allgemeinen Gesetzen bleiben unberührt; eine diesbezügliche Haftung beginnt jedoch erst ab dem Zeitpunkt, zu dem wir von einer konkreten Rechtsverletzung Kenntnis erlangen. Sobald das der Fall ist, entfernen wir die Inhalte umgehend.',
          ]
        },
        {
          heading: 'Haftung für Links',
          body: [
            'Diese Website enthält Links zu externen Websites, auf deren Inhalte wir keinen Einfluss haben, daher können wir dafür keine Haftung übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber verantwortlich. Wir haben die verlinkten Seiten beim Setzen der Links auf mögliche Rechtsverstöße geprüft und dabei keine rechtswidrigen Inhalte festgestellt. Eine permanente Kontrolle der verlinkten Seiten ist ohne konkrete Anhaltspunkte für eine Rechtsverletzung nicht zumutbar. Wenn wir von einer Rechtsverletzung erfahren, entfernen wir den Link umgehend.',
          ]
        },
        {
          heading: 'Urheberrecht',
          body: [
            'Die von Cimet Software d.o.o. erstellten Inhalte und Werke auf dieser Website unterliegen dem Urheberrecht. Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechts bedürfen unserer vorherigen schriftlichen Zustimmung. Soweit Inhalte nicht von uns erstellt wurden, werden die Urheberrechte Dritter beachtet und solche Inhalte als solche gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen Hinweis; wir entfernen die Inhalte dann umgehend.',
          ]
        },
      ]
    },
    privacy: {
      title: 'Datenschutz',
      description: 'Datenschutzerklärung der Spind Website.',
      intro: [
        'Diese Datenschutzerklärung erläutert, welche personenbezogenen Daten wir verarbeiten, wenn Sie diese Website besuchen oder uns kontaktieren, warum wir das tun und welche Rechte Sie haben. Personenbezogene Daten sind alle Informationen, die sich auf eine identifizierte oder identifizierbare Person beziehen.',
        'Wir verarbeiten personenbezogene Daten gemäß dem serbischen Gesetz zum Schutz personenbezogener Daten (Zakon o zaštiti podataka o ličnosti, „ZZPL“, Amtsblatt der Republik Serbien Nr. 87/2018) und, soweit sie auf uns anwendbar ist, der EU-Datenschutz-Grundverordnung (DSGVO). Wo diese Erklärung auf einen Artikel der DSGVO verweist, gilt auch die entsprechende Bestimmung des ZZPL.',
      ],
      sections: [
        {
          heading: 'Verantwortlicher',
          body: [
            'Verantwortlich für die Datenverarbeitung auf dieser Website ist:',
            'Cimet Software d.o.o., Trg slobode 2, 21000 Novi Sad, Serbien',
            'Vertreten durch: Pera Jovicki, CEO',
            'E-Mail: hello@cimet.rs, Telefon: +381 60 6001642',
          ]
        },
        {
          heading: 'Kontakt für Datenschutz',
          body: [
            'Bei Fragen zum Datenschutz oder um Ihre Rechte auszuüben, erreichen Sie uns unter compliance@cimet.rs.',
          ]
        },
        {
          heading: 'Hosting und Server-Logfiles',
          body: [
            'Diese Website wird bei Cloudflare Pages gehostet, einem Dienst der Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA. Beim Besuch der Website erfasst Cloudflare automatisch Informationen, die Ihr Browser übermittelt, etwa IP-Adresse, Datum und Uhrzeit der Anfrage, die aufgerufene Seite, die Referrer-URL, Browsertyp und -version sowie das Betriebssystem. Diese Daten sind technisch erforderlich, um die Website auszuliefern und sie vor Angriffen und Missbrauch zu schützen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse liegt im sicheren und zuverlässigen Betrieb der Website. Wir haben mit Cloudflare einen Auftragsverarbeitungsvertrag geschlossen. Cloudflare ist nach dem EU-U.S. Data Privacy Framework zertifiziert, Übermittlungen in die USA sind zusätzlich durch Standardvertragsklauseln abgesichert. Logdaten werden gelöscht, sobald sie für diese Zwecke nicht mehr benötigt werden.',
          ]
        },
        {
          heading: 'Kontaktformular und E-Mail',
          body: [
            'Wenn Sie uns über das Kontaktformular, das Partnerformular oder per E-Mail kontaktieren, verarbeiten wir die von Ihnen angegebenen Daten (etwa Name, Unternehmen, E-Mail-Adresse, Website und Ihre Nachricht), um Ihre Anfrage und etwaige Rückfragen zu bearbeiten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, sofern Ihre Anfrage mit einem Vertrag oder vorvertraglichen Maßnahmen zusammenhängt, und ansonsten Art. 6 Abs. 1 lit. f DSGVO, gestützt auf unser berechtigtes Interesse an der Beantwortung von Anfragen.',
            'Die Formulare auf dieser Website übermitteln Ihre Daten weder direkt an uns noch an Dritte. Wenn Sie ein Formular absenden, öffnet sich Ihr eigenes E-Mail-Programm mit einer vorbereiteten Nachricht an uns, die Sie dann selbst versenden. Ihre Daten erreichen uns daher nur als E-Mail. E-Mails werden in Microsoft 365 verarbeitet, das wir für E-Mail und interne Kommunikation nutzen. Die Angabe Ihrer Daten ist freiwillig, ohne sie können wir Ihre Anfrage jedoch nicht beantworten. Wir löschen die Daten, sobald Ihre Anfrage vollständig bearbeitet ist, sofern keine gesetzlichen Aufbewahrungspflichten eine längere Speicherung erfordern.',
          ]
        },
        {
          heading: 'Cookies und Tracking',
          body: [
            'Diese Website setzt keine Cookies und verwendet keine Analyse- oder Tracking-Tools. Schriften werden auf unserem eigenen Server gehostet, sodass beim Laden einer Seite keine Verbindung zu externen Schriftanbietern hergestellt wird.',
          ]
        },
        {
          heading: 'Links zu anderen Websites',
          body: [
            'Diese Website enthält Links zu externen Websites. Wenn Sie einem solchen Link folgen, gilt die Datenschutzerklärung des jeweiligen Anbieters. Auf deren Datenverarbeitung haben wir keinen Einfluss.',
          ]
        },
        {
          heading: 'Empfänger und Übermittlungen außerhalb des EWR',
          body: [
            'Cimet Software d.o.o. hat ihren Sitz in Serbien, daher werden personenbezogene Daten, die Sie uns senden, in Serbien verarbeitet. Serbien ist nicht Teil des Europäischen Wirtschaftsraums; sein Datenschutzrecht, das ZZPL, ist eng an die DSGVO angelehnt.',
            'Wir geben personenbezogene Daten nur an Dienstleister weiter, die uns beim Betrieb dieser Website und bei der Bearbeitung von Anfragen unterstützen (Hosting und E-Mail), und nur im erforderlichen Umfang. Sie verarbeiten die Daten in unserem Auftrag auf Grundlage von Auftragsverarbeitungsverträgen. Verarbeitet ein Anbieter Daten außerhalb Serbiens oder des EWR, stellen wir ein angemessenes Schutzniveau sicher, etwa durch einen Angemessenheitsbeschluss oder Standardvertragsklauseln. Wir verkaufen keine personenbezogenen Daten.',
          ]
        },
        {
          heading: 'Automatisierte Entscheidungsfindung',
          body: [
            'Wir setzen keine automatisierte Entscheidungsfindung und kein Profiling ein.',
          ]
        },
        {
          heading: 'Ihre Rechte',
          body: [
            'Sie haben das Recht auf Auskunft über die personenbezogenen Daten, die wir über Sie gespeichert haben, auf Berichtigung oder Löschung, auf Einschränkung der Verarbeitung, auf Datenübertragbarkeit und auf Widerspruch gegen eine Verarbeitung auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Beruht eine Verarbeitung auf Ihrer Einwilligung, können Sie diese jederzeit mit Wirkung für die Zukunft widerrufen. Um Ihre Rechte auszuüben, kontaktieren Sie uns einfach über die oben genannten Angaben.',
            'Sie haben außerdem das Recht, sich bei einer Datenschutzaufsichtsbehörde zu beschweren. In Serbien ist dies der Beauftragte für Informationen von öffentlicher Bedeutung und den Schutz personenbezogener Daten (Poverenik za informacije od javnog značaja i zaštitu podataka o ličnosti), Bulevar kralja Aleksandra 15, 11000 Belgrad, www.poverenik.rs. Wenn Sie sich in der EU befinden, können Sie sich auch an die Aufsichtsbehörde des Mitgliedstaats Ihres Wohnorts, Ihres Arbeitsplatzes oder des Orts des mutmaßlichen Verstoßes wenden.',
          ]
        },
        {
          heading: 'SSL-/TLS-Verschlüsselung',
          body: [
            'Diese Website nutzt aus Sicherheitsgründen eine SSL-/TLS-Verschlüsselung, um die Übertragung von Inhalten wie Anfragen, die Sie an uns senden, zu schützen. Eine verschlüsselte Verbindung erkennen Sie am Schloss-Symbol in Ihrem Browser und daran, dass die Adresse mit https:// beginnt.',
          ]
        },
        {
          heading: 'Änderungen dieser Erklärung',
          body: [
            'Wir können diese Datenschutzerklärung anpassen, wenn sich unsere Website oder die rechtlichen Anforderungen ändern. Es gilt die jeweils auf dieser Seite veröffentlichte Fassung. Stand: 2. Dezember 2026.',
          ]
        },
      ]
    },
    back: 'Zurück zur Startseite',
  },
};
