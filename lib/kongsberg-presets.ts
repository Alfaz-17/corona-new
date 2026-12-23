export interface KongsbergModulePreset {
  id: string;
  itemNumber: number;
  productTitle: string;
  brandName: string;
  modelNumber: string;
  partNumber: string;
  suggestedSku: string;
  primaryKeyword: string;
  keywords: string[];
  alternatePartNumbers: string[];
  slug: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  description: string;
  compatibleWith: string;
  imageAlt: string;
  faqs: Array<{ question: string; answer: string }>;
}

export const KONGSBERG_MODULE_PRESETS: KongsbergModulePreset[] = [
  {
    id: 'rcu502',
    itemNumber: 74,
    productTitle: 'Kongsberg RCU502 330924 Remote Controller Unit',
    brandName: 'Kongsberg',
    modelNumber: 'RCU502',
    partNumber: '330924',
    suggestedSku: '330924',
    primaryKeyword: 'kongsberg rcu502 330924 remote controller unit',
    keywords: [
      'Kongsberg RCU502 330924',
      'RCU502 remote controller unit',
      'RCU 502 module',
      'Kongsberg K-Chief controller',
      'RCU502 marine spare',
      'RCU-502',
    ],
    alternatePartNumbers: ['RCU-502', 'RCU 502', '330924'],
    slug: 'kongsberg-rcu502-330924-remote-controller-unit',
    metaTitle: 'Kongsberg RCU502 330924 Controller Unit | Corona Marine',
    metaDescription:
      'Reconditioned Kongsberg RCU502 (330924) remote controller unit from Alang, India. Request unit photos, revision, test status and price today.',
    summary:
      'Kongsberg RCU502 (330924) remote controller unit for marine automation systems, supplied from Alang, India.',
    description:
      'What it is: Kongsberg RCU502 is a remote controller unit used in Kongsberg marine automation and alarm monitoring systems.\nWhat it does: It executes real-time propulsion, machinery control, and alarm processing loops while communicating with remote I/O and serial interface modules over dual control buses.\nThis unit: Reconditioned condition (Part # 330924); revision code, quantity, physical inspection checks, and pre-dispatch unit photos are confirmed on quotation.\nCompatibility: Kongsberg K-Chief & AutoChief systems — match the exact 330924 part number and hardware revision against your existing module label (not interchangeable with RCU502i).\nSupply: Written warranty terms stated on quote, export packed for worldwide courier dispatch from Alang, India.\nAction: Send your label photo for a quote.',
    compatibleWith: 'Kongsberg K-Chief & AutoChief marine automation networks (verify part # 330924 & revision)',
    imageAlt: 'Kongsberg RCU502 Remote Controller Unit, front view',
    faqs: [
      {
        question: 'Is RCU502 the same as RCU502i?',
        answer: 'No. RCU502 (330924) and RCU502i carry different part numbers. Always match the exact number printed on your module label.',
      },
      {
        question: 'Can you confirm the hardware revision before purchase?',
        answer: 'Yes. Ask for a close-up nameplate/label photo with your enquiry and we will confirm the revision in writing.',
      },
      {
        question: 'Do you ship outside India?',
        answer: 'Yes. Send your destination port or address and we will quote international air courier or freight options from Bhavnagar, Gujarat.',
      },
    ],
  },
  {
    id: 'rtb420',
    itemNumber: 75,
    productTitle: 'Kongsberg RTB420 326843 Remote Termination Board',
    brandName: 'Kongsberg',
    modelNumber: 'RTB420',
    partNumber: '326843',
    suggestedSku: '326843',
    primaryKeyword: 'kongsberg rtb420 326843 termination board',
    keywords: [
      'Kongsberg RTB420 326843',
      'RTB420 termination board',
      'RTB 420 board',
      'RTB420 remote IO termination',
      'RTB420 marine spare',
    ],
    alternatePartNumbers: ['RTB-420', 'RTB 420', '326843'],
    slug: 'kongsberg-rtb420-326843-termination-board',
    metaTitle: 'Kongsberg RTB420 326843 Termination Board | Corona Marine',
    metaDescription:
      'Reconditioned Kongsberg RTB420 (326843) remote termination board from Alang, India. Request unit photos, revision, test status and price today.',
    summary:
      'Kongsberg RTB420 (326843) remote termination board for marine automation, supplied for single or bulk vessel orders.',
    description:
      'What it is: Kongsberg RTB420 is a remote termination board used in Kongsberg RIO 420 marine automation racks.\nWhat it does: It provides passive field wiring termination and clean signal distribution between shipboard sensor cables and compatible RIO I/O modules. Some catalogs mislabel this board as an active I/O module, so check the printed part number before ordering.\nThis unit: Reconditioned condition (Part # 326843); board revision, available quantity, terminal block inspection, and unit photos are shared prior to order.\nCompatibility: Kongsberg RIO 420 remote I/O assemblies — confirm part number 326843 and hardware revision against your installed unit label.\nSupply: Written warranty terms stated on quote, export packed for worldwide courier dispatch from Alang, India.\nAction: Send your label photo for a quote.',
    compatibleWith: 'Kongsberg RIO 420 remote I/O termination assemblies',
    imageAlt: 'Kongsberg RTB420 Remote Termination Board, front view',
    faqs: [
      {
        question: 'How do I confirm this is the right termination board?',
        answer: 'Compare the part number (326843) and revision on your installed board against our close-up nameplate photo.',
      },
      {
        question: 'Can I request a quote for multiple RTB420 units?',
        answer: 'Yes. Fleet and ship service company enquiries for single or multiple units are welcome — state your required quantity.',
      },
    ],
  },
  {
    id: 'rdior420',
    itemNumber: 76,
    productTitle: 'Kongsberg RDIOR420 306713 Digital I/O and Relay Module',
    brandName: 'Kongsberg',
    modelNumber: 'RDIOR420',
    partNumber: '306713',
    suggestedSku: '306713',
    primaryKeyword: 'kongsberg rdior420 306713 digital io relay module',
    keywords: [
      'Kongsberg RDIOR420 306713',
      'RDIOR420 digital IO module',
      'Kongsberg relay module',
      'RDIOR 420 spare',
      '306713 RIO module',
    ],
    alternatePartNumbers: ['RDIOR-420', 'RDIOR 420', '306713'],
    slug: 'kongsberg-rdior420-306713-digital-io-relay-module',
    metaTitle: 'Kongsberg RDIOR420 306713 Digital I/O Relay Module',
    metaDescription:
      'Reconditioned Kongsberg RDIOR420 (306713) digital I/O relay module from Alang, India. Request unit photos, revision, test status and price today.',
    summary:
      'Kongsberg RDIOR420 (306713) remote digital I/O and relay module for 24 VDC marine automation systems.',
    description:
      'What it is: Kongsberg RDIOR420 is a remote digital input, output, and relay module used in Kongsberg marine automation cabinets.\nWhat it does: Operating from a 24 VDC shipboard supply, it interfaces binary status contacts and relay switching outputs between machinery equipment and the remote I/O controller bus.\nThis unit: Reconditioned condition (Part # 306713); revision code, quantity, terminal inspection, and close-up unit photos are confirmed on quotation.\nCompatibility: Kongsberg RIO 420 24 VDC loops — verify part number 306713 and revision on your installed unit (do not assume swap compatibility with RDIO420S).\nSupply: Written warranty terms stated on quote, export packed for worldwide courier dispatch from Alang, India.\nAction: Send your label photo for a quote.',
    compatibleWith: 'Kongsberg RIO 420 remote I/O 24 VDC digital/relay loops',
    imageAlt: 'Kongsberg RDIOR420 Digital I/O Relay Module, front view',
    faqs: [
      {
        question: 'What supply voltage does the RDIOR420 use?',
        answer: 'It operates on a 24 VDC supply.',
      },
      {
        question: 'Is RDIOR420 interchangeable with RDIO420S?',
        answer: 'Do not assume interchangeability because part numbers differ; verify against your vessel automation manual and nameplate.',
      },
    ],
  },
  {
    id: 'rmp420',
    itemNumber: 77,
    productTitle: 'Kongsberg RMP420 306712 Multipurpose I/O Module',
    brandName: 'Kongsberg',
    modelNumber: 'RMP420',
    partNumber: '306712',
    suggestedSku: '306712',
    primaryKeyword: 'kongsberg rmp420 306712 multipurpose io module',
    keywords: [
      'Kongsberg RMP420 306712',
      'RMP420 multipurpose IO module',
      'Kongsberg IO module',
      'RMP 420',
      '306712 RIO 420 spare',
    ],
    alternatePartNumbers: ['RMP-420', 'RMP 420', '306712'],
    slug: 'kongsberg-rmp420-306712-io-module',
    metaTitle: 'Kongsberg RMP420 306712 I/O Module | Corona Marine',
    metaDescription:
      'Used Kongsberg RMP420 (306712) multipurpose I/O module from Alang, India. Request unit photos, revision, test status and price today.',
    summary:
      'Kongsberg RMP420 (306712) 32-channel remote multipurpose I/O module for shipboard alarm and control systems.',
    description:
      'What it is: Kongsberg RMP420 is a 32-channel remote multipurpose I/O module used in Kongsberg K-Chief and RIO 420 marine automation systems.\nWhat it does: It configures 32 channels across digital input/output, analog I/O, potentiometer, and PT100 temperature inputs while communicating with main controllers over a single or dual 24 VDC remote I/O bus.\nThis unit: Used / reconditioned stock (confirm real condition grade on quote, Part # 306712); revision, quantity, inspection status, and nameplate photos are shared prior to dispatch.\nCompatibility: Kongsberg K-Chief / RIO 420 cabinets — match part number 306712 and revision strictly (not identical to RMP420S or RMP422).\nSupply: Written warranty terms stated on quote, packed for worldwide courier dispatch from Alang, India.\nAction: Send your label photo for a quote.',
    compatibleWith: 'Kongsberg K-Chief / RIO 420 24 VDC remote I/O bus',
    imageAlt: 'Kongsberg RMP420 Multipurpose I/O Module, front view',
    faqs: [
      {
        question: 'How many channels does the RMP420 have?',
        answer: 'It has 32 configurable multipurpose channels for digital, analog, potentiometer, and PT100 signals.',
      },
      {
        question: 'Is RMP420 the same as RMP420S or RMP422?',
        answer: 'No. They carry distinct part numbers and specifications; always order using the exact part number on your label.',
      },
    ],
  },
  {
    id: 'rhub200-5',
    itemNumber: 78,
    productTitle: 'Kongsberg RHUB200-5 603442 RBUS Hub and Repeater',
    brandName: 'Kongsberg',
    modelNumber: 'RHUB200-5',
    partNumber: '603442',
    suggestedSku: '603442',
    primaryKeyword: 'kongsberg rhub200-5 603442 rbus hub repeater',
    keywords: [
      'Kongsberg RHUB200-5 603442',
      'Kongsberg RBUS hub',
      'RHUB200 repeater',
      'RIO200 hub module',
      '603442 RBUS module',
    ],
    alternatePartNumbers: ['RHUB-200-5', 'RHUB 200-5', '603442'],
    slug: 'kongsberg-rhub200-5-603442-rbus-hub-module',
    metaTitle: 'Kongsberg RHUB200-5 603442 RBUS Hub | Corona Marine',
    metaDescription:
      'Reconditioned Kongsberg RHUB200-5 (603442) RBUS hub and repeater from Alang, India. Request unit photos, revision, test status and price today.',
    summary:
      'Five-channel Kongsberg RHUB200-5 (603442) RBUS hub and repeater from the RIO200 module family.',
    description:
      'What it is: Kongsberg RHUB200-5 is a five-channel galvanically isolated RBUS hub and repeater in the Kongsberg RIO200 family.\nWhat it does: It distributes and repeats communication signals cleanly between Kongsberg automation controllers and RBUS I/O rail segments across engine control rooms and machinery spaces.\nThis unit: Reconditioned condition (Part # 603442); hardware revision, available stock quantity, inspection notes, and nameplate photos are provided with your quotation.\nCompatibility: Kongsberg RIO200 & RBUS rail automation networks — confirm the 603442 part number and hardware revision against your existing label.\nSupply: Written warranty terms stated on quote, export packed for worldwide courier dispatch from Alang, India.\nAction: Send your label photo for a quote.',
    compatibleWith: 'Kongsberg RIO200 & RBUS rail automation networks',
    imageAlt: 'Kongsberg RHUB200-5 RBUS Hub and Repeater, front view',
    faqs: [
      {
        question: 'What function does the RHUB200-5 perform?',
        answer: 'It operates as a 5-channel galvanically isolated hub and repeater on the Kongsberg RBUS network.',
      },
      {
        question: 'Which hardware revision will I receive?',
        answer: 'We confirm the exact printed revision on the quotation along with a close-up photo of the unit label.',
      },
    ],
  },
  {
    id: 'rser200-4',
    itemNumber: 79,
    productTitle: 'Kongsberg RSER200-4 603444 Serial Line Interface Module',
    brandName: 'Kongsberg',
    modelNumber: 'RSER200-4',
    partNumber: '603444',
    suggestedSku: '603444',
    primaryKeyword: 'kongsberg rser200-4 603444 serial interface module',
    keywords: [
      'Kongsberg RSER200-4 603444',
      'Kongsberg serial interface',
      'NMEA 0183 interface module',
      'RIO200 serial module',
      '603444 RSER200 spare',
    ],
    alternatePartNumbers: ['RSER-200-4', 'RSER 200-4', '603444'],
    slug: 'kongsberg-rser200-4-603444-serial-interface-module',
    metaTitle: 'Kongsberg RSER200-4 603444 Serial Interface Module',
    metaDescription:
      'Reconditioned Kongsberg RSER200-4 (603444) serial line interface module from Alang, India. Request unit photos, revision, test status and price today.',
    summary:
      'Four-channel Kongsberg RSER200-4 (603444) isolated serial interface supporting RS232, RS422, RS485, and NMEA 0183.',
    description:
      'What it is: Kongsberg RSER200-4 is a four-channel galvanically isolated serial line interface module in the Kongsberg RIO200 automation family.\nWhat it does: Each isolated field channel configures independently for RS232, RS422, RS485, or NMEA 0183 bridge/machinery serial links and interfaces with up to three RCU controllers.\nThis unit: Reconditioned condition (Part # 603444); hardware revision, quantity, terminal checks, and unit label photos are provided with your quotation.\nCompatibility: Kongsberg RIO200 & RCU controller networks — verify part number 603444 and revision code on your installed unit nameplate.\nSupply: Written warranty terms stated on quote, export packed for worldwide courier dispatch from Alang, India.\nAction: Send your label photo for a quote.',
    compatibleWith: 'Kongsberg RIO200 serial & RCU controller networks',
    imageAlt: 'Kongsberg RSER200-4 Serial Line Interface Module, front view',
    faqs: [
      {
        question: 'Which serial standards does the RSER200-4 support?',
        answer: 'Each isolated field channel supports RS232, RS422, RS485, and NMEA 0183.',
      },
      {
        question: 'How many RCU controllers can connect to it?',
        answer: 'Up to three RCU controllers can connect via the module.',
      },
    ],
  },
];

export interface KongsbergFamilyHub {
  slug: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  intro: string;
  keywords: string[];
  matchRegexSource: string;
  modelsCovered: Array<{ model: string; partNumber: string; role: string }>;
  faqs: Array<{ question: string; answer: string }>;
}

export const KONGSBERG_FAMILY_HUBS: Record<string, KongsbergFamilyHub> = {
  'kongsberg-rio-420-modules': {
    slug: 'kongsberg-rio-420-modules',
    h1: 'Kongsberg RIO 420 I/O Modules (RMP420, RDIOR420, RTB420)',
    metaTitle: 'Kongsberg RIO 420 Modules | RMP420, RDIOR420, RTB420',
    metaDescription:
      'Source Kongsberg RIO 420 marine automation modules including RMP420 (306712), RDIOR420 (306713), and RTB420 (326843) from Alang, India. Request a quote.',
    eyebrow: 'Kongsberg Family Hub · RIO 420',
    intro:
      'Kongsberg RIO 420 remote I/O modules link machinery sensors, relays, and field signals back to vessel alarm and monitoring controllers over 24 VDC buses. Send the exact module label code and revision so Corona Marine Parts can confirm stock availability, condition, and export shipping from Alang, Gujarat.',
    keywords: [
      'Kongsberg RIO 420 modules',
      'Kongsberg RMP420 306712',
      'Kongsberg RDIOR420 306713',
      'Kongsberg RTB420 326843',
      'marine remote IO module supplier India',
    ],
    matchRegexSource: 'rmp[-_\\s]?420|rdior[-_\\s]?420|rtb[-_\\s]?420|rio[-_\\s]?420|306712|306713|326843|kongsberg.*i/o',
    modelsCovered: [
      { model: 'RMP420', partNumber: '306712', role: '32-channel multipurpose I/O module (digital, analog, PT100)' },
      { model: 'RDIOR420', partNumber: '306713', role: '24 VDC remote digital input/output and relay module' },
      { model: 'RTB420', partNumber: '326843', role: 'Remote field termination board (do not confuse with active I/O cards)' },
    ],
    faqs: [
      {
        question: 'Can RMP420, RMP420S, and RDIOR420 be swapped?',
        answer: 'No. Always order by the exact model and part number on the Kongsberg label (for example 306712 vs 306713) and verify revision compatibility.',
      },
      {
        question: 'Do you share close-up label and terminal photos before dispatch?',
        answer: 'Yes. Before you confirm any order, we share photos of the actual unit, part number nameplate, and terminal blocks.',
      },
    ],
  },
  'kongsberg-rio200-modules': {
    slug: 'kongsberg-rio200-modules',
    h1: 'Kongsberg RIO200 Modules (RHUB200-5, RSER200-4)',
    metaTitle: 'Kongsberg RIO200 Modules | RHUB200-5 & RSER200-4 Spares',
    metaDescription:
      'Kongsberg RIO200 automation spares including RHUB200-5 (603442) RBUS hub and RSER200-4 (603444) serial interface from Alang, India. Request a quote.',
    eyebrow: 'Kongsberg Family Hub · RIO200',
    intro:
      'The Kongsberg RIO200 family handles RBUS network distribution and isolated serial interfaces between bridge/engine room devices and RCU controllers. Share your unit part number and revision code to check availability and written condition terms.',
    keywords: [
      'Kongsberg RIO200 modules',
      'RHUB200-5 603442',
      'RSER200-4 603444',
      'Kongsberg RBUS hub',
      'Kongsberg NMEA 0183 serial interface',
    ],
    matchRegexSource: 'rhub[-_\\s]?200|rser[-_\\s]?200|rio[-_\\s]?200|603442|603444|rbus',
    modelsCovered: [
      { model: 'RHUB200-5', partNumber: '603442', role: '5-channel galvanically isolated RBUS hub and repeater' },
      { model: 'RSER200-4', partNumber: '603444', role: '4-channel isolated RS232/RS422/RS485/NMEA 0183 serial interface' },
    ],
    faqs: [
      {
        question: 'How do I check compatibility for RIO200 modules?',
        answer: 'Send a photo of the module nameplate showing both the 6-digit Kongsberg part number and hardware revision.',
      },
      {
        question: 'Do you ship urgently for vessels in port?',
        answer: 'Yes. We dispatch worldwide by international air courier or freight from Bhavnagar, Gujarat with export paperwork.',
      },
    ],
  },
  'kongsberg-rcu-controllers': {
    slug: 'kongsberg-rcu-controllers',
    h1: 'Kongsberg RCU Controllers (RCU502 & Control Units)',
    metaTitle: 'Kongsberg RCU Controllers | RCU502 330924 Marine Spares',
    metaDescription:
      'Source Kongsberg RCU remote controller units including RCU502 (330924) for marine automation systems from Alang, India. Ask for label photos and quote.',
    eyebrow: 'Kongsberg Family Hub · RCU Controllers',
    intro:
      'Kongsberg RCU remote controller units process real-time control loops and coordinate RIO200/RIO 420 remote I/O buses across K-Chief and vessel automation installations. Because variants such as RCU502 (330924) and RCU502i carry distinct part numbers, our team verifies every unit label before quoting.',
    keywords: [
      'Kongsberg RCU controller',
      'Kongsberg RCU502 330924',
      'Kongsberg K-Chief RCU',
      'remote controller unit marine spares',
    ],
    matchRegexSource: 'rcu[-_\\s]?50[0-9]|rcu[-_\\s]?controller|330924|421768|kongsberg.*controller|sau[-_\\s]?8810',
    modelsCovered: [
      { model: 'RCU502', partNumber: '330924', role: 'Remote controller unit interfacing with RIO and serial modules' },
      { model: 'RCU502i', partNumber: '421768 (verify label)', role: 'Variant controller — confirm exact label suffix before ordering' },
    ],
    faqs: [
      {
        question: 'Why must I check RCU502 vs RCU502i before ordering?',
        answer: 'RCU502 and RCU502i carry different part numbers and revisions; matching your existing nameplate avoids installation delays.',
      },
      {
        question: 'What information speeds up an RCU quote?',
        answer: 'Include the Kongsberg part number, revision printed on the side label, required quantity, and destination port.',
      },
    ],
  },
};

export const ALL_KONGSBERG_FAMILY_SLUGS = Object.keys(KONGSBERG_FAMILY_HUBS);
