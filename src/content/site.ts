/**
 * All website copy, flags and contact data live in this file (English) and in site.de.ts (German).
 *
 * Editing tips for non-developers:
 * - Change only the text between quotes. Keep the quotes and commas.
 * - Titles have no full stop. Body copy is one sentence with one full stop.
 * - Do not use em dashes.
 * - When you change English copy here, change the same line in site.de.ts.
 *
 * Customer rule (Nov 2026): no logos, no company names and no names of people anywhere on the site.
 * Describe customers by industry and size only, for example "Logistics company, 12 sites".
 */
import { de } from './site.de';

export const flags = {
  /**
   * Shows the "Already running at enterprise clients" section (anonymized: industry and size, no names).
   * TODO: keep false until the clients approve even the anonymized figures.
   */
  showClients: false,
  /**
   * Shows the anonymized SAMPLE cases (Pera's four cases: office, hospital, logistics, campus), labelled "Example".
   * Results and quotes are placeholders until a customer approves real ones in writing.
   */
  exampleProof: true,
};

/** Customer stories pages, menu and footer links are built when there is something to show. */
export const showStories = flags.showClients || flags.exampleProof;

export const contact = {
  name: 'Pera Jovicki',
  photo: '/images/pera-jovicki.png',
  email: 'pjovicki@cimet.rs',
  phone: '+43 664 171 88 84',
  phoneHref: '+436641718884',
};

/** Status of an integration, from Pera's integration proposal (Nov 2026). */
export type IntegrationStatus = 'available' | 'request' | 'pilot';

const en = {
  meta: {
    /** Home page title: the brand name only. Other pages read "Page | Spind". */
    title: 'Spind',
    description:
      'Spind is the smart locker for enterprise IT: employees pick up, return and swap devices around the clock, at every site, while IT sees every handover.',
    ogAlt: 'Spind, the smart locker for enterprise IT',
    homeLabel: 'Spind, home',
  },

  nav: {
    /**
     * Header menus (mega menu on desktop, accordion on mobile) and footer link groups.
     * href: "#id" is a section on the home page, "/path" is a page. Keep the subtitles short (one line in the menu).
     */
    groups: [
      {
        id: 'product',
        label: 'Product',
        columns: [
          {
            title: 'Product',
            items: [
              { label: 'Modules and sizes', text: 'Start with one, grow as you go', href: '/locker', icon: 'modules' },
              { label: 'Become a partner', text: 'Work with Spind in your region', href: '/partners', icon: 'partners' },
            ],
          },
          {
            // Software: each page has one job (application, actions, connections), security has its own anchor.
            title: 'Software',
            items: [
              { label: 'Platform', text: 'Every locker in one application', href: '/platform', icon: 'platform' },
              { label: 'Workflows', text: 'Five actions behind every handover', href: '/workflows', icon: 'workflows' },
              { label: 'Integrations', text: 'Your systems and your partners', href: '/integrations', icon: 'integrations' },
              { label: 'Security', text: 'ISO 27001, roles and audit trail', href: '/security', icon: 'security' },
            ],
          },
        ],
        feature: {
          label: 'Video',
          title: 'See Spind in action',
          text: 'A short film of a real pickup, from the request to the open drawer.',
          cta: 'Watch the video',
          // Opens the film in an overlay (VideoModal), there is no video page.
          href: '#video',
        },
      },
      {
        id: 'use-cases',
        label: 'Use cases',
        columns: [
          {
            title: 'Device lifecycle',
            items: [
              { label: 'Faulty device swap', text: 'Take the new one, leave the old', href: '/use-cases/faulty-device-swap' },
              { label: 'Temporary devices', text: 'A loan device for a project', href: '/use-cases/temporary-device' },
              { label: 'Lost device', text: 'A replacement on the same day', href: '/use-cases/lost-device' },
              { label: 'EOU rollout', text: 'Old device in, new device out', href: '/use-cases/eou-rollout' },
            ],
          },
          {
            title: 'People and sites',
            items: [
              { label: 'Onboarding', text: 'Day one starts at the locker', href: '/use-cases/onboarding' },
              { label: 'Offboarding return', text: 'Return equipment any time', href: '/use-cases/offboarding' },
              { label: 'Multi-site IT', text: 'One process for every branch', href: '/use-cases/multi-site' },
            ],
          },
        ],
        feature: {
          label: 'Business case',
          title: 'See how much IT time Spind saves',
          text: 'Put in your own numbers and see the hours your IT team gets back.',
          cta: 'Open the calculator',
          href: '/business-case',
        },
      },
    ],
    /** Plain links after the menus. Pricing was removed from the navigation (round 8). */
    links: [] as { id: string; label: string; href: string }[],
    // Customer stories are linked from the quotes section when there are stories to show (showStories).
    customers: { label: 'Customer stories', text: 'How IT teams use Spind', href: '/customers' },
    caseStudies: {
      label: 'Case studies',
      feature: {
        label: 'All stories',
        title: 'How IT teams run handovers with Spind',
        text: 'Every customer story in one place, filtered by industry.',
        cta: 'See all stories',
        href: '/customers',
      },
    },
    cta: 'Book a call',
    /** Language selector at the end of the menu. */
    languages: [
      { code: 'en', label: 'English' },
      { code: 'de', label: 'Deutsch' },
    ],
    languageLabel: 'Language',
    menu: 'Menu',
    close: 'Close menu',
    skip: 'Skip to content',
  },

  hero: {
    title: 'Devices available 24/7, without bothering the IT desk',
    intro: 'Employees request a device in the app or simply tap their badge at the locker, Spind opens the right drawer, and IT sees every handover.',
    primary: 'Book a call',
    secondary: 'See how it works',
    lockerLabel: 'Front view of a Spind locker with a master module and drawers, one drawer open',
    /** Text on the touch screen of the 3D locker in the hero. {n} is the drawer number. Keep it short. */
    screen: {
      idleTitle: 'Pick up a device',
      idleText: 'Tap your badge to start',
      start: 'Start',
      openTitle: 'Drawer {n} is open',
      openText: 'Take your device and close it',
      footer: 'Open 24/7',
    },
  },

  /** Home "Use cases": every use case as a card with its picture (sections/UseCases.astro). */
  useCasesHome: {
    title: 'One locker for every device handover',
  },

  problem: {
    title: 'Device handovers don\u2019t fit how companies work today',
    intro: '',
    cards: [
      { icon: 'waste', title: 'Talent waste', text: 'Senior people spend hours on handovers instead of working' },
      { icon: 'hybrid', title: 'Hybrid work', text: 'Employees are rarely on site when IT staff is' },
      { icon: 'sites', title: 'Many sites', text: 'Every branch expects the same service, but few have IT staff' },
      { icon: 'offhours', title: 'Off-hours', text: 'Devices break at 6 am and on weekends, not 9 to 5' },
    ],
    /**
     * Simple showcases on the grey stage of each card, one motion each, playing while on screen (scripts/problem-anim.ts);
     * they may run past the stage edges (clipped). Typical examples, not customer data.
     *  waste:    handover tickets scroll up without end.
     *  hybrid:   the employee and IT swap between office and home, never in the office together.
     *  sites:    many sites, one IT; sites light up with requests.
     *  offhours: Saturday morning clock, the service desk is closed.
     */
    vis: {
      waste: {
        tickets: [
          { title: 'Laptop swap', min: '45 min', icon: 'swap' },
          { title: 'New starter laptop', min: '50 min', icon: 'onboarding' },
          { title: 'Phone pickup', min: '30 min', icon: 'pickup' },
          { title: 'Laptop return', min: '40 min', icon: 'return' },
          { title: 'Loan device', min: '35 min', icon: 'validity' },
        ],
      },
      hybrid: { office: 'Office', home: 'Home', employee: 'Employee', it: 'IT' },
      sites: { it: 'IT' },
      offhours: { day: 'Saturday', time: '06:12', closed: 'Service desk closed' },
    },
  },

  /** Drawer label strips (mono caps above each section), by section id. */
  sectionLabels: {
    'use-cases': 'Use cases',
    partners: 'Partner programme',
    problem: 'The problem',
    'how-it-works': 'How it works',
    modules: 'Modules and sizes',
    workflows: 'Use cases',
    compare: 'Today vs Spind',
    platform: 'Platform',
    integrations: 'Integrations',
    clients: 'Clients',
    quotes: 'Customers',
    pricing: 'Pricing',
    'go-live': 'Rollout',
    faq: 'Frequently asked questions',
    'integration-faq': 'Frequently asked questions',
    video: 'Video',
    service: 'Service',
    flow: 'How it works',
    more: 'More use cases',
    glance: 'At a glance',
    situation: 'The problem',
    log: 'Activity log',
    benefits: 'What changes',
    connects: 'Integrations',
    proof: 'Customers',
    'uc-faq': 'Frequently asked questions',
    map: 'Architecture',
    systems: 'Systems',
    services: 'Services',
    levels: 'Partner access',
    security: 'Security',
    anatomy: 'How a handover runs',
    actions: 'Actions',
    roles: 'Roles',
    hardware: 'Hardware',
    'site-needs': 'On site',
    'workflow-faq': 'Frequently asked questions',
    'platform-faq': 'Frequently asked questions',
    'locker-faq': 'Frequently asked questions',
    'product-more': 'Product',
    contact: 'Contact',
    'business-case': 'Business case',
    stories: 'Customer stories',
    cta: 'Next step',
    features: 'Features',
  } as Record<string, string>,

  how: {
    title: 'From request to device in 4 steps',
    intro: '',
    /** One card per step. key: picture file public/images/how/<key>.jpg; shot: what the picture shows (placeholder text and alt). */
    steps: [
      { key: 'request', role: 'Employee', title: 'Request', text: 'The employee asks in the app or in their work chat, or simply walks up to the locker.', shot: 'An employee requesting a replacement laptop on their phone' },
      { key: 'identify', role: 'Employee', title: 'Identify', text: 'They tap their RFID badge, or scan the QR code or enter the PIN from the request.', shot: 'An employee tapping a company badge on the locker' },
      { key: 'open', role: 'Spind', title: 'Open', text: 'Spind opens the right drawer: they take the new device and leave the old one.', shot: 'An open, blue-lit drawer with a laptop inside' },
      { key: 'tracked', role: 'IT', title: 'Tracked', text: 'Every action is logged with person, device, drawer and time, so IT sees each handover.', shot: 'IT checking the handover log on a laptop' },
    ],
    photoPlaceholder: 'Photo to come',
    lockerLabel: 'Spind locker showing the current step: request, identify, open drawer or logged',
    /** Locker screen per step. Keep each under 18 characters. */
    screen: { request: 'New request', code: 'Badge, QR or PIN', open: 'Drawer 08 open', logged: 'Logged' },
    /** Smaller line under the title on the screen, per step. */
    screenSub: { request: 'Swap a faulty device', code: 'Tap your badge or scan the code', open: 'Take the new one, leave the old one', logged: 'Swap saved for IT' },
    drawerLabel: 'Drawer',
  },

  modules: {
    title: 'Built with respect to industry standards',
    intro: '',
    labels: { master: 'Otto', s24: 'Lotte', n8: 'Bruno', m124: 'Greta' },
    height: '850 MM',
    lockerLabel: 'Spind modules side by side: Otto, Lotte, Bruno and Greta, 850 mm high',
    fitTitle: 'Drawer size example',
    fit: [
      // Two reference devices: the largest common phone and laptop sizes.
      { device: 'iPhone 17 Pro Max', size: '163 × 78 × 9', opening: '175 × 90', result: '12 mm spare left', drawer: 'small', draw: { w: 175, h: 90, dw: 163, dh: 9 } },
      { device: 'MacBook Pro 16″', size: '356 × 248 × 17', opening: '500 × 90', result: '144 mm spare left', drawer: 'wide', draw: { w: 500, h: 90, dw: 356, dh: 17 } },
    ],
    fitHead: { size: 'Size (mm)', opening: 'Opening W × H (mm)' },
    /** Front view drawn in the 'Drawer size example' tile when a drawer on the locker (or a device card) is hovered, in mm. */
    fitHint: 'Hover a drawer to see what fits in it',
  },

  /** "Today vs Spind" comparison (Compare.astro, Workflows page). */
  workflows: {
    compareTitle: 'What changes with Spind',
    today: 'Today',
    withLead: 'With',
    withBrand: 'Spind',
    compare: [
      ['Write a ticket', 'Request in the app, or tap your badge at the locker'],
      ['Wait for an appointment', 'Pick up any time, 24/7'],
      ['Handover by IT staff', 'No IT person on site'],
      ['Chase the old device', 'Old device goes back in the drawer'],
      ['A different process per site', 'One process for every branch'],
    ],
  },

  platform: {
    title: 'Every site in one overview',
    intro: '',
    features: [
      { key: 'status', title: 'Live status', text: "Track every locker's availability" },
      { key: 'capacity', title: 'Capacity', text: 'What you can do with the space you have' },
      { key: 'requests', title: 'Requests', text: 'Pending, done, cancelled or expired' },
      { key: 'expiry', title: 'Code expiry', text: 'Choose how long codes stay valid' },
      { key: 'log', title: 'Activity log', text: 'Every fill, pickup and return, per locker' },
      { key: 'maps', title: 'Maps', text: 'Find any locker by branch, location or serial' },
    ],
    mockLabel: 'Our application: locker overview and recent requests',
    /**
     * Platform "What IT sees": each feature opens a small view of our application (sections/Features.astro).
     * Sample data only. Times in the body text style.
     */
    snaps: {
      status: { title: 'Lobby, building A', legend: ['Free', 'In use', 'Reserved'] },
      capacity: { title: 'Capacity', rows: [['Otto', 7, 10], ['Lotte', 19, 24], ['Bruno', 3, 8]] as [string, number, number][], note: '29 of 42 drawers in use' },
      requests: { title: 'Requests', rows: [['Swap, laptop', 'Pending'], ['Pickup, phone', 'Done'], ['Loan, laptop', 'Done'], ['Return, headset', 'Expired'], ['Pickup, tablet', 'Cancelled']] as [string, string][] },
      expiry: { title: 'Pickup code', code: '4821', validFor: 'Valid for', options: ['24 h', '48 h', '7 days'], picked: 1, until: 'Expires Thu 18:00' },
      log: { title: 'Activity log', rows: [['Mon 08:12', 'Laptop picked up', 'Drawer 04'], ['Mon 08:13', 'Old laptop returned', 'Drawer 04'], ['Mon 11:40', 'Drawers filled', 'Field partner'], ['Tue 07:05', 'Phone swapped', 'Drawer 09']] as [string, string, string][] },
      maps: { search: 'Search branch or serial', pins: ['Headquarters', 'Branch Graz', 'Warehouse Linz'] },
    },
  },

  /** Status pills on integration cards. */
  status: { available: 'Available', request: 'On request', pilot: 'Pilot' } as Record<IntegrationStatus, string>,

  // Home page integrations. Statuses follow Pera's integration proposal (Nov 2026).
  // TODO (Pera): every "request" entry was marked "to be confirmed"; confirm it before launch or remove it.
  integrations: {
    title: 'Connected to the tools you already run',
    intro: '',
    hubTitle: 'Every handover lands in your systems',
    readFull: 'Read full',
    lissaHref: '/integrations',
    hubText: 'Spind connects to your sign-in, your MDM, your asset records and your service desk, so every handover updates them on its own.',
    items: [
      { key: 'lissa', title: 'LISSA Asset', text: 'Every device in a drawer is an asset with its full history.', logo: true, status: 'available' as IntegrationStatus },
      { key: 'access', title: 'Badge, QR or PIN', text: 'Employees open drawers with their RFID badge, a QR code or a PIN.', status: 'available' as IntegrationStatus },
      { key: 'endpoint', title: 'Endpoint management', text: 'Devices are enrolled and secured through your MDM.', status: 'available' as IntegrationStatus },
      { key: 'service', title: 'Field service', text: 'Our partner collects faulty devices and places new ones.', status: 'available' as IntegrationStatus },
      { key: 'teams', title: 'Chat apps', text: 'Employees ask in chat and receive a pickup code.', status: 'request' as IntegrationStatus },
      { key: 'servicedesk', title: 'Your service desk', text: 'Kept informed without a ticket, with CMDB sync.', status: 'request' as IntegrationStatus },
    ],
    note: 'Need a specific system? We connect it during the Connect phase of your rollout.',
    more: 'See all integrations',
  },

  /**
   * Product pages (Product menu). Each page has one job and none repeats a home page section:
   * - Locker: the hardware (modules, what is on board, what the site needs).
   * - Platform: our application (overview, features, who sees what, security).
   * - Workflows: the five actions every handover is built from, and which use case uses which.
   * - Integrations: how your systems and your partners connect.
   * Every product page ends the same way: questions, next step, "More of the product".
   */
  productMore: { title: 'More of the product' },

  platformPage: {
    label: 'Platform',
    title: 'Every locker, request and device in one application',
    intro: 'IT creates requests, follows every handover and sees the stock of every locker, in the application that runs behind every Spind.',
    meta: 'Our application for every Spind locker: live status, capacity, requests, code expiry, activity log, maps, roles and enterprise security.',
    primary: 'Book a demo',
    secondary: 'Calculate your business case',
    featuresTitle: 'What IT sees in our application',
    /** Who sees what. "examples" is the small blue line: what each role works with. */
    rolesTitle: 'Everyone sees only their own work',
    /** Roles spotlight (Spotlight.astro): one card per role, what it sees and what it opens. */
    rolesSees: 'Sees',
    rolesOpens: 'Opens',
    rolesPrev: 'Previous role',
    rolesNext: 'Next role',
    photoPlaceholder: 'Photo to come',
    roles: [
      { key: 'roles', title: 'Employees', examples: 'Badge, QR code or PIN', text: 'Request a device in the app, in their chat app or at the locker, and open only the drawer meant for them.', sees: 'Their own requests', opens: 'Only the drawer meant for them', link: { label: 'How a pickup works', href: '/locker#how-it-works' }, photo: 'An employee picking up a laptop from an open, blue-lit drawer', img: '/images/roles/employee.jpg' },
      { key: 'lissa', title: 'IT team', examples: 'Our application', text: 'Creates requests, sets how long codes stay valid and follows every locker, site and handover.', sees: 'Every locker, site and handover', opens: 'Any drawer, through a request', link: { label: 'What IT sees', href: '#features' }, photo: 'An IT colleague with a tablet checking the locker', img: '/images/partners/filling.jpg' },
      { key: 'partner', title: 'Service partners', examples: 'Badge, code or login', text: 'See only their own sites, requests and history, and open only the drawers of their requests.', sees: 'Their own sites, requests and history', opens: 'Only the drawers of their requests', link: { label: 'How partners get access', href: '/integrations#levels' }, photo: 'A service partner opening a drawer with a badge', img: '/images/partners/partner.jpg' },
      // TODO (Pera): tenant separation is the core of the campus case; confirm it explicitly before launch.
      { key: 'tenant', title: 'Companies on a shared site', examples: 'Tenant separation', text: 'Each company sees only its own drawers, permissions and devices, even in one shared lobby.', sees: 'Only their company’s drawers and devices', opens: 'Only their own drawers, in a shared lobby', link: { label: 'Security and tenant separation', href: '/security' }, photo: 'Employees of two companies using one locker in a shared lobby', img: '/images/roles/tenant.jpg' },
    ],
    faqTitle: 'Questions about the platform',
    faq: [
      { q: 'Can we prove who had which device and when?', a: 'Yes, every fill, pickup, return and swap is logged with person, device, drawer and time.' },
      { q: 'Can a service partner see our other sites?', a: 'No, a partner sees only its own sites, requests and history, and opens only the drawers of its requests.' },
      { q: 'Do we need a separate asset tool?', a: 'No, LISSA Asset is included, so every device in a drawer is an asset with its full history.' },
      { q: 'Can we find a locker by site or serial number?', a: 'Yes, the map finds any locker by branch, location or serial number, with its live status and capacity.' },
    ],
    ctaTitle: 'See our application with your own sites',
    ctaText: 'In a short demo we walk you through requests, statuses and the activity log, with your sites and devices as the example.',
    cta: 'Book a demo',
  },

  /** Security page (/security): copy-only hero, the security band, questions, next step. Linked from the Product menu. */
  securityPage: {
    label: 'Security',
    meta: 'Spind security: ISO 27001 certified information security management, a full audit trail, roles and permissions, tenant separation and data in the EU.',
    title: 'Every handover secured, logged and in the EU',
    intro: 'Our information security management is ISO 27001 certified, every fill, pickup, return and swap is logged, and each role and each company sees only what is theirs.',
    primary: 'Book a call',
    secondary: 'Calculate your business case',
    securityTitle: 'Built for enterprise security reviews',
    security: [
      { key: 'iso', title: 'ISO 27001 certified', text: 'Our information security management is certified to ISO 27001 by TÜV Austria.' },
      { key: 'log', title: 'Full audit trail', text: 'Every fill, pickup, return and swap is logged with person, device, drawer and time.' },
      { key: 'roles', title: 'Roles and permissions', text: 'IT, partners and site staff only see and do what their role allows.' },
      // TODO (Pera): tenant separation is the core of the campus case; confirm it explicitly before launch.
      { key: 'tenant', title: 'Tenant separation', text: 'On a shared site, each company sees only its own drawers, permissions and devices.' },
      { key: 'eu', title: 'Data in the EU', text: 'Hosting and processing in the EU, in line with GDPR.' },
      { key: 'shield', title: 'Security review support', text: 'We answer your questionnaire and join the call with your security team.' },
    ],
    faqTitle: 'Security questions',
    faq: [
      { q: 'Where is our data stored?', a: 'In the EU, in line with GDPR, and our information security management is ISO 27001 certified by TÜV Austria.' },
      { q: 'Can several companies share one locker?', a: 'Yes, with tenant separation each company sees only its own drawers, permissions and devices.' },
      { q: 'Who can see and open what?', a: 'Each role sees and opens only what it allows: employees the drawer meant for them, service partners the drawers of their own requests, and IT any drawer, through a request.' },
      { q: 'What is recorded for each handover?', a: 'The person, the device and its serial number, the locker and drawer, and the date and time.' },
      { q: 'Will you help with our security review?', a: 'Yes, we answer your security questionnaire and join the call with your security team.' },
    ],
    ctaTitle: 'Bring your security questionnaire',
    ctaText: 'Send us your questionnaire or book a short call with your security team. We walk you through the certification, the audit trail, roles and where your data is stored.',
    cta: 'Book a call',
  },

  /** The locker itself, technically: modules, what is on board, what the site needs. Modular: start with one module and grow. */
  lockerPage: {
    label: 'Locker',
    title: 'Build your own Spind, one module at a time',
    intro: 'Start with one module and add more as you grow: Otto, Lotte, Bruno and Greta are 850 mm high and combine into one locker for phones, laptops and accessories.',
    meta: 'The modular Spind locker: start with one module and grow. Otto holds the screen, Lotte has 24 small drawers, Bruno 8 wide drawers and Greta both, all 850 mm high.',
    primary: 'Book a call',
    secondary: 'Calculate your business case',
    visualLabel: 'Spind locker with the Otto screen module and Lotte drawer module',
    hardwareTitle: 'What every Spind has on board',
    /** Shown in place of a photo until public/images/locker/<key>.jpg exists. */
    photoPlaceholder: 'Photo to come',
    hardware: [
      { key: 'screen', title: 'Touch screen', examples: 'On Otto', text: 'Guides every pickup, return and swap step by step, and takes the PIN when there is no badge.', photo: 'Close-up of Otto’s touch screen guiding a pickup' },
      { key: 'badge', title: 'Badge reader', examples: 'RFID', text: 'Reads the company badge your employees already carry, so most handovers need nothing else.', photo: 'An employee tapping a company badge on the reader' },
      { key: 'qr', title: 'QR scanner', examples: 'From the app or a message', text: 'Scans the code an employee or a new hire receives with the request.', photo: 'A phone with a QR code held up to the scanner' },
    ],
    siteTitle: 'What your site needs',
    site: [
      { label: 'Space', title: 'A spot people pass every day', text: 'Room for the modules you choose, all 850 mm high.' },
      { label: 'Connection', title: 'Power and network', text: 'We check both with you at the chosen spot before the delivery date.' },
      { label: 'Installation', title: 'Installed for you', text: 'Our field partner installs Spind and runs the first handovers with you.' },
      { label: 'Service', title: 'Maintained for you', text: 'Our field partner maintains the lockers, and fills them unless your own IT does.' },
    ],
    faqTitle: 'Questions about the locker',
    // TODO (Pera): confirm the monitor option (larger items) before launch.
    faq: [
      { q: 'Which devices fit in the drawers?', a: 'Smartphones, tablets, laptops and accessories such as headsets or scanners: small drawers open 175 × 90 mm, wide drawers 500 × 90 mm, enough for a 16″ laptop.' },
      { q: 'Can the locker hold larger items such as monitors?', a: 'Tell us what you hand out, and we check with you which setup fits larger items such as monitors.' },
      { q: 'How many drawers does a module have?', a: 'Lotte has 24 small drawers, Bruno 8 wide ones and Greta a mix of both, and every Spind starts with Otto, the module with the touch screen.' },
      { q: 'Can we add modules later?', a: 'Yes, every Spind starts with Otto, and you add Lotte, Bruno or Greta whenever you need more drawers.' },
      { q: 'Can we fill and empty the locker ourselves?', a: 'Yes, your own IT team can fill and empty it for a lower price, or our field partner does it for you.' },
      { q: 'What does the locker need on site?', a: 'A spot employees pass every day, with power and network, which we check with you before delivery.' },
    ],
    ctaTitle: 'Plan the locker for your site',
    ctaText: 'Start with one module at one site, then add modules and sites as you need them. Tell us which devices you hand out and we suggest the first setup.',
    cta: 'Book a call',
  },
  /**
   * Workflows: the mechanics behind every use case. Every handover runs through the same four steps (anatomy, same
   * names as How it works on the home page) and uses one or more of five actions (matrix: which use case uses which).
   */
  workflowsPage: {
    label: 'Workflows',
    title: 'Five actions run every handover',
    intro: 'Employees pick up, return and swap, IT and partners fill and empty, and each action is a request with a code, a drawer and a record.',
    meta: 'How Spind handovers work: requests from the app, chat apps, the locker or IT, badge, QR or PIN access, five actions and a full record, for every use case.',
    primary: 'Book a call',
    secondary: 'Calculate your business case',
    anatomyTitle: 'Every handover runs through the same four steps',
    /** One tile per step: options (icon key, label, who or a status pill), an optional note and the request statuses. */
    anatomy: [
      {
        step: 'Request',
        title: 'Starts where people already are',
        items: [
          { icon: 'app', label: 'In the app', who: 'Employee' },
          { icon: 'teams', label: 'In a chat app', who: '' },
          { icon: 'access', label: 'At the locker, with a badge tap', who: 'Employee' },
          { icon: 'lissa', label: 'In our application', who: 'IT' },
          { icon: 'hr', label: 'From your HR system', who: '' },
        ],
        note: '',
      },
      {
        step: 'Identify',
        title: 'Opens with what they already carry',
        items: [
          { icon: 'access', label: 'RFID company badge', who: '' },
          { icon: 'qr', label: 'QR code from the request', who: '' },
          { icon: 'pin', label: 'PIN for one request', who: '' },
          { icon: 'validity', label: 'IT sets how long each code stays valid', who: '' },
        ],
        note: '',
      },
      {
        step: 'Open',
        title: 'The right drawer opens for one action',
        items: [
          { icon: 'pickup', label: 'Pick up', who: 'Employee' },
          { icon: 'return', label: 'Return', who: 'Employee' },
          { icon: 'swap', label: 'Swap', who: 'Employee' },
          { icon: 'fill', label: 'Fill', who: 'IT or partner' },
          { icon: 'empty', label: 'Empty', who: 'IT or partner' },
        ],
        note: '',
      },
      {
        step: 'Tracked',
        title: 'Every action goes on record',
        items: [
          { icon: 'check', label: 'Person', who: '' },
          { icon: 'check', label: 'Device and serial number', who: '' },
          { icon: 'check', label: 'Locker and drawer', who: '' },
          { icon: 'check', label: 'Date and time', who: '' },
        ],
        note: '',
      },
    ],
    actionsTitle: 'Five actions cover every use case',
    actionsHead: 'Use case',
    actionHead: 'Action',
    whoHead: 'Who does it',
    textHead: 'What it does',
    casesHead: 'Used in',
    /** Rows under "Who does it"; each action lists its roles in `by`. */
    actionRoles: [{ key: 'employee', label: 'Employee' }, { key: 'it', label: 'IT' }, { key: 'partner', label: 'Partner' }],
    actions: [
      { key: 'pickup', by: ['employee'], title: 'Pick up', who: 'Employee', text: 'Takes the device waiting in the drawer.' },
      { key: 'return', by: ['employee'], title: 'Return', who: 'Employee', text: 'Puts a device back into an empty drawer.' },
      { key: 'swap', by: ['employee'], title: 'Swap', who: 'Employee', text: 'Takes the new device and leaves the old one.' },
      { key: 'fill', by: ['it', 'partner'], title: 'Fill', who: 'IT or partner', text: 'Loads devices into drawers for open requests.' },
      { key: 'empty', by: ['it', 'partner'], title: 'Empty', who: 'IT or partner', text: 'Collects returned and faulty devices.' },
    ],
    /** Which actions each use case uses (keys from actions, slugs from solutions.items), from the use case steps. */
    matrix: {
      'faulty-device-swap': ['swap', 'fill', 'empty'],
      'temporary-device': ['pickup', 'return', 'fill'],
      'lost-device': ['pickup', 'fill'],
      'eou-rollout': ['swap', 'fill', 'empty'],
      onboarding: ['pickup', 'fill'],
      offboarding: ['return', 'empty'],
      'multi-site': ['pickup', 'return', 'swap', 'fill', 'empty'],
    } as Record<string, string[]>,
    used: 'Used',
    notUsed: 'Not used',
    faqTitle: 'Questions about workflows',
    // TODO (Pera): the chat logos rotate Teams, Slack, Stackfield and WhatsApp (his ask); confirm all four are offered before launch.
    faq: [
      { q: 'Where can employees start a request?', a: 'In the app, in the chat app they already use, or with their badge at the locker, while IT starts requests in our application.' },
      { q: 'Do employees need the app?', a: 'No, they can simply tap their badge at the locker, and Spind opens the drawer meant for them.' },
      { q: 'How long does a pickup code stay valid?', a: 'As long as IT sets for each request, and a code that runs out shows as expired in our application.' },
      { q: 'Can someone else pick up or return a device?', a: 'Yes, IT can send the code to a manager or colleague, and the log shows who opened which drawer.' },
      { q: 'Can employees use the locker at night and on weekends?', a: 'Yes, pickup, return and swap work 24/7, while filling and emptying run on a fixed schedule so nothing runs out.' },
      { q: 'What happens when a locker runs low?', a: 'Our application shows how many devices each locker has left, so it is filled before it runs empty.' },
    ],
    ctaTitle: 'Map your handovers with us',
    ctaText: 'Tell us which devices change hands at which sites, and we show you which actions and use cases your first locker needs.',
    cta: 'Book a call',
  },

  /**
   * Integrations page. Two kinds of integration, kept apart on purpose:
   * - systems: software that exchanges data with our application (MDM, ITSM, identity, HR, chat apps, AI, badges).
   * - services: people and companies who physically handle devices at the locker (field service, couriers,
   *   suppliers, repair, your own IT). They need no software of their own: see levels (badge or code, our
   *   application, system to system). REST API and webhooks are the third level, not a headline feature.
   * Statuses from Pera's integration proposal (Nov 2026): available, request (to be confirmed) or pilot (proposal).
   * TODO (Pera): confirm every "request" entry, the partner levels and the service partner types before launch.
   */
  integrationsPage: {
    meta: 'How Spind connects to your systems, from MDM and ITSM to identity and HR, and works with the partners who handle your devices.',
    label: 'Integrations',
    title: 'Spind works with your systems and your partners',
    intro: 'Your software shares data with our application, and the people who handle your devices, from field service to couriers, get their own access to the lockers, with or without software of their own.',
    primary: 'Talk to our integration team',
    secondary: 'Calculate your business case',
    /** Small blue line on integration tiles on the use case pages. */
    kindSystem: 'Your system',
    kindService: 'Service partner',
    /**
     * "How it fits together": one diagram instead of an overview plus a map. Two lanes, kept apart: systems exchange
     * data with our application, partners work at the lockers. Our application runs the lockers at every site.
     */
    mapTitle: 'How it fits together',
    mapLanes: [
      {
        key: 'systems',
        label: 'Systems',
        kind: 'Software',
        title: 'Your systems',
        text: 'Exchange data with our application, so nobody types a request twice.',
        chips: ['endpoint', 'servicedesk', 'sso', 'hr', 'teams'],
      },
      {
        key: 'services',
        label: 'Services',
        kind: 'People',
        title: 'Your partners',
        text: 'Fill, empty and collect at the locker, each with a role that shows only their own work.',
        chips: ['service', 'partner', 'logistics', 'supplier'],
      },
    ],
    /** Labels on the three connections of the diagram. */
    mapData: 'Exchange data',
    mapAccess: 'Work at the locker',
    mapRun: 'Requests, roles and log',
    mapHub: 'Our application',
    mapHubText: 'Asset records, requests, roles and the full audit trail',
    mapRight: 'Spind lockers',
    mapRightText: 'Employees open drawers with a badge, QR code or PIN.',
    sites: ['Headquarters', 'Branch offices', 'Warehouses'],
    /** Systems are shown by rollout stage (stages below): what works from day one, then what follows. */
    systemsTitle: 'Systems we connect, in three stages',
    /** Software only. "short" is the name on the diagram chips. "stage" is the rollout stage it belongs to. */
    systems: [
      { key: 'lissa', stage: 1, title: 'LISSA Asset', short: 'LISSA Asset', examples: 'Included: asset management', text: 'Every device in a drawer is an asset with its full history.', logo: true, status: 'available' as IntegrationStatus },
      { key: 'access', stage: 1, title: 'Badges and access', short: 'Badges', examples: 'Your RFID badges, QR code or PIN', text: 'Employees open drawers with the badge they already carry, or with a QR code or PIN.', status: 'available' as IntegrationStatus },
      { key: 'endpoint', stage: 1, title: 'MDM and endpoints', short: 'MDM', examples: 'e.g. Microsoft Intune, Jamf', text: 'Devices are enrolled and secured through your MDM before and after the drawer.', status: 'available' as IntegrationStatus },
      { key: 'sso', stage: 2, title: 'Identity and SSO', short: 'Identity and SSO', examples: 'e.g. Microsoft Entra ID, Okta', text: 'Access with the corporate identity, permissions per employee.', status: 'pilot' as IntegrationStatus },
      { key: 'hr', stage: 2, title: 'HR systems', short: 'HR system', examples: 'e.g. SAP SuccessFactors, Workday', text: 'Joiners and leavers set locker permissions automatically.', status: 'pilot' as IntegrationStatus },
      { key: 'servicedesk', stage: 2, title: 'ITSM and service desk', short: 'Service desk', examples: 'e.g. ServiceNow', text: 'Informed without a ticket, with CMDB sync instead of double maintenance.', status: 'request' as IntegrationStatus },
      { key: 'teams', stage: 3, title: 'Chat apps', short: 'Chat apps', examples: 'LISSA agent', text: 'Employees ask in chat and receive a pickup code.', status: 'request' as IntegrationStatus },
      { key: 'ai', stage: 3, title: 'AI assistants', short: 'AI assistants', examples: 'MCP server', text: 'Assistants trigger actions, like a replacement for drawer 4.', status: 'pilot' as IntegrationStatus },
    ],
    /** Rollout stages from Pera's integration proposal: the head tile of each row of systems. */
    stages: [
      { label: 'Stage 1', title: 'Ready from day one', text: 'Asset records, badge access and your MDM work as soon as the first locker is live.' },
      { label: 'Stage 2', title: 'Run from your own systems', text: 'Identity, HR and your service desk set permissions and requests automatically.' },
      { label: 'Stage 3', title: 'Where employees already work', text: 'Chat apps and AI assistants start requests by chat or voice.' },
    ],
    /** Small dark band after the stages. */
    notListed: { label: 'Other systems', title: 'Your system is not listed?', text: 'Most likely we can still connect it through our REST API or webhooks, and we check it in the first workshop.', cta: 'Ask our integration team' },
    servicesTitle: 'Partners who work at your lockers',
    photoPlaceholder: 'Photo to come',
    /**
     * People and companies at the locker, shown one at a time beside a photo (auto-switching every few seconds).
     * "photo" describes the shot for the placeholder; drop the real photo in public/images/partners/<key>.jpg.
     */
    services: [
      { key: 'service', title: 'Spind field service', short: 'Our field service', examples: 'Our partner network', text: 'Fills the drawers, collects faulty and returned devices and maintains the lockers.', photo: 'Our technician loading new laptops into Spind drawers' },
      { key: 'partner', title: 'Your service partner', short: 'Your service partner', examples: 'e.g. your IT field service company', text: 'Keeps working for you, now at the locker with its own role, so your contracts stay as they are.', photo: 'A service partner technician opening a drawer with a badge' },
      { key: 'logistics', title: 'Logistics and couriers', short: 'Couriers', examples: 'e.g. your parcel or courier service', text: 'Deliver devices straight into a drawer and pick up returns, without a stop at reception.', photo: 'A courier bringing a trolley of boxed devices to the locker' },
      { key: 'supplier', title: 'Suppliers and staging', short: 'Suppliers', examples: 'e.g. your device supplier or leasing partner', text: 'Load staged, ready-to-use devices into the drawers, so they skip the detour via headquarters.', photo: 'A supplier loading staged laptops from a trolley into a drawer' },
      { key: 'repair', title: 'Repair and refurbishment', short: 'Repair', examples: 'e.g. your repair or recycling partner', text: 'Collect faulty and end-of-use devices, wipe them and send them back to the pool.', photo: 'A technician taking a faulty laptop out of a drawer and into a crate' },
      { key: 'filling', title: 'Your own IT and site staff', short: 'Your IT', examples: 'Filling model', text: 'Fill and empty the lockers yourselves for a lower price, with the same requests and log.', photo: 'An IT colleague filling the locker with a tablet in hand' },
    ],
    levelsTitle: 'Every partner can work with Spind, with or without software',
    levels: [
      { key: 'access', label: 'Level 1', title: 'A badge or a code', text: 'IT creates a fill or pickup request, the partner opens exactly those drawers with a badge, QR code or PIN, and every step is logged.',  },
      { key: 'lissa', label: 'Level 2', title: 'A login to our application', text: 'The partner signs in and sees only its own sites, requests and history, nothing else.',  },
      { key: 'api', label: 'Level 3', title: 'System to system', text: 'If the partner runs its own dispatch or ticket system, requests and status updates flow through our REST API and webhooks.',  },
    ],
    partnerTitle: 'We are looking for partners worldwide',
    partnerTypes: [
      { title: 'Field service partner', text: 'Fills, empties and maintains the lockers on site.' },
      { title: 'Reseller', text: 'Offers Spind to its own clients and supports them locally.' },
      { title: 'Service partner', text: 'Handles IT services for our clients\u2019 devices on site.' },
      { title: 'Staging partner', text: 'Prepares devices so they arrive ready to use.' },
      { title: 'Erase partner', text: 'Wipes returned devices with certified data erasure.' },
      { title: 'Logistics partner', text: 'Moves devices between suppliers, sites and lockers.' },
    ],
    partnerBand: 'One of these is your business? Tell us about it in a short form.',
    partnerCta: 'Apply as a partner',
    faqTitle: 'Integration questions',
    faq: [
      { q: 'Do we need to replace any of our systems?', a: 'No, your MDM, service desk and identity provider stay where they are and Spind connects to them.' },
      { q: 'Our service partner has no software. Can they still work with Spind?', a: 'Yes, they get a role and open the drawers of each request with a badge, QR code or PIN, so a phone is all they need.' },
      { q: 'Do we have to switch to your field service?', a: 'No, keep your own partner, use ours, or fill the lockers with your own IT team for a lower price.' },
      { q: 'Who builds the integration?', a: 'We do, together with your IT team: the basics in week 2 of the rollout, identity, HR and ITSM in a second stage.' },
      { q: 'Our system is not on the list. Can you still connect it?', a: 'Most likely yes, through the REST API or webhooks. We check it in the first workshop.' },
      { q: 'Can one integration serve all our sites?', a: 'Yes, the connection runs through our application, so every new locker and site uses it from day one.' },
    ],
    ctaTitle: 'Map your partner systems with us',
    ctaText: 'Bring your system list and the partners who handle your devices to a short call. We show you where Spind plugs in and what the first site needs.',
    cta: 'Book a call',
  },

  service: {
    title: 'You never touch the locker',
    intro: '',
    lifecycleTitle: 'Supports the full device lifecycle',
    lifecycle: [
      { title: 'Pool', text: 'New devices in stock' },
      { title: 'Spind', text: 'Loaded by our field partner' },
      { title: 'Employee', text: 'Picked up with badge, QR or PIN' },
      { title: 'Return', text: 'Faulty device returned' },
      { title: 'Refurbish', text: 'Wiped, back to the pool' },
    ],
    lifecycleFooter: 'Every step tracked and audit-proof',
  },

  /** Anonymized: industry and size only, never a name. */
  clients: {
    title: 'Already running at enterprise clients',
    items: [
      { name: 'Public transport operator', count: 19500, suffix: '+ employees' },
      { name: 'Municipal utility', count: 17000, suffix: '+ employees' },
    ],
  },

  businessCase: {
    title: 'See how much money Spind saves',
    intro: 'Enter your sites, handovers and the hourly cost of your IT staff to see your monthly savings, based on your figures rather than ours.',
    inputsTitle: 'Your numbers',
    inputs: {
      lockers: { label: 'Lockers', hint: 'One Spind per site', min: 1, max: 50, step: 1, value: 1 },
      handovers: { label: 'Handovers per locker per month', hint: 'Pickups, returns and swaps', min: 5, max: 300, step: 5, value: 40 },
      minutesToday: { label: 'IT minutes per handover today', hint: 'Booking, waiting, walking and paperwork', min: 5, max: 120, step: 5, value: 30 },
      hourlyCost: { label: 'IT staff cost per hour (€)', hint: 'Starting hourly rate of an IT professional', min: 20, max: 150, step: 5, value: 45 },
    },
    /** IT minutes per handover with Spind (approving and following the request). Fixed, not a slider. */
    minutesSpind: 10,
    resultTitle: 'Per month',
    today: 'IT cost today',
    withSpind: 'IT cost with Spind',
    withSpindHint: '10 IT minutes per handover',
    handovers: 'Handovers per month',
    difference: 'Saved every month',
    positive: 'IT hours back for real IT work',
    hoursUnit: 'h',
    currency: '€',
    note: 'Estimate from your inputs, your offer is tailored to your sites and devices after a short call.',
    cta: 'Check it with us',
  },

  /**
   * Use case pages. Every page tells the same story in the same order (see src/pages/use-cases/[slug].astro):
   * facts (at a glance), situation (a typical day today and who pays for it), steps (who does what), log (what IT
   * sees), benefits (for IT and for employees), connects (keys from integrationsPage.systems and .services),
   * faq, cta. Scenes and log entries are typical examples, not customer data.
   */
  solutions: {
    breadcrumb: 'Use cases',
    primary: 'Book a call',
    secondary: 'Calculate your business case',
    /** "At a glance" strip under the hero. */
    facts: { who: 'For', devices: 'Devices', start: 'Starts with', where: 'Where' },
    /** Label on the dark story card in "The problem". */
    sceneLabel: 'A typical day today',
    /** Who pays for the problem (pain cards). */
    who: { employee: 'Employee', it: 'IT team', company: 'Company' } as Record<string, string>,
    /** Who does a step (How it works). */
    roles: { employee: 'Employee', it: 'IT', spind: 'Spind', partner: 'Partner' } as Record<string, string>,
    flowTitle: 'Our framework',
    logHead: 'Activity log',
    logFieldsLabel: 'Recorded every time',
    logFields: ['Person', 'Device and serial number', 'Locker and drawer', 'Date and time'],
    benefitsTitle: 'What changes with Spind',
    /** "What changes": the two sides of every row, today (red cross) and with Spind (green check). */
    benefitsToday: 'Today',
    benefitsSpind: 'With Spind',
    connectsTitle: 'What it connects to',
    connectsLink: 'See all integrations',
    faqTitle: 'Questions about this use case',
    moreTitle: 'More use cases',
    /** Inline banner after "How it works" (ExpertBanner.astro): Pera's photo, a short pitch and the call CTA. */
    expert: {
      label: 'Talk to an expert',
      title: 'Plan this use case with Pera',
      text: 'In a short call we map your sites, devices and partners, and show how it runs at your lockers.',
    },
    visualLabel: 'with a Spind locker',
    items: [
      {
        slug: 'faulty-device-swap',
        title: 'Faulty device swap',
        heroTitle: 'A broken laptop shouldn’t cost a working day',
        intro: 'Employees request a swap in the app or simply tap their badge at the locker, take the replacement and leave the faulty device in the drawer, the same day and without waiting for IT.',
        facts: {
          who: 'Every employee whose device fails',
          devices: 'Laptops, phones, headsets and scanners',
          start: 'A request in the app or a badge tap',
          where: 'Every site with a Spind, 24/7',
        },
        situation: {
          title: 'One broken laptop, two lost days',
          scene: 'Monday, 7:40, an hour before the first customer call, a sales manager’s laptop won’t start. The ticket gets an answer before lunch with a handover slot on Wednesday at headquarters, so until then the work happens on a phone.',
          pains: [
            { who: 'employee', title: 'Days without a working device', text: 'Work moves to a phone or waits until the handover slot.' },
            { who: 'it', title: 'Senior time spent on handovers', text: 'Booking slots, walking to the desk and updating records takes longer than the fix.' },
            { who: 'company', title: 'Faulty devices that never come back', text: 'Broken laptops sit in drawers for weeks, unwiped and off the records.' },
          ],
        },
        steps: [
          { role: 'employee', title: 'Report', text: 'The employee reports the fault in the app, or walks straight up to the locker.' },
          { role: 'employee', title: 'Identify', text: 'They tap their RFID badge, or scan the QR code or enter the PIN.' },
          { role: 'spind', title: 'Swap', text: 'Spind opens the right drawer: they take the replacement and leave the broken device.' },
          { role: 'partner', title: 'Collect', text: 'Our field service partner collects the faulty device and puts in a new replacement.' },
        ],
        log: {
          title: 'Every swap is on record',
          text: 'Both devices change hands in one visit, and our application records each move against the person, the drawer and the serial number.',
          locker: 'Main office, lobby',
          entries: [
            { time: '07:52', event: 'Swap requested', detail: 'Employee, Sales · Laptop 14″' },
            { time: '07:58', event: 'Drawer 08 opened', detail: 'RFID badge' },
            { time: '07:59', event: 'Replacement taken', detail: 'Laptop SN …4821 · assigned' },
            { time: '07:59', event: 'Faulty laptop returned', detail: 'Laptop SN …1177 · marked for repair' },
            { time: '14:20', event: 'Collected and refilled', detail: 'Field service partner' },
          ],
        },
        benefits: [
          { today: { title: 'An appointment for every swap', text: 'IT books a slot, walks over or calls for each device.' }, spind: { title: 'No handover appointments', text: 'Swaps run without a slot, a walk or a phone call.' } },
          { today: { title: 'Days without a working device', text: 'The replacement has to be ordered, shipped and set up first.' }, spind: { title: 'Working again the same day', text: 'The replacement is waiting in the locker, ready to use.' } },
          { today: { title: 'Records kept by hand', text: 'Someone has to note which device went to whom, and often forgets.' }, spind: { title: 'Records that update themselves', text: 'Which device went to whom is in the log the moment the drawer closes.' } },
          { today: { title: 'Only during office hours', text: 'A device that breaks on the early shift waits until the desk opens.' }, spind: { title: 'At any hour', text: 'Early shift, late shift or weekend, the locker is open.' } },
          { today: { title: 'Faulty devices go missing', text: 'Broken devices sit in drawers and never make it to repair.' }, spind: { title: 'Faulty devices come back', text: 'The old device is returned in the same visit, ready for repair.' } },
          { today: { title: 'A ticket to chase', text: 'Employees follow up by mail and phone until someone answers.' }, spind: { title: 'No ticket to chase', text: 'One request or one badge tap, and the drawer opens.' } },
        ],
        connects: [
          { key: 'access', text: 'Employees open the drawer with the badge they already carry.' },
          { key: 'endpoint', text: 'The replacement is enrolled and secured before it goes in.' },
          { key: 'servicedesk', text: 'The swap is noted in your service desk without a new ticket.' },
          { key: 'service', text: 'Collects the faulty device and puts in a new replacement.' },
        ],
        faq: [
          { q: 'What if no replacement is left in the locker?', a: 'Our application shows how many replacements each locker has left, so it is refilled before it runs empty.' },
          { q: 'Does the employee get their apps and settings back?', a: 'The replacement is enrolled through your MDM, so apps and settings arrive when the employee signs in.' },
          { q: 'Who repairs the faulty device?', a: 'Our field service partner collects it, or your own service partner does, and the log shows where it is at every step.' },
        ],
        cta: {
          title: 'Plan your first swap locker',
          text: 'Tell us which devices fail most often and at which sites, and we show you how many replacements a locker needs.',
        },
      },
      {
        slug: 'temporary-device',
        title: 'Temporary devices',
        heroTitle: 'Lend a device for exactly as long as it is needed',
        intro: 'Employees borrow a laptop or phone for a project, a trip or the time a repair takes, collect it from the locker and bring it back when the loan ends.',
        facts: {
          who: 'Projects, trips, trainings and repairs',
          devices: 'Laptops, phones, tablets and headsets',
          start: 'A loan request with an end date',
          where: 'Every site with a Spind, 24/7',
        },
        situation: {
          title: 'Loan devices disappear into spreadsheets',
          scene: 'A project team needs five extra laptops for a three-week trial, and IT hands them out on a Friday afternoon with the names in a spreadsheet. Two months later three are back, one is in a desk drawer and nobody knows where the fifth one went.',
          pains: [
            { who: 'employee', title: 'Waiting for a spare', text: 'A short-term need still means a ticket, an approval and a pickup slot.' },
            { who: 'it', title: 'Chasing returns by hand', text: 'Every loan needs a reminder, and every late return needs another one.' },
            { who: 'company', title: 'Devices nobody can find', text: 'Unreturned loan devices are lost money and an open security risk.' },
          ],
        },
        steps: [
          { role: 'employee', title: 'Request', text: 'The employee requests a device for a set period in the app.' },
          { role: 'employee', title: 'Pick up', text: 'They tap their badge at the locker and the drawer with the loan device opens.' },
          { role: 'spind', title: 'Remind', text: 'Before the loan ends, the borrower gets a reminder with the return date.' },
          { role: 'employee', title: 'Return', text: 'They put the device back in a drawer, and the loan closes itself.' },
        ],
        log: {
          title: 'Every loan has a start and an end',
          text: 'Our application shows who has which loan device and until when, so no loan runs past its end date unnoticed.',
          locker: 'Head office, 2nd floor',
          entries: [
            { time: 'Mon 09:12', event: 'Loan requested', detail: 'Project team · 5 laptops · 3 weeks' },
            { time: 'Mon 09:40', event: 'Drawers 03 to 07 opened', detail: 'RFID badges' },
            { time: 'Fri 16:00', event: 'Return reminder sent', detail: 'Loan ends Monday' },
            { time: 'Mon 08:31', event: 'Laptops returned', detail: '5 of 5 · loan closed' },
          ],
        },
        benefits: [
          { today: { title: 'A spreadsheet of loans', text: 'Who has which loan device lives in a file that is never up to date.' }, spind: { title: 'A pool instead of a spreadsheet', text: 'Loan devices live in the locker, with their status in our application.' } },
          { today: { title: 'Waiting for a loan device', text: 'The project starts, but the device arrives days later.' }, spind: { title: 'A device when the project starts', text: 'Pick it up the same day, also before or after office hours.' } },
          { today: { title: 'Chasing every return', text: 'IT writes reminders by hand when a loan runs over.' }, spind: { title: 'Returns without chasing', text: 'The reminder goes out by itself before the loan ends.' } },
          { today: { title: 'No clear end date', text: 'Nobody is sure when the device should go back.' }, spind: { title: 'A clear end date', text: 'Everyone knows when the device is due back.' } },
          { today: { title: 'New devices for short needs', text: 'Without a pool, a two-week project means a new purchase.' }, spind: { title: 'Fewer devices to buy', text: 'A shared pool covers short needs that would otherwise mean new purchases.' } },
          { today: { title: 'A return appointment', text: 'Handing the device back means finding a time with IT.' }, spind: { title: 'Return in passing', text: 'Drop it in a drawer on the way out, no appointment needed.' } },
        ],
        connects: [
          { key: 'access', text: 'Borrowers open the drawer with their own badge.' },
          { key: 'endpoint', text: 'Loan devices are reset through your MDM between two loans.' },
          { key: 'teams', text: 'Employees ask for a loan device in chat.' },
          { key: 'filling', text: 'Your IT keeps the loan pool filled, or our partner does.' },
        ],
        faq: [
          { q: 'What happens when a loan runs late?', a: 'The request shows as expired in our application, and IT sees at once who still has the device.' },
          { q: 'Who resets a device between two loans?', a: 'Your IT or our field service partner resets it through your MDM before it goes back into a drawer.' },
          { q: 'Do loan devices need their own locker?', a: 'No, loan devices share the locker with replacements and new devices, each in its own drawer.' },
        ],
        cta: {
          title: 'Set up a loan pool at one site',
          text: 'Tell us which devices teams borrow most, and we size the first pool and the drawers for it.',
        },
      },
      {
        slug: 'lost-device',
        title: 'Lost device',
        heroTitle: 'A lost phone shouldn’t stop anyone for days',
        intro: 'When a device is lost, IT blocks it through the MDM and the employee collects a replacement from the locker the same day.',
        facts: {
          who: 'Anyone who loses a phone or laptop',
          devices: 'Phones, laptops and tablets',
          start: 'A loss report in the app or in chat',
          where: 'The locker closest to the employee',
        },
        situation: {
          title: 'A lost phone is two problems at once',
          scene: 'A technician leaves the company phone in a taxi on Thursday evening. The loss is reported on Friday and the replacement ordered on Monday, and for three days the phone with every customer contact on it is still active.',
          pains: [
            { who: 'employee', title: 'Unreachable for days', text: 'Without a phone there are no calls, no authenticator app and no customer app.' },
            { who: 'it', title: 'Two urgent jobs at once', text: 'Securing the lost device and finding a replacement land on the same desk.' },
            { who: 'company', title: 'Data on an open device', text: 'Until it is blocked, the lost device is a door into company data.' },
          ],
        },
        steps: [
          { role: 'employee', title: 'Report', text: 'The employee reports the loss in the app, in a chat app or at the locker.' },
          { role: 'it', title: 'Block', text: 'IT blocks the lost device through the MDM in one step.' },
          { role: 'employee', title: 'Pick up', text: 'A replacement waits in a drawer and opens with the employee’s badge.' },
          { role: 'spind', title: 'Logged', text: 'The loss and the replacement are logged against the person and the device.' },
        ],
        log: {
          title: 'The loss and the replacement in one record',
          text: 'IT sees when the loss was reported, when the device was blocked and which replacement went out, ready for your security team.',
          locker: 'Branch 07, hall 3',
          entries: [
            { time: 'Fri 07:05', event: 'Loss reported', detail: 'Technician · Phone SN …3306' },
            { time: 'Fri 07:09', event: 'Lost phone blocked', detail: 'Through your MDM' },
            { time: 'Fri 07:31', event: 'Drawer 14 opened', detail: 'RFID badge' },
            { time: 'Fri 07:31', event: 'Replacement taken', detail: 'Phone SN …7741 · assigned' },
          ],
        },
        benefits: [
          { today: { title: 'Blocking and replacing apart', text: 'The lost device is blocked in one tool and the new one ordered in another.' }, spind: { title: 'Secure first, then replace', text: 'Blocking the lost device and handing out a new one are one flow.' } },
          { today: { title: 'Days without a phone', text: 'The replacement comes by courier, often two days later.' }, spind: { title: 'Back online within hours', text: 'The replacement is waiting at their own site.' } },
          { today: { title: 'Gaps in the record', text: 'Who lost what and when is hard to prove at the next audit.' }, spind: { title: 'A record for every audit', text: 'Each loss is documented with person, device and time.' } },
          { today: { title: 'Three calls to report it', text: 'Service desk, manager and IT each need to hear about it.' }, spind: { title: 'One report, not three calls', text: 'Report it once, and IT takes it from there.' } },
          { today: { title: 'A courier for every phone', text: 'Each replacement is packed, shipped and tracked to the site.' }, spind: { title: 'No courier for a phone', text: 'The replacement is already on site, not in a parcel.' } },
          { today: { title: 'Nothing at night', text: 'A phone lost on the night shift waits for the morning.' }, spind: { title: 'Also on the night shift', text: 'The locker hands out replacements at any hour.' } },
        ],
        connects: [
          { key: 'endpoint', text: 'Blocks the lost device and enrolls the replacement.' },
          { key: 'teams', text: 'Employees report the loss in chat.' },
          { key: 'access', text: 'The replacement opens with the employee’s badge.' },
          { key: 'servicedesk', text: 'The loss is recorded in your service desk for follow-up.' },
        ],
        faq: [
          { q: 'What if the badge was lost too?', a: 'IT creates a PIN for this one request, and the drawer opens without the badge.' },
          { q: 'Can the replacement wait at another site?', a: 'Yes, IT picks the locker closest to the employee when it creates the request.' },
          { q: 'What if the lost device turns up again?', a: 'It goes back into a drawer like any return, and IT decides whether it is unblocked or refurbished.' },
        ],
        cta: {
          title: 'Keep replacements where people work',
          text: 'Tell us how often devices go missing and where, and we suggest how many replacements each site needs.',
        },
      },
      {
        slug: 'eou-rollout',
        title: 'EOU rollout',
        heroTitle: 'Roll out new devices without a single appointment',
        intro: 'Employees return their end-of-use device and collect the new one in the same visit, whenever it suits them, while IT loads the lockers only once.',
        facts: {
          who: 'Refresh cycles and system upgrades',
          devices: 'Laptops and phones, hundreds at a time',
          start: 'An assignment in our application',
          where: 'Every site in the rollout',
        },
        situation: {
          title: 'A rollout of 800 laptops is 1,600 handovers',
          scene: 'Every laptop in a rollout changes hands twice: the new one goes out and the old one has to come back. IT books slots for weeks, people miss them and rebook, and months later the asset list still shows old laptops nobody can find.',
          pains: [
            { who: 'employee', title: 'An appointment for a laptop', text: 'Handover slots fall into meetings, holidays and site visits.' },
            { who: 'it', title: 'Weeks of handover slots', text: 'Skilled staff spend the rollout handing out boxes instead of fixing issues.' },
            { who: 'company', title: 'Old devices that never return', text: 'Every missing end-of-use device is unwiped data and lost resale value.' },
          ],
        },
        steps: [
          { role: 'it', title: 'Plan', text: 'IT assigns the new devices to employees in our application.' },
          { role: 'partner', title: 'Load', text: 'Our field partner fills the drawers with staged, ready-to-use devices.' },
          { role: 'employee', title: 'Exchange', text: 'The employee returns the old device and opens the drawer with the new one.' },
          { role: 'partner', title: 'Refurbish', text: 'Old devices are collected, wiped and logged on their way back to the pool.' },
        ],
        log: {
          title: 'Progress you can read at a glance',
          text: 'Our application shows which exchanges are pending, done or expired, per site and per person, so IT follows up only where it is needed.',
          locker: 'Head office, lobby',
          entries: [
            { time: 'Mon 08:00', event: 'Rollout wave 3 assigned', detail: '120 employees · 3 sites' },
            { time: 'Mon 18:30', event: 'Drawers filled', detail: 'Field partner · 40 laptops' },
            { time: 'Tue 07:46', event: 'Old laptop returned', detail: 'SN …0932 · end of use' },
            { time: 'Tue 07:46', event: 'New laptop taken', detail: 'SN …5518 · assigned' },
            { time: 'Fri 17:00', event: 'Wave 3 status', detail: '96 done · 18 pending · 6 expired' },
          ],
        },
        benefits: [
          { today: { title: 'A slot for every employee', text: 'IT plans hundreds of appointments and reschedules the missed ones.' }, spind: { title: 'No slot planning', text: 'Employees exchange within a window, not at a booked time.' } },
          { today: { title: 'Exchange at a set time', text: 'Employees leave their work for a slot someone else picked.' }, spind: { title: 'Exchange when it suits them', text: 'Before work, after lunch or on the way home.' } },
          { today: { title: 'Old devices stay out', text: 'Retired laptops linger in desks long after the new one arrived.' }, spind: { title: 'Old devices come back', text: 'Return and pickup happen in the same visit to the locker.' } },
          { today: { title: 'Setup on the first morning', text: 'The new device still needs enrolment and updates before it works.' }, spind: { title: 'A ready-to-use device', text: 'Staged and enrolled before it goes into the drawer.' } },
          { today: { title: 'Progress in a spreadsheet', text: 'Who has swapped and who has not is collected by hand per site.' }, spind: { title: 'A live view of the rollout', text: 'Pending, done and expired exchanges per site in one place.' } },
          { today: { title: 'Two trips for one exchange', text: 'Handing in the old device and collecting the new one are separate visits.' }, spind: { title: 'One stop, two jobs', text: 'Hand in the old device and take the new one in the same visit.' } },
        ],
        connects: [
          { key: 'endpoint', text: 'New devices are enrolled before they reach the drawer.' },
          { key: 'lissa', text: 'Old and new devices change owners in the asset record.' },
          { key: 'service', text: 'Loads the staged devices and collects the old ones.' },
          { key: 'supplier', text: 'Can load staged devices straight from staging.' },
        ],
        faq: [
          { q: 'How many people can one locker serve in a rollout?', a: 'Drawers are refilled in waves, so one locker serves many more employees than it has drawers.' },
          { q: 'What if someone never comes to the locker?', a: 'Their exchange shows as pending or expired in our application, and IT follows up with just those people.' },
          { q: 'Who wipes the old devices?', a: 'Our field partner collects them for wiping and refurbishment, or your own service partner does, and each device stays in the log.' },
        ],
        cta: {
          title: 'Plan your next rollout wave',
          text: 'Share your rollout size and sites, and we show you how many lockers and refill rounds it takes.',
        },
      },
      {
        slug: 'onboarding',
        title: 'Onboarding',
        heroTitle: 'New hires have a working laptop from minute one',
        intro: 'IT prepares the starter kit in advance, and new hires collect it from the locker at their own site, even when IT isn’t there.',
        facts: {
          who: 'New hires and internal moves',
          devices: 'Starter kit: laptop, phone and headset',
          start: 'A new hire set up in our application',
          where: 'The new hire’s own site',
        },
        situation: {
          title: 'Day one often starts with waiting',
          scene: 'A new hire starts at a branch on Monday at 8:00. The laptop was prepared at headquarters on Thursday and is still in the courier’s van, so the first morning goes by on a borrowed desk with a guest login.',
          pains: [
            { who: 'employee', title: 'A slow first impression', text: 'The first day goes to waiting instead of getting started.' },
            { who: 'it', title: 'Start dates by email', text: 'Every hire means coordinating managers, couriers and sites by hand.' },
            { who: 'company', title: 'Paid days without work', text: 'A new hire without a device costs a salary and can’t get going.' },
          ],
        },
        steps: [
          { role: 'it', title: 'Prepare', text: 'IT assigns the starter devices to the new hire in our application.' },
          { role: 'partner', title: 'Load', text: 'Our field partner puts the kit into a drawer at the right site.' },
          { role: 'spind', title: 'Welcome', text: 'The new hire receives a QR code and PIN before day one.' },
          { role: 'employee', title: 'Start', text: 'They collect the kit at the locker, and the assignment is logged.' },
        ],
        log: {
          title: 'Ready before the first day',
          text: 'IT sees whether every kit is in its drawer before the start date, and when the new hire collected it.',
          locker: 'Branch 02, reception',
          entries: [
            { time: 'Wed 10:15', event: 'Starter kit assigned', detail: 'New hire, Finance · starts Monday' },
            { time: 'Thu 16:40', event: 'Kit placed in drawer 21', detail: 'Field partner' },
            { time: 'Fri 09:00', event: 'Welcome code sent', detail: 'QR code and PIN' },
            { time: 'Mon 07:52', event: 'Kit collected', detail: 'Laptop, phone, headset · assigned' },
          ],
        },
        benefits: [
          { today: { title: 'Kits prepared per site', text: 'Each branch packs and hands out its own kits, each a bit differently.' }, spind: { title: 'Prepare once, centrally', text: 'Kits are assigned in one place and reach every site the same way.' } },
          { today: { title: 'Day one without a laptop', text: 'New hires spend their first hours waiting for their equipment.' }, spind: { title: 'Working from minute one', text: 'The kit is waiting at their own site.' } },
          { today: { title: 'Someone on site at 8:00', text: 'A first-day handover needs IT at the branch before work starts.' }, spind: { title: 'No first-day handover', text: 'Nobody needs to be at the branch at 8:00.' } },
          { today: { title: 'A ticket on the first day', text: 'The first task is asking where the laptop is.' }, spind: { title: 'A welcome, not a wait', text: 'The code arrives before the first day, with no ticket to write.' } },
          { today: { title: 'Unclear ownership', text: 'Devices handed over in a hurry are assigned later, or not at all.' }, spind: { title: 'Clear ownership', text: 'Each device is assigned to the new hire from the first pickup.' } },
          { today: { title: 'Branches come second', text: 'Sites without IT wait longer than headquarters.' }, spind: { title: 'The same at every site', text: 'Branches without IT onboard just like headquarters.' } },
        ],
        connects: [
          { key: 'hr', text: 'A new hire in your HR system prepares the kit request.' },
          { key: 'sso', text: 'The new hire signs in with the corporate identity.' },
          { key: 'endpoint', text: 'The kit is enrolled and ready before pickup.' },
          { key: 'service', text: 'Places the kit in the right drawer at the right site.' },
        ],
        faq: [
          { q: 'Can the new hire collect the kit before the start date?', a: 'IT sets how long the welcome code stays valid, so pickup can start a day early or on day one.' },
          { q: 'What if the start date moves?', a: 'IT changes the request in our application, and the kit stays locked in its drawer until then.' },
          { q: 'Does the new hire need the app?', a: 'No, the QR code or PIN arrives before day one, and that is all they need at the locker.' },
        ],
        cta: {
          title: 'Make day one work at every site',
          text: 'Tell us how many people start each month and where, and we plan the drawers for their kits.',
        },
      },
      {
        slug: 'offboarding',
        title: 'Offboarding return',
        heroTitle: 'Get every device back when people leave',
        intro: 'Leavers return laptops, phones and accessories to a drawer on their last day, even after hours, and every return is logged against their name.',
        facts: {
          who: 'Leavers, contractors and internal moves',
          devices: 'Laptops, phones, tablets and accessories',
          start: 'A return request from IT',
          where: 'Any site with a Spind, also after hours',
        },
        situation: {
          title: 'Leavers take their time, and sometimes the laptop',
          scene: 'An employee’s last day is a Friday and the IT desk closes at four, so the laptop is left at reception and the phone goes home in a bag. Three weeks later IT is still writing emails about a charger and a headset.',
          pains: [
            { who: 'employee', title: 'An awkward goodbye', text: 'The last day turns into a hunt for someone to hand things to.' },
            { who: 'it', title: 'Weeks of chasing', text: 'Every missing return means reminders, calls and a note to the manager.' },
            { who: 'company', title: 'Data that walks out', text: 'A device that isn’t returned is company data outside your control.' },
          ],
        },
        steps: [
          { role: 'it', title: 'Announce', text: 'IT creates the return request in our application.' },
          { role: 'employee', title: 'Identify', text: 'The leaver taps their badge or uses the QR code for an empty drawer.' },
          { role: 'employee', title: 'Return', text: 'They place the devices in the drawer and close it.' },
          { role: 'partner', title: 'Collect', text: 'Our field partner collects the devices, and every step is logged.' },
        ],
        log: {
          title: 'Proof of every return',
          text: 'Each return is logged per device, person and locker, so the leaver’s file closes with a record instead of a guess.',
          locker: 'Head office, lobby',
          entries: [
            { time: 'Mon 11:20', event: 'Return requested', detail: 'Leaver, Marketing · last day Friday' },
            { time: 'Fri 18:47', event: 'Drawer 05 opened', detail: 'QR code' },
            { time: 'Fri 18:48', event: 'Laptop and phone returned', detail: 'SN …2290 · SN …6013' },
            { time: 'Mon 09:30', event: 'Collected for wiping', detail: 'Field partner' },
          ],
        },
        benefits: [
          { today: { title: 'Chasing every leaver', text: 'IT sends reminders until the devices finally come back.' }, spind: { title: 'No more chasing', text: 'The return request and its status sit in one place.' } },
          { today: { title: 'Return during desk hours', text: 'Leavers have to fit the return around the IT desk’s hours.' }, spind: { title: 'Last day, any hour', text: 'Returns fit the leaver’s schedule, not the IT desk’s.' } },
          { today: { title: 'No proof of return', text: 'Whether the kit came back is hard to show months later.' }, spind: { title: 'An audit trail per leaver', text: 'Each device is logged in and out with person and time.' } },
          { today: { title: 'A handover to arrange', text: 'Someone from IT has to be there to take the devices.' }, spind: { title: 'No handover needed', text: 'Everything goes into one drawer, and the goodbye can go on.' } },
          { today: { title: 'Devices gather dust', text: 'Returned devices pile up before anyone wipes them for reuse.' }, spind: { title: 'Back into the pool', text: 'Returned devices are wiped and refurbished for the next employee.' } },
          { today: { title: 'Questions after leaving', text: 'Former employees get asked about devices weeks after their last day.' }, spind: { title: 'A clean finish', text: 'The return is on record, so nobody asks for it again later.' } },
        ],
        connects: [
          { key: 'hr', text: 'A leaving date in your HR system prepares the return request.' },
          { key: 'access', text: 'Leavers open an empty drawer with a badge or QR code.' },
          { key: 'lissa', text: 'Returned devices are booked back into the asset record.' },
          { key: 'repair', text: 'Wipes and refurbishes the returns for the next employee.' },
        ],
        faq: [
          { q: 'What if the leaver no longer has a badge?', a: 'IT sends a QR code or PIN for the return, valid for as long as IT sets.' },
          { q: 'Can someone else return the devices?', a: 'Yes, IT can send the return code to a manager or colleague, and the log shows who returned what.' },
          { q: 'What happens to the data on returned devices?', a: 'The devices are collected for wiping and refurbishment, and the log shows each step until they are back in the pool.' },
        ],
        cta: {
          title: 'Close every leaver’s file with a record',
          text: 'Tell us how many people leave each month and where, and we show you how returns run at each site.',
        },
      },
      {
        slug: 'multi-site',
        title: 'Multi-site IT',
        heroTitle: 'The same IT service at every site',
        intro: 'A Spind at each branch gives every employee the same pickup, return and swap, and our partner network services every locker.',
        facts: {
          who: 'Branches, plants, warehouses and campuses',
          devices: 'Every device your sites hand out',
          start: 'One Spind at each site that needs one',
          where: 'All sites in one view',
        },
        situation: {
          title: 'IT sits at headquarters, devices break everywhere',
          scene: 'A company has an IT team at the head office and fourteen sites without one. A broken scanner at a warehouse means a ticket, a courier and two days of waiting, and every site has its own way of handling it.',
          pains: [
            { who: 'employee', title: 'Second-class service', text: 'Branch staff wait days for what headquarters gets in minutes.' },
            { who: 'it', title: 'Hours on the road', text: 'Driving devices between sites eats time and budget.' },
            { who: 'company', title: 'Fourteen ways to do one thing', text: 'Without a common process there is no overview and nothing to compare.' },
          ],
        },
        steps: [
          { role: 'spind', title: 'Place', text: 'A Spind is installed at each site that needs one.' },
          { role: 'it', title: 'Connect', text: 'Every locker appears on the map in our application.' },
          { role: 'partner', title: 'Service', text: 'Our field partner fills, collects and maintains the lockers.' },
          { role: 'it', title: 'Oversee', text: 'IT sees live status and capacity for every site in one place.' },
        ],
        log: {
          title: 'Every site in one view',
          text: 'Live status, capacity and requests for every locker sit side by side, so IT knows which site needs a refill before anyone calls.',
          locker: 'All sites',
          entries: [
            { time: '06:10', event: 'Warehouse East · swap done', detail: 'Scanner · drawer 12' },
            { time: '07:25', event: 'Branch 02 · kit collected', detail: 'New hire, Sales' },
            { time: '09:40', event: 'Depot North · 2 replacements left', detail: 'Refill requested' },
            { time: '15:05', event: 'Depot North · drawers filled', detail: 'Field partner' },
          ],
        },
        benefits: [
          { today: { title: 'A process per site', text: 'Every branch handles devices its own way.' }, spind: { title: 'One process everywhere', text: 'Every site follows the same steps, in the same application.' } },
          { today: { title: 'Slower service at branches', text: 'Headquarters gets replacements first, branches wait.' }, spind: { title: 'The service headquarters gets', text: 'Branch staff get replacements just as fast.' } },
          { today: { title: 'Driving devices around', text: 'IT spends hours on the road between sites.' }, spind: { title: 'Fewer trips', text: 'IT stops driving devices between sites.' } },
          { today: { title: 'Closed when the shift runs', text: 'Plants and warehouses work around the clock, the IT desk does not.' }, spind: { title: 'Open on their shift', text: 'Plants and warehouses run around the clock, and so does the locker.' } },
          { today: { title: 'Local partners to manage', text: 'Each site has its own contacts, contracts and calls.' }, spind: { title: 'A partner network', text: 'We manage the partners who service your lockers on site.' } },
          { today: { title: 'Waiting for an IT visit', text: 'The fix comes when IT is next at the site.' }, spind: { title: 'No IT visit to wait for', text: 'The device is already on site.' } },
        ],
        connects: [
          { key: 'lissa', text: 'Every locker, drawer and device across all sites in one record.' },
          { key: 'sso', text: 'One corporate identity opens lockers at every site.' },
          { key: 'service', text: 'Fills and maintains the lockers at every site.' },
          { key: 'partner', text: 'Your local service partner can take over a site with its own access.' },
        ],
        faq: [
          { q: 'Does every site need its own IT staff?', a: 'No, employees use the locker on their own, and our field partner fills and maintains it.' },
          { q: 'Can we start with one site?', a: 'Yes, start with one site and add a locker wherever it pays off, and every new one joins the same view.' },
          { q: 'Who services lockers at remote sites?', a: 'Our partner network covers your sites, or your own local service partner takes over with its own access.' },
        ],
        cta: {
          title: 'Map your sites with us',
          text: 'Bring your list of sites, and we show you where a Spind pays off first.',
        },
      },
    ],
  },

  customers: {
    title: 'Customer stories',
    heroTitle: 'How enterprise IT teams run handovers with Spind',
    intro: 'Four typical setups, from one office lobby to a shared campus, described by industry and size.',
    exampleBadge: 'Example',
    exampleNote: 'Anonymized sample cases: they show typical setups. Figures and quotes follow only with the customer’s written approval.',
    all: 'All',
    filterLabel: 'Filter by industry',
    countOne: 'story',
    countMany: 'stories',
    featured: 'Featured story',
    read: 'Read the story',
    readFull: 'Read full',
    quotesTitle: 'What IT teams say',
    quotesCta: 'All customer stories',
    facts: { industry: 'Industry', employees: 'Employees', size: 'Setup', sites: 'Sites', solutions: 'Use cases' },
    /**
     * Story pages (/customers/<slug>): a long read. Every chapter has a short label (overline, and the entry in the
     * "On this page" list) and its own title per story (see proof.stories).
     */
    sections: {
      about: 'The company',
      challenge: 'The starting point',
      needs: 'What they needed',
      solution: 'The setup',
      moment: 'Step by step',
      rollout: 'The rollout',
      results: 'Results',
      next: 'What’s next',
    },
    toc: 'On this page',
    readTime: 'min read',
    takeaways: 'In short',
    setupLabel: 'Setup at a glance',
    before: 'Before',
    after: 'With Spind',
    more: 'More stories',
    ctaTitle: 'Write the next story with us',
    ctaText: 'Start with one Spind at one site and see the results within weeks.',
    ctaButton: 'Plan a pilot',
    back: 'All customer stories',
  },

  /**
   * Anonymized SAMPLE cases from Pera's document (Nov 2026). No logos, no company names, no names of people.
   * Quotes are examples attributed to a role only. TODO: replace with approved quotes and results before launch.
   * The long story text (lede, chapters, activity log, rollout, before/after, second quote) was written out from
   * Pera's short cases in Dec 2026 to show what a full story reads like. TODO: Pera to confirm every detail.
   */
  proof: {
    stories: [
      {
        slug: 'logistics-network',
        industry: 'Logistics',
        industryKey: 'logistics',
        company: 'Logistics company',
        navLabel: 'Logistics company, 12 sites',
        type: 'Logistics company',
        employees: '2,400',
        size: 'Shift work, no IT on site',
        sites: '12 sites',
        solutions: ['faulty-device-swap', 'multi-site'],
        headline: 'Defective scanner at 10 p.m.: the driver swaps it themselves',
        summary: 'A logistics company with twelve sites and no IT staff on site keeps scanners and handhelds running through shift work.',
        metrics: [
          { value: '12', label: 'sites without IT on site' },
          { value: '24/7', label: 'swaps, also on weekends' },
          { value: '1', label: 'overview of every swap' },
        ],
        lede: 'Twelve depots, shifts around the clock and not one IT person on site: for this logistics company, a broken handheld scanner used to mean a driver without a device and a route that started late. Today a replacement waits in a drawer at every depot, and the swap takes as long as a badge tap.',
        takeaways: [
          'A replacement scanner waits in a drawer at all twelve depots, around the clock.',
          'Drivers swap a broken device themselves in minutes, without a hotline or a courier.',
          'IT sees every swap per depot in one overview, and a field partner keeps the drawers filled.',
        ],
        about: {
          title: 'Parcels, pallets and shifts around the clock',
          text: [
            'The company moves parcels and pallets for retail and industry customers from twelve depots across the region. Around 2,400 people work there, most of them drivers, warehouse staff and dispatchers in shifts that start before dawn and end long after the office has closed.',
            'Every driver and every warehouse worker depends on a handheld scanner. It records every pickup, every delivery and every signature, so a route without a working scanner is a route that cannot start.',
            'The IT team works from the head office, and none of the depots has IT staff of its own.',
          ],
        },
        challenge: {
          title: 'Two days without a scanner',
          text: [
            'When a scanner failed at a depot, the driver called the hotline, IT opened a ticket and a replacement went out by courier from the head office. Depending on the depot and the time of day, that took one to two days.',
            'In the meantime, dispatchers lent out scanners from other shifts, noted serial numbers on paper and tried to keep track of who had which device. Broken devices piled up in drawers and offices, because nobody had time to send them back.',
            'Nights and weekends were the hardest part, because a scanner that broke on a Friday evening often stayed broken until Monday.',
          ],
          pains: [
            { who: 'employee', title: 'Routes start late', text: 'A driver without a scanner waits for a spare device or borrows one from a colleague.' },
            { who: 'it', title: 'Tickets and couriers', text: 'Every swap means a ticket, a box and a courier, often for a device worth less than the effort.' },
            { who: 'company', title: 'No overview', text: 'Nobody knows how many spare scanners there are, where they are or who has them right now.' },
          ],
        },
        needs: {
          title: 'A swap without IT on site',
          items: [
            { title: 'Ready at every hour', text: 'Shifts start at four in the morning and end at midnight, so the replacement has to be there whenever the shift is.' },
            { title: 'No IT needed on site', text: 'Drivers swap a device on their own, without a call and without training.' },
            { title: 'One process for twelve depots', text: 'Every depot works the same way, and IT sees all of them in one place.' },
            { title: 'A clear record', text: 'Every swap shows who took which device, so no scanner goes missing between shifts.' },
          ],
        },
        solution: {
          title: 'A Spind at every depot',
          text: [
            'Every depot now has a Spind locker next to the dispatch office, on the way from the staff entrance to the loading bays. Each locker holds spare scanners and handhelds in small drawers, charged and ready to use.',
            'When a scanner fails, the driver taps their company badge at the locker. Spind opens a drawer with a ready replacement, the driver takes it and puts the broken device into the next drawer. The swap is recorded with the person, both serial numbers and the time.',
            'The light on the drawer shows our field service partner which drawers need attention. On a fixed round, the partner collects the broken devices for repair and fills the drawers again, so a replacement is always waiting.',
          ],
          setup: [
            { label: 'Lockers', value: 'One Spind per depot, 12 in total' },
            { label: 'Modules', value: 'Otto with the screen, Lotte with 24 small drawers' },
            { label: 'Access', value: 'Company badge, QR code as a backup' },
            { label: 'Fills and empties', value: 'Our field service partner, on a fixed round' },
            { label: 'Connected to', value: 'Badge system, MDM and LISSA Asset' },
          ],
        },
        moment: {
          title: 'A night route, step by step',
          text: 'A scanner breaks just before a night route, as IT sees it in the activity log the next morning.',
          locker: 'Depot 7 · Loading bay',
          entries: [
            { time: 'Tue 21:58', event: 'Drawer 04 opened', detail: 'Driver, night route 14 · RFID badge' },
            { time: 'Tue 21:58', event: 'Replacement taken', detail: 'Scanner SN …4471 · assigned' },
            { time: 'Tue 21:59', event: 'Faulty scanner returned', detail: 'Scanner SN …3082 · marked for repair' },
            { time: 'Wed 06:40', event: 'Collected and refilled', detail: 'Field service partner · drawer 04 ready' },
          ],
        },
        rollout: {
          title: 'Two depots first, then the network',
          text: 'The company started with a pilot at two depots and took the other ten live once the process ran.',
          phases: [
            { when: 'Week 1', title: 'Plan', text: 'In one workshop, IT, dispatch and our team mapped the depots, the devices and the right spot for each locker.' },
            { when: 'Week 2', title: 'Connect', text: 'Spind was linked to the badge system, the MDM and the asset records, so every swap updates who has which device.' },
            { when: 'Weeks 3–6', title: 'Pilot', text: 'Two depots ran with Spind, and dispatchers showed the swap to every shift at the morning briefing.' },
            { when: 'Weeks 7–8', title: 'Roll out', text: 'Our field partner installed the other lockers, and every depot started with the same setup.' },
          ],
        },
        results: {
          title: 'Swaps without a hotline',
          text: [
            'A broken scanner is no longer a ticket. Drivers swap it themselves at the start of their route, at any hour, and the hotline only hears about problems that need more than a new device.',
            'Dispatchers and IT see every swap per depot in one overview. They know how many spare scanners each locker holds, and the field partner fills the drawers before they run out.',
            'Because every swap is logged with both serial numbers, the asset records stay correct without anyone typing them in, and the question of who has which scanner always has an answer.',
          ],
          compare: [
            ['A ticket and a courier for every broken scanner', 'The driver swaps it at the locker'],
            ['One to two days without a device', 'A replacement in minutes, also at night'],
            ['Spare devices lent out on paper', 'Every swap logged with person and serial number'],
            ['Broken devices pile up at the depots', 'The field partner collects them on a fixed round'],
          ],
        },
        quote: { text: 'Our drivers no longer lose a shift to a broken scanner, they swap it at the start of the route.', role: 'Head of IT, logistics company' },
        voice: { text: 'I tap my badge, take the new scanner and I’m on the road, nobody has to call anyone.', role: 'Driver, logistics company' },
        next: {
          title: 'Day one and the busy season',
          text: 'The company now plans to hand out scanners to new drivers through Spind on their first day, and to use spare drawers for loan devices during the busy weeks before Christmas.',
        },
      },
      {
        slug: 'hospital-network',
        industry: 'Healthcare',
        industryKey: 'healthcare',
        company: 'Hospital network',
        navLabel: 'Hospital network',
        type: 'Hospital network',
        employees: '5,000',
        size: 'Three shifts',
        sites: 'Wards and outpatient area',
        solutions: ['faulty-device-swap', 'temporary-device'],
        headline: 'Night shift at three in the morning: a replacement device in minutes',
        summary: 'A hospital network with three shifts keeps nursing staff and doctors supplied with working devices around the clock.',
        metrics: [
          { value: '3', label: 'shifts covered' },
          { value: '24/7', label: 'access with the staff badge' },
          { value: '100%', label: 'of accesses logged' },
        ],
        lede: 'In a hospital, a tablet that stops working is not an IT problem, it is a care problem. This hospital network put Spind lockers on its wards, so nurses and doctors get a working device at three in the morning just as fast as at noon.',
        takeaways: [
          'Spind lockers on the wards and in the outpatient area, opened with the staff ID badge.',
          'Night staff swap a faulty tablet or scanner themselves, without waiting for the day shift.',
          'Every access is logged, so it is always clear who had which device and when.',
        ],
        about: {
          title: 'Several hospitals, one IT team',
          text: [
            'The hospital network runs several hospitals with around 5,000 employees, from the wards and intensive care to a busy outpatient area. Care runs in three shifts, every day of the year.',
            'Nurses and doctors work with mobile devices all the time: tablets for the patient record, handheld scanners for medication and samples, and phones on every ward.',
            'Hospital IT looks after all of these devices, but its service desk is only staffed during the day.',
          ],
        },
        challenge: {
          title: 'A broken tablet at night waits for the morning',
          text: [
            'When a tablet failed during the night shift, there was nobody to call. Staff wrote the problem down, shared a device with a colleague or went back to paper until the day shift arrived.',
            'In the morning, IT collected the faulty devices from the wards, checked them and brought replacements by hand, which took a technician away from other work for hours every week.',
            'Short-term needs made it harder still. A ward with extra beds, a training course or a visiting doctor needed devices for a few days, and these loans lived in spreadsheets that were rarely up to date.',
          ],
          pains: [
            { who: 'employee', title: 'Time away from patients', text: 'Nurses share devices, switch to paper or walk to another ward to borrow one.' },
            { who: 'it', title: 'Morning rounds for devices', text: 'Technicians collect faulty devices ward by ward and bring replacements by hand.' },
            { who: 'company', title: 'Loans without a record', text: 'Devices lent out for a few days are tracked in spreadsheets and often come back late.' },
          ],
        },
        needs: {
          title: 'Self-service that fits a hospital',
          items: [
            { title: 'Open around the clock', text: 'The night shift needs the same access to devices as the day shift.' },
            { title: 'The badge staff already carry', text: 'No new app and no extra password, just the staff ID badge that also opens the doors.' },
            { title: 'A full record of every access', text: 'Every removal and return has to be traceable for data protection and audits.' },
            { title: 'Loans with an end date', text: 'Temporary devices come back on time, without IT chasing them.' },
          ],
        },
        solution: {
          title: 'Lockers on the wards, filled by day',
          text: [
            'Spind lockers stand on the wards and in the outpatient area, close to the nursing stations. Staff open them with their staff ID badge, so Spind knows who they are and which drawers they may open.',
            'At night, a nurse whose tablet fails takes a ready replacement from the locker and puts the faulty one into a drawer. In the morning, hospital IT sees the swap in our application, collects the faulty device and fills the drawer during the day shift at a fixed time, so nothing runs out at night.',
            'Temporary devices for extra beds, training or visiting staff come from the same lockers. IT sets the end date, the borrower gets a reminder before it, and the device goes back into a drawer.',
          ],
          setup: [
            { label: 'Lockers', value: 'On the wards and in the outpatient area' },
            { label: 'Modules', value: 'Otto with the screen, Lotte with 24 small drawers' },
            { label: 'Access', value: 'Staff ID badge, around the clock' },
            { label: 'Fills and empties', value: 'Hospital IT, during day shifts at fixed times' },
            { label: 'Connected to', value: 'Badge system, MDM and LISSA Asset' },
          ],
        },
        moment: {
          title: 'Three in the morning on a ward',
          text: 'A tablet stops working in the middle of a night round, as hospital IT sees it in the activity log the next morning.',
          locker: 'Ward 3B · Nursing station',
          entries: [
            { time: 'Thu 03:04', event: 'Drawer 02 opened', detail: 'Nurse, ward 3B · staff ID badge' },
            { time: 'Thu 03:04', event: 'Replacement taken', detail: 'Tablet SN …7718 · assigned' },
            { time: 'Thu 03:05', event: 'Faulty tablet returned', detail: 'Tablet SN …6290 · marked for repair' },
            { time: 'Thu 10:30', event: 'Collected and refilled', detail: 'Hospital IT · drawer 02 ready' },
          ],
        },
        rollout: {
          title: 'One ward first, then the whole house',
          text: 'The hospital network started on one ward with many night shifts and added the other wards and the outpatient area step by step.',
          phases: [
            { when: 'Week 1', title: 'Plan', text: 'IT, nursing management and data protection agreed where the lockers stand and who may open which drawers.' },
            { when: 'Week 2', title: 'Connect', text: 'Spind was linked to the staff ID badges, the MDM and the asset records.' },
            { when: 'Weeks 3–6', title: 'Prepare', text: 'Our team built the lockers, IT set up the drawers and ward leads showed the swap to every shift.' },
            { when: 'Weeks 7–8', title: 'Go live', text: 'The first ward went live, and the next wards followed once the night shifts were used to it.' },
          ],
        },
        results: {
          title: 'Self-service, around the clock',
          text: [
            'Removing and returning a device needs no ticket. A nurse whose tablet fails at three in the morning has a working one two minutes later and goes back to the patient.',
            'Every access is logged with the person, the device and the time, so it is always clear who had which device. Data protection and audits get their answers from the log, not from spreadsheets.',
            'IT no longer starts the day with a round through the wards. It fills the lockers at fixed times during the day shift and spends the rest of the day on work that needs a technician.',
          ],
          compare: [
            ['A broken tablet waits for the day shift', 'A replacement from the locker at any hour'],
            ['Devices shared or swapped for paper', 'Every nurse has a working device'],
            ['IT collects faulty devices ward by ward', 'IT fills the lockers at fixed times'],
            ['Loans tracked in spreadsheets', 'Loans with an end date and a full record'],
          ],
        },
        quote: { text: 'At three in the morning a broken tablet is now a two-minute walk, not a problem for the next day.', role: 'IT lead, hospital network' },
        voice: { text: 'I don’t have to wake anyone or wait for the morning, I take a new tablet and I’m back on the ward.', role: 'Nurse, night shift' },
        next: {
          title: 'Devices for new staff',
          text: 'The hospital network now plans to hand out devices to new staff through Spind on their first day, so starting work no longer depends on IT office hours.',
        },
      },
      {
        slug: 'office-head-office',
        industry: 'Office',
        industryKey: 'office',
        company: 'Mid-sized company',
        navLabel: 'Office, 600 employees',
        type: 'Corporate office',
        employees: '600',
        size: 'Office hours, IT on site',
        sites: '1 head office',
        solutions: ['faulty-device-swap', 'temporary-device'],
        headline: 'Replacement hardware in the office, without a trip to IT',
        summary: 'A mid-sized company with 600 employees now collects accessories from a locker themselves.',
        metrics: [
          { value: '600', label: 'employees served' },
          { value: 'Chat', label: 'to request a device' },
          { value: 'Badge', label: 'or QR code to open' },
        ],
        lede: 'This company has its own IT team on site, and that was exactly the problem: every broken mouse, dock or headset ended up as a ticket and a walk to the IT office. A Spind locker in the lobby took those small handovers off the IT team’s desk.',
        takeaways: [
          'One Spind in the lobby of the head office serves all 600 employees.',
          'Employees request a replacement in the company chat and open the drawer with their badge or a QR code.',
          'The IT team spends its time on projects instead of handing out headsets.',
        ],
        about: {
          title: 'A head office with its own IT team',
          text: [
            'The company employs around 600 people at its head office, in sales, finance, engineering and administration. Most of them work with a laptop, a docking station and a headset, and many split their week between the office and home.',
            'Its own IT team works on site during office hours. It runs the service desk, looks after every device and handles the projects that keep the company running.',
          ],
        },
        challenge: {
          title: 'Small requests, big interruptions',
          text: [
            'Most requests that reached the IT team were small: a mouse that stopped working, a dock that no longer charged, a headset with a broken microphone. Each one still meant a ticket, a reply and a time when the employee could come by.',
            'Employees walked across the building to the IT office, often more than once, because the right person or the right device was not there. The IT team was interrupted all day by handovers that took two minutes each but broke up every longer task.',
            'Early in the morning and in the evening, when IT was not in the office, nobody could get a replacement at all.',
          ],
          pains: [
            { who: 'employee', title: 'Waiting and walking', text: 'A broken headset means a ticket, a wait and a walk to the IT office, sometimes twice.' },
            { who: 'it', title: 'Constant interruptions', text: 'Short handovers break up the day and keep the team from its projects.' },
            { who: 'company', title: 'Lost working time', text: 'Hours add up on both sides, for devices that cost far less than that time.' },
          ],
        },
        needs: {
          title: 'Handovers without the IT office',
          items: [
            { title: 'Request where people work', text: 'Employees spend the day in the company chat, so the request should start there.' },
            { title: 'Pick up without an appointment', text: 'The replacement is ready when the employee is, also before and after office hours.' },
            { title: 'Devices ready to use', text: 'Laptops are enrolled through the MDM, so they work as soon as they leave the drawer.' },
            { title: 'Less typing for IT', text: 'Every handover updates the asset records without a manual step.' },
          ],
        },
        solution: {
          title: 'One locker in the lobby',
          text: [
            'A Spind locker stands in the lobby of the head office, next to the reception and the lifts, where every employee passes on the way in. It has small drawers for accessories and wide drawers for laptops and docking stations.',
            'An employee who needs a replacement asks for it in the company chat and gets a pickup code in the same chat. At the locker, they open the drawer with their company badge or the QR code, take the replacement and put the faulty device back in.',
            'The light on the drawer shows IT which device needs swapping. The IT team keeps spare accessories ready in the drawers, so most swaps need nothing more than a badge tap.',
          ],
          setup: [
            { label: 'Lockers', value: 'One Spind in the lobby of the head office' },
            { label: 'Modules', value: 'Otto with the screen, Greta with small and wide drawers' },
            { label: 'Access', value: 'Company badge or QR code' },
            { label: 'Fills and empties', value: 'The company’s own IT team' },
            { label: 'Connected to', value: 'Company chat, MDM and LISSA Asset' },
          ],
        },
        moment: {
          title: 'A headset swap before the first call',
          text: 'A headset stops working just before an early client call, long before the IT team is in the office.',
          locker: 'Head office · Lobby',
          entries: [
            { time: 'Mon 07:41', event: 'Swap requested in chat', detail: 'Employee, Sales · Headset' },
            { time: 'Mon 07:46', event: 'Drawer 11 opened', detail: 'QR code' },
            { time: 'Mon 07:46', event: 'Replacement taken', detail: 'Headset · assigned' },
            { time: 'Mon 07:47', event: 'Faulty headset returned', detail: 'Marked for repair' },
            { time: 'Mon 12:15', event: 'Collected and refilled', detail: 'IT team · drawer 11 ready' },
          ],
        },
        rollout: {
          title: 'Live in eight weeks, in one lobby',
          text: 'With one locker at one site, the company went from the first workshop to the first handover in eight weeks.',
          phases: [
            { when: 'Week 1', title: 'Plan', text: 'The IT team listed the devices and accessories that change hands most often and chose the spot in the lobby.' },
            { when: 'Week 2', title: 'Connect', text: 'Spind was linked to the company chat, the company badges, the MDM and the asset records.' },
            { when: 'Weeks 3–6', title: 'Prepare', text: 'Our team built the locker, and IT decided which drawers hold spare accessories and which stay free for requests.' },
            { when: 'Weeks 7–8', title: 'Go live', text: 'Our field partner installed the locker, and a short post in the company chat showed every employee how it works.' },
          ],
        },
        results: {
          title: 'Self-service, also before nine',
          text: [
            'A broken headset no longer means a ticket and a walk to the IT office. Employees swap it in the lobby on their way in, in the time it takes to wait for the lift.',
            'The request runs through the company chat, the pickup code arrives in the same chat, and laptops come out of the drawer enrolled through the MDM. Pickup also works early in the morning and in the evening, when IT is not on site.',
            'The IT team fills the drawers at set times and otherwise works without interruptions. Every handover is in the log, and the asset records update themselves.',
          ],
          compare: [
            ['A ticket for every broken accessory', 'A request in chat or just a badge tap'],
            ['A walk to the IT office, sometimes twice', 'A drawer in the lobby, on the way in'],
            ['Only during IT office hours', 'Early in the morning and in the evening too'],
            ['Handovers interrupt the IT team all day', 'IT fills the drawers at set times'],
          ],
        },
        quote: { text: 'A broken headset no longer means a ticket and a walk to IT, people just swap it in the lobby.', role: 'Head of IT, mid-sized company' },
        voice: { text: 'My headset broke ten minutes before a client call, and I had a new one before the call started.', role: 'Account manager, mid-sized company' },
        next: {
          title: 'Loan laptops for projects',
          text: 'The IT team now uses the wide drawers for loan laptops, which teams borrow for workshops, trade fairs and projects and return to the same locker.',
        },
      },
      {
        slug: 'office-campus',
        industry: 'Campus',
        industryKey: 'campus',
        company: 'Campus operator',
        navLabel: 'Campus, 10 companies',
        type: 'Campus operator',
        employees: '3,500 across all tenants',
        size: '10 tenant companies',
        sites: '1 shared lobby',
        solutions: ['multi-site', 'onboarding'],
        headline: 'Ten companies, one system, one lobby',
        summary: 'A campus operator offers its tenants a shared IT service around the clock.',
        metrics: [
          { value: '10', label: 'companies on one system' },
          { value: '1', label: 'shared lobby' },
          { value: 'Per tenant', label: 'access and billing' },
        ],
        lede: 'Ten companies share one campus, one lobby and one reception, but not their IT. The campus operator wanted to offer all of them a shared IT service, without any company ever seeing another company’s people or devices.',
        takeaways: [
          'One Spind system in the shared lobby serves ten tenant companies.',
          'Each company sees only its own drawers, employees and devices, and is billed on its own.',
          'Employees open their drawers with their own company badge or a QR code, around the clock.',
        ],
        about: {
          title: 'Ten companies under one roof',
          text: [
            'The campus operator runs a business park with offices for ten tenant companies and around 3,500 employees in total. The tenants range from a small engineering firm to the regional office of a large insurer.',
            'The operator provides the buildings, the reception, security and shared services such as meeting rooms and the canteen. IT is each tenant’s own business: every company has its own IT team or service provider, its own devices and its own rules.',
          ],
        },
        challenge: {
          title: 'A shared service nobody could share',
          text: [
            'Tenants kept asking the operator for help with device handovers. Couriers left laptops for new employees at the reception, repaired devices waited there for days, and the reception team signed for parcels it could not hand over.',
            'A shared IT service made sense, but not as a shelf behind the reception. Each company may only see its own employees and devices, and no company wanted another tenant’s staff to handle its hardware.',
            'At the same time, the tenants’ IT teams were rarely on campus. Some came once a week, others only when a ticket made it necessary.',
          ],
          pains: [
            { who: 'employee', title: 'Parcels at the reception', text: 'New employees wait for their laptop at the reception, if it has arrived and if someone is there.' },
            { who: 'it', title: 'Trips to the campus', text: 'Tenant IT teams drive out for handovers that take a few minutes.' },
            { who: 'company', title: 'No clear responsibility', text: 'The reception signs for devices it does not own and cannot track.' },
          ],
        },
        needs: {
          title: 'One system, kept apart by company',
          items: [
            { title: 'Strict separation', text: 'Each company sees only its own drawers, employees, devices and history.' },
            { title: 'Each company’s own badge', text: 'Employees use the badge of their own company, or a QR code if their company has none.' },
            { title: 'Billing per tenant', text: 'The operator bills each company for the drawers and handovers it uses.' },
            { title: 'Open when the campus is', text: 'The lobby is open around the clock, and the locker should be too.' },
          ],
        },
        solution: {
          title: 'One Spind, ten tenants',
          text: [
            'One Spind system stands in the campus lobby with tenant-separated access. Each company gets its own drawers and its own space in our application, with its own roles and rules, and its IT team sees only its own employees, devices and log.',
            'Employees check in with their own company badge or a QR code, and Spind opens only the drawers their company has assigned to them. New employees collect their laptop on the first day, others swap a faulty device or return their equipment when they leave.',
            'The campus operator provides the infrastructure and fills the lockers on a fixed schedule with the devices the tenants’ IT teams and suppliers deliver. Billing runs per tenant, so every company pays for what it uses.',
          ],
          setup: [
            { label: 'Lockers', value: 'One Spind system in the shared lobby' },
            { label: 'Modules', value: 'Otto with the screen, Lotte, Bruno and Greta' },
            { label: 'Access', value: 'Each company’s own badge or a QR code' },
            { label: 'Fills and empties', value: 'The campus operator, on a fixed schedule' },
            { label: 'Kept apart', value: 'Drawers, roles, log and billing per tenant' },
          ],
        },
        moment: {
          title: 'A first day on campus',
          text: 'A new employee of one tenant collects their laptop before their first meeting, as that company’s IT team sees it.',
          locker: 'Campus lobby · Tenant 4',
          entries: [
            { time: 'Fri 14:10', event: 'Pickup requested', detail: 'Tenant 4 IT · laptop for a new hire' },
            { time: 'Fri 16:35', event: 'Drawer 21 filled', detail: 'Campus operator · laptop SN …5520' },
            { time: 'Mon 08:12', event: 'Drawer 21 opened', detail: 'New employee, tenant 4 · QR code' },
            { time: 'Mon 08:12', event: 'Laptop taken', detail: 'SN …5520 · assigned to the employee' },
          ],
        },
        rollout: {
          title: 'Three tenants first, then the campus',
          text: 'The operator started with the three tenants that asked first and opened the system to every company on the campus after that.',
          phases: [
            { when: 'Week 1', title: 'Plan', text: 'The operator and the first tenants agreed on roles, drawer sizes, filling times and billing.' },
            { when: 'Week 2', title: 'Connect', text: 'Spind was set up with one space per tenant and linked to each company’s badges.' },
            { when: 'Weeks 3–6', title: 'Prepare', text: 'Our team built the locker system, and each tenant’s IT team set its own rules and drawers.' },
            { when: 'Weeks 7–8', title: 'Go live', text: 'Our field partner installed Spind in the lobby, and the first tenants handed over devices through it.' },
          ],
        },
        results: {
          title: 'The same service for every tenant',
          text: [
            'Every tenant now offers its employees the same IT service around the clock, from the same lobby. New employees pick up their laptop on their first day, and leavers return their equipment on their last, without anyone waiting at the reception.',
            'The companies stay responsible for their own employees and devices, and none of them ever sees another company’s drawers. The operator provides the infrastructure, fills the lockers on a fixed schedule and bills each tenant for what it uses.',
            'For the operator, the shared IT service has become part of what the campus offers, next to meeting rooms and the canteen.',
          ],
          compare: [
            ['Devices wait at the reception', 'Each tenant’s own drawers in the lobby'],
            ['Tenant IT drives out for every handover', 'Pickup with the company badge, any time'],
            ['No shared service, no separation', 'One system, strictly separated by tenant'],
            ['Unclear who is responsible', 'Clear roles, a full log and billing per tenant'],
          ],
        },
        quote: { text: 'We offer every tenant the same IT service, and no company ever sees another company’s devices.', role: 'Managing director, campus operator' },
        voice: { text: 'Our new colleagues get their laptop in the lobby on day one, and we don’t have to drive out for it.', role: 'IT lead, tenant company' },
        next: {
          title: 'More tenants, more modules',
          text: 'The operator plans to add modules as new tenants move in, and to offer the shared IT service as part of every new lease.',
        },
      },
    ],
  },


  roles: {
    title: 'Who does what',
    items: [
      { title: 'Employee', text: 'Opens the right drawer with a badge, QR code or PIN, any time.' },
      { title: 'IT team', text: 'Creates and follows every request in our application.' },
      { title: 'Field partner', text: 'Fills the drawers and collects returned devices.' },
    ],
  },

  pricing: {
    title: 'Pricing that fits your setup',
    text: 'Every Spind is priced for your sites, devices and use cases, and filling the lockers yourself lowers the price, so we put together your offer after a short call.',
    cta: 'Book a call',
  },

  goLive: {
    title: 'Go live in 8 weeks',
    /** Week ruler above the timeline (desktop): "Week 1" … "Week 8". */
    week: 'Week',
    intro: '',
    phases: [
      { label: 'Week 1', from: 1, to: 1, title: 'Plan', text: 'We map your sites, devices and handover flows in one workshop.' },
      { label: 'Week 2', from: 2, to: 2, title: 'Connect', text: 'We link Spind to your sign-in, your MDM and your asset records.' },
      { label: 'Weeks 3–6', from: 3, to: 6, title: 'Prepare', text: 'We build your locker, set up the drawers and train your team.' },
      { label: 'Weeks 7–8', from: 7, to: 8, title: 'Go live', text: 'Our field partner installs Spind and runs the first handovers with you.' },
    ],
  },

  video: {
    title: 'See Spind in action',
    intro: '',
    /** Paste the video file URL (mp4) and a poster image here once the film is ready. Empty shows the placeholder. */
    src: '',
    poster: '/images/video-poster.jpg',
    play: 'Play the Spind video',
    close: 'Close video',
    placeholder: '',
  },

  faq: {
    title: 'FAQ',
    items: [
      { q: 'What is Spind?', a: 'A smart locker for company IT: employees pick up, return and swap devices around the clock, at every site, while IT sees every handover.' },
      { q: 'Is Spind a device shop or a vending machine?', a: 'No, you keep buying your own devices and Spind hands them over, so it is neither a shop nor a vending machine for accessories.' },
      { q: 'Which companies is Spind made for?', a: 'Companies where devices change hands often: many sites, shift work, hybrid teams or a campus shared by several companies.' },
      { q: 'Which handovers can Spind take over?', a: 'Faulty device swaps, loan devices, lost devices, rollouts, onboarding, offboarding returns and IT service at sites without IT staff.' },
      { q: 'Does Spind replace our IT service desk?', a: 'No, IT still decides who gets which device, and Spind takes over the handover itself, so IT only approves and follows the request.' },
      { q: 'How much IT time does Spind save?', a: 'That depends on how many handovers you run, and our business case calculator works it out from your own numbers in a minute.' },
      { q: 'What does it cost?', a: 'Pricing depends on your sites, devices and use cases, so we put together your offer after a short call.' },
      { q: 'How long until we are live?', a: 'About 8 weeks from the first workshop to the first handovers, and you can start with one module at one site.' },
    ],
  },

  contact: {
    title: 'Plan your first Spind site in one call',
    intro: 'Show us your sites and devices, and in 30 minutes we will show you how Spind fits and what a pilot needs.',
    form: {
      name: 'Full name',
      company: 'Company',
      email: 'Work email',
      sites: 'Number of sites',
      message: 'Message',
      optional: 'optional',
      submit: 'Send request',
      fewer: 'Fewer sites',
      moreSites: 'More sites',
      // Neutral hints in the empty fields (no names of people or companies).
      placeholders: {
        name: 'First and last name',
        company: 'Company name',
        email: 'name@company.com',
        sites: '5',
        message: 'Tell us about your sites and how many devices change hands each month.',
      },
      sending: 'Sending',
      success: 'Thank you, your request is on its way.',
      failure: 'Something went wrong, please email us directly.',
      mailtoNote: 'Your email app will open with the request filled in.',
      errors: {
        required: 'Please fill in this field.',
        email: 'Please enter a valid work email, for example name@company.com.',
        sites: 'Please enter a whole number of 1 or more.',
        summary: 'Please check the highlighted fields.',
      },
      subject: 'Spind call request',
    },
  },

  /** Partner application page (/partners), from Pera's request of 2026-11-27: partners worldwide apply to work with us. */
  partnerPage: {
    label: 'Partner programme',
    meta: 'Become a Spind partner: field service, reseller, service, staging, erase and logistics partners worldwide, for device as a service at every client site.',
    title: 'Become a Spind partner, wherever you work',
    intro: 'Our clients run sites in many countries. Together with partners like you, we hand over, prepare, wipe and move their devices at every one of them.',
    typesTitle: 'Who we are looking for',
    nextTitle: 'What happens next',
    next: ['We read every application and reply within a week.', 'In a short call we check where and how we can work together.', 'If your system has an API, we look at connecting it to ours.'],
    form: {
      company: 'Company',
      website: 'Website',
      name: 'Full name',
      email: 'Work email',
      countries: 'Countries you work in',
      types: 'What you offer',
      typesHint: 'Choose all that apply',
      api: 'Can your system connect to ours by API?',
      apiOptions: ['Yes', 'No', 'Not sure'],
      message: 'Tell us more',
      optional: 'optional',
      submit: 'Send application',
      placeholders: {
        company: 'Company name',
        website: 'company.com',
        name: 'First and last name',
        email: 'name@company.com',
        countries: 'e.g. Germany, Austria, Poland',
        message: 'Your team size, certifications, the systems you use, anything that helps us understand your work.',
      },
      sending: 'Sending',
      success: 'Thank you, your application is on its way. We reply within a week.',
      failure: 'Something went wrong, please email us directly.',
      mailtoNote: 'Your email app will open with the application filled in.',
      errors: {
        required: 'Please fill in this field.',
        email: 'Please enter a valid work email, for example name@company.com.',
        types: 'Please choose at least one.',
        summary: 'Please check the highlighted fields.',
      },
      subject: 'Spind partner application',
    },
  },

  footer: {
    callTitle: 'Plan your Spind with us',
    callText: 'A 30-minute call: your sites, your use cases and what a pilot would look like.',
    callCta: 'Book a call',
    byline: 'Spind',
    impressum: 'Impressum',
    privacy: 'Privacy',
    rightsOwner: 'Spind',
    rights: 'All rights reserved.',
    copyright: 'Copyright',
    legalNav: 'Legal',
    pageNav: 'Sections',
    pricing: 'Pricing',
    faq: 'FAQ',
  },

  legal: {
    impressum: {
      title: 'Impressum',
      description: 'Legal notice for the Spind website.',
      intro: [
        'Information pursuant to § 5 of the German Digital Services Act (DDG) and the Serbian Law on Electronic Commerce.',
      ],
      sections: [
        {
          heading: 'Provider',
          body: [
            'Cimet Software d.o.o.',
            'Trg slobode 2',
            '21000 Novi Sad',
            'Serbia',
          ]
        },
        {
          heading: 'Represented by',
          body: [
            'Pera Jovicki, CEO',
          ]
        },
        {
          heading: 'Contact',
          body: [
            'Phone: +381 60 6001642',
            'Email: hello@cimet.rs',
          ]
        },
        {
          heading: 'Register entry',
          body: [
            'Registered with the Serbian Business Registers Agency (Agencija za privredne registre, APR).',
            'Company registration number (matični broj): 20632879',
          ]
        },
        {
          heading: 'Tax ID',
          body: [
            'Tax identification number (PIB): 106567957',
          ]
        },
        {
          heading: 'Responsible for content',
          body: [
            'Dario Savanović, address as above',
          ]
        },
        {
          heading: 'Consumer dispute resolution',
          body: [
            'Our offering is aimed exclusively at businesses. We are neither willing nor obliged to take part in dispute resolution proceedings before a consumer arbitration board.',
          ]
        },
        {
          heading: 'Liability for content',
          body: [
            'We create the content of this website with great care, but we cannot guarantee that it is correct, complete or up to date. As a service provider we are responsible for our own content on these pages under general law. We are not obliged to monitor third-party information that is transmitted or stored, or to look for circumstances that indicate illegal activity. Obligations to remove or block information under general law remain unaffected; liability in this respect only begins once we become aware of a specific infringement. As soon as we do, we will remove the content immediately.',
          ]
        },
        {
          heading: 'Liability for links',
          body: [
            'This website contains links to external websites whose content we do not control, so we cannot accept liability for it. The provider or operator of each linked page is responsible for its content. We checked the linked pages for possible legal violations when we added the links and found no illegal content at that time. Permanent monitoring of linked pages is not reasonable without concrete evidence of an infringement. If we become aware of an infringement, we will remove the link immediately.',
          ]
        },
        {
          heading: 'Copyright',
          body: [
            'The content and works on this website created by Cimet Software d.o.o. are protected by copyright. Reproduction, editing, distribution and any use beyond the limits of copyright law require our prior written consent. Where content was not created by us, the copyrights of third parties are respected and such content is marked as such. If you nevertheless notice a copyright infringement, please let us know and we will remove the content immediately.',
          ]
        },
      ]
    },
    privacy: {
      title: 'Privacy',
      description: 'Privacy policy for the Spind website.',
      intro: [
        'This privacy policy explains what personal data we process when you visit this website or contact us, why we do so and what rights you have. Personal data is any information that relates to an identified or identifiable person.',
        'We process personal data in accordance with the Serbian Law on Personal Data Protection (Zakon o zaštiti podataka o ličnosti, "ZZPL", Official Gazette of the Republic of Serbia No. 87/2018) and, where it applies to us, the EU General Data Protection Regulation (GDPR). Where this policy refers to an article of the GDPR, the corresponding provision of the ZZPL also applies.',
      ],
      sections: [
        {
          heading: 'Controller',
          body: [
            'The controller responsible for data processing on this website is:',
            'Cimet Software d.o.o., Trg slobode 2, 21000 Novi Sad, Serbia',
            'Represented by: Pera Jovicki, CEO',
            'Email: hello@cimet.rs, Phone: +381 60 6001642',
          ]
        },
        {
          heading: 'Data protection contact',
          body: [
            'For any questions about data protection, or to exercise your rights, you can contact us at compliance@cimet.rs.',
          ]
        },
        {
          heading: 'Hosting and server log files',
          body: [
            'This website is hosted on Cloudflare Pages, a service of Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA. When you visit the website, Cloudflare automatically collects information that your browser transmits, such as the IP address, date and time of the request, the page requested, the referrer URL, browser type and version, and operating system. This data is technically required to deliver the website and to protect it against attacks and misuse. The legal basis is Art. 6 (1) (f) GDPR; our legitimate interest lies in the secure and reliable operation of the website. We have concluded a data processing agreement with Cloudflare. Cloudflare is certified under the EU-U.S. Data Privacy Framework, and transfers to the USA are additionally covered by standard contractual clauses. Log data is deleted as soon as it is no longer needed for these purposes.',
          ]
        },
        {
          heading: 'Contact form and email',
          body: [
            'If you contact us via the contact form, the partner form or by email, we process the data you provide (such as name, company, email address, website and your message) to handle your enquiry and any follow-up questions. The legal basis is Art. 6 (1) (b) GDPR where your enquiry relates to a contract or pre-contractual measures, and otherwise Art. 6 (1) (f) GDPR, based on our legitimate interest in responding to enquiries.',
            'The forms on this website do not transmit your data to us or to any third party directly. When you submit a form, your own email program opens with a prepared message addressed to us, which you then send yourself. Your data therefore reaches us only as an email. Emails are processed in Microsoft 365, which we use for email and internal communication. Providing your data is voluntary, but without it we cannot answer your enquiry. We delete the data once your enquiry has been fully handled, unless statutory retention obligations require us to keep it longer.',
          ]
        },
        {
          heading: 'Cookies and tracking',
          body: [
            'This website does not set cookies and does not use analytics or tracking tools. Fonts are hosted on our own server, so no connection to third-party font providers is made when you load a page.',
          ]
        },
        {
          heading: 'Links to other websites',
          body: [
            'This website contains links to external websites. When you follow such a link, the privacy policy of the respective provider applies. We have no influence on how they process your data.',
          ]
        },
        {
          heading: 'Recipients and transfers outside the EEA',
          body: [
            'Cimet Software d.o.o. is based in Serbia, so personal data you send us is processed in Serbia. Serbia is not part of the European Economic Area; its data protection law, the ZZPL, is closely modelled on the GDPR.',
            'We only pass on personal data to service providers who support us in operating this website and handling enquiries (hosting and email), and only to the extent necessary. They process the data on our behalf under data processing agreements. Where a provider processes data outside Serbia or the EEA, we ensure an adequate level of protection, for example through an adequacy decision or standard contractual clauses. We do not sell personal data.',
          ]
        },
        {
          heading: 'Automated decision-making',
          body: [
            'We do not use automated decision-making or profiling.',
          ]
        },
        {
          heading: 'Your rights',
          body: [
            'You have the right to access the personal data we hold about you, to have it corrected or erased, to restrict its processing, to data portability and to object to processing based on Art. 6 (1) (f) GDPR. Where processing is based on your consent, you can withdraw it at any time with effect for the future. To exercise your rights, simply contact us using the details above.',
            'You also have the right to lodge a complaint with a data protection supervisory authority. In Serbia, this is the Commissioner for Information of Public Importance and Personal Data Protection (Poverenik za informacije od javnog značaja i zaštitu podataka o ličnosti), Bulevar kralja Aleksandra 15, 11000 Belgrade, www.poverenik.rs. If you are located in the EU, you can also contact the supervisory authority in the member state of your residence, place of work or the place of the alleged infringement.',
          ]
        },
        {
          heading: 'SSL/TLS encryption',
          body: [
            'For security reasons, this website uses SSL/TLS encryption to protect the transmission of content such as enquiries you send to us. You can recognise an encrypted connection by the lock icon in your browser and the address starting with https://.',
          ]
        },
        {
          heading: 'Changes to this policy',
          body: [
            'We may update this privacy policy when our website or the legal requirements change. The version published on this page applies. Last updated: 2 December 2026.',
          ]
        },
      ]
    },
    back: 'Back to the homepage',
  },
};

export type SiteContent = typeof en;

/**
 * "Case studies" menu: built from the stories, one column per industry, so a visitor finds a story from their own
 * industry in one click. Shown only when there are stories to show (same rule as the customer story pages).
 */
function withCaseStudies(c: SiteContent): SiteContent {
  if (!showStories) return c;
  const industries = [...new Set(c.proof.stories.map((s) => s.industry))];
  const title = (k: string) => c.solutions.items.find((i) => i.slug === k)?.title ?? k;
  c.nav.groups.push({
    id: 'case-studies',
    label: c.nav.caseStudies.label,
    // One section, "Case studies", with every story as a link named by the type of company (no figures), two per row.
    columns: [{
      title: c.nav.caseStudies.label,
      wide: true,
      items: industries.flatMap((ind) => c.proof.stories.filter((s) => s.industry === ind))
        .map((s) => ({ label: s.type, footerLabel: s.type, text: s.solutions.map(title).join(', '), href: `/customers/${s.slug}`, icon: `ind-${s.industryKey}` })),
    }],
    feature: c.nav.caseStudies.feature,
  } as (typeof c.nav.groups)[number]);
  return c;
}

const content: Record<string, SiteContent> = { en: withCaseStudies(en), de: withCaseStudies(de) };

export function getContent(locale?: string): SiteContent {
  return content[locale ?? 'en'] ?? content.en;
}
