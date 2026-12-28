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
  specifications: Record<string, string>;
  imageAlt: string;
  faqs: Array<{ question: string; answer: string }>;
}

export const KONGSBERG_MODULE_PRESETS: KongsbergModulePreset[] = [
  {
    id: 'rcu502',
    itemNumber: 74,
    productTitle: 'Kongsberg RCU502 (330924) Remote Controller Unit',
    brandName: 'Kongsberg',
    modelNumber: 'RCU502',
    partNumber: '330924',
    suggestedSku: '330924',
    primaryKeyword: 'kongsberg rcu502',
    keywords: [
      'Kongsberg RCU502',
      'RCU502 330924',
      'Kongsberg 330924',
      'RCU502 price',
      'used RCU502',
      'remote controller unit',
    ],
    alternatePartNumbers: ['RCU-502', 'RCU 502', '330924'],
    slug: 'kongsberg-rcu502-330924-remote-controller-unit',
    metaTitle: 'Kongsberg RCU502 330924 Remote Controller Unit',
    metaDescription:
      'Kongsberg RCU502 (330924) remote controller unit from Alang, India. Send your revision and label photo for a quote. Worldwide dispatch.',
    summary:
      'The Kongsberg RCU502 (330924) is a remote controller unit for marine automation systems, running control functions and remote I/O communication.',
    description:
      'The Kongsberg RCU502 is a remote controller unit used in Kongsberg marine automation systems. It runs control functions and works with remote I/O modules. If you are replacing a failed controller, match the part number and revision before you order.\n\nBefore you order: check the model (RCU502 or RCU502i, part 421768), hardware revision, and software or configuration needs. A replacement controller may need loading by a qualified service engineer.\n\nCorona Marine Parts supplies from Alang and Bhavnagar, India, with worldwide dispatch. Your quote states the condition (new, unused surplus or used), inspection findings and written warranty terms. Availability is confirmed at the time of quote. Corona Marine Parts is an independent supplier and not an authorised Kongsberg distributor.',
    compatibleWith: 'Kongsberg K-Chief & AutoChief marine automation systems (confirm part # 330924 vs RCU502i 421768)',
    specifications: {
      Brand: 'Kongsberg',
      Model: 'RCU502',
      'Part Number': '330924',
      Type: 'Remote controller unit',
      Revision: 'Confirmed from unit label at quotation',
    },
    imageAlt: 'Kongsberg RCU502 330924 front view',
    faqs: [
      {
        question: 'Is the RCU502 the same as the RCU502i?',
        answer: 'No, they have different part numbers. Confirm compatibility before swapping.',
      },
      {
        question: 'Does it come with vessel software?',
        answer: 'Do not assume so. Ask us to confirm what is on the unit offered.',
      },
      {
        question: 'Do you ship outside India?',
        answer: 'Yes. Send your destination port or address and we will quote international air courier or freight dispatch from Bhavnagar, Gujarat.',
      },
    ],
  },
  {
    id: 'rtb420',
    itemNumber: 75,
    productTitle: 'Kongsberg RTB420 (326843) Remote Termination Board',
    brandName: 'Kongsberg',
    modelNumber: 'RTB420',
    partNumber: '326843',
    suggestedSku: '326843',
    primaryKeyword: 'kongsberg rtb420',
    keywords: [
      'Kongsberg RTB420',
      'RTB420 326843',
      'Kongsberg 326843',
      'remote termination board',
    ],
    alternatePartNumbers: ['RTB-420', 'RTB 420', '326843'],
    slug: 'kongsberg-rtb420-326843-termination-board',
    metaTitle: 'Kongsberg RTB420 326843 Remote Termination Board',
    metaDescription:
      'Kongsberg RTB420 (326843) remote termination board for marine automation. Single or bulk enquiries. Quote from Alang, India.',
    summary:
      'Kongsberg RTB420 (326843) remote termination board for Kongsberg marine automation cabinets; single and bulk enquiries welcome.',
    description:
      'The RTB420 is a remote termination board used in Kongsberg marine automation systems. When replacing one, the board revision and terminal layout matter. Send clear photos of the existing board and its label. Single and bulk vessel enquiries are welcome.\n\nBefore you order: check for bent pins, damaged terminals and corrosion, and compare the revision.\n\nCorona Marine Parts supplies from Alang and Bhavnagar, India, with worldwide dispatch. Your quote states the condition (new, unused surplus or used), inspection findings and written warranty terms. Corona Marine Parts is an independent supplier and not an authorised Kongsberg distributor.',
    compatibleWith: 'Kongsberg RIO 420 remote termination assemblies (verify part # 326843 & board revision)',
    specifications: {
      Brand: 'Kongsberg',
      Model: 'RTB420',
      'Part Number': '326843',
      Type: 'Remote termination board',
      'Revision & Terminal Layout': 'Confirmed from unit label & close-up photos',
    },
    imageAlt: 'Kongsberg RTB420 326843 termination board top view',
    faqs: [
      {
        question: 'Is the RTB420 an I/O module?',
        answer: 'No, it is a termination board.',
      },
      {
        question: 'Can I order several boards?',
        answer: 'Yes, send the quantity and we will confirm what is available.',
      },
    ],
  },
  {
    id: 'rdior420',
    itemNumber: 76,
    productTitle: 'Kongsberg RDIOR420 (306713) Digital I/O and Relay Module',
    brandName: 'Kongsberg',
    modelNumber: 'RDIOR420',
    partNumber: '306713',
    suggestedSku: '306713',
    primaryKeyword: 'kongsberg rdior420',
    keywords: [
      'Kongsberg RDIOR420',
      'RDIOR420 306713',
      'Kongsberg 306713',
      'Kongsberg relay module',
      'digital I/O and relay module',
    ],
    alternatePartNumbers: ['RDIOR-420', 'RDIOR 420', '306713'],
    slug: 'kongsberg-rdior420-306713-digital-io-relay-module',
    metaTitle: 'Kongsberg RDIOR420 306713 Digital I/O Relay Module',
    metaDescription:
      'Kongsberg RDIOR420 (306713): 16 digital I/O and 16 relay channels, 24 VDC. Request a quote from Alang, India. Worldwide dispatch.',
    summary:
      'Kongsberg RDIOR420 (306713) combines 16 solid-state digital I/O channels and 16 NC/NO relay switching channels at 24 VDC.',
    description:
      'The RDIOR420 combines digital signals and relay switching in one module for Kongsberg automation systems. Sixteen solid-state channels can be set as input or output, and 16 relay channels offer NC or NO contacts.\n\nBefore you order: check part number 306713, hardware revision, relay loads in your circuit and connector condition.\n\nCorona Marine Parts supplies from Alang and Bhavnagar, India, with worldwide dispatch. Your quote states the condition (new, unused surplus or used), inspection findings and written warranty terms. Corona Marine Parts is an independent supplier and not an authorised Kongsberg distributor.',
    compatibleWith: 'Kongsberg RIO 420 24 VDC digital & relay loops (verify part # 306713 & revision)',
    specifications: {
      Brand: 'Kongsberg',
      Model: 'RDIOR420',
      'Part Number': '306713',
      'Solid-State Channels': '16 DI or DO',
      'Relay Channels': '16, NC or NO',
      Supply: '24 VDC (18 to 31.2 V)',
      'Typical Power': '8 W',
      'RBUS Connectors': '2 x 9-pin male D-Sub, RS485',
      'Power Terminals': 'Screw, 2.5 mm²',
    },
    imageAlt: 'Kongsberg RDIOR420 306713 relay module',
    faqs: [
      {
        question: 'What is the difference from the RMP420?',
        answer: 'The RDIOR420 handles digital and relay channels. The RMP420 handles mixed analogue and digital signals.',
      },
      {
        question: 'What supply voltage does the RDIOR420 use?',
        answer: 'It operates on 24 VDC (18 to 31.2 V) with 8 W typical power consumption.',
      },
      {
        question: 'How do you confirm connector and unit condition before dispatch?',
        answer: 'We inspect D-Sub and screw terminals, verify the 306713 label/revision, and send unit photos with written condition details before dispatch.',
      },
    ],
  },
  {
    id: 'rmp420',
    itemNumber: 77,
    productTitle: 'Kongsberg RMP420 (306712) Remote Multipurpose I/O Module',
    brandName: 'Kongsberg',
    modelNumber: 'RMP420',
    partNumber: '306712',
    suggestedSku: '306712',
    primaryKeyword: 'kongsberg rmp420',
    keywords: [
      'Kongsberg RMP420',
      'RMP420 306712',
      'Kongsberg 306712',
      'RMP420 I/O module',
      'K-Chief I/O module',
      'multipurpose I/O module',
    ],
    alternatePartNumbers: ['RMP-420', 'RMP 420', '306712'],
    slug: 'kongsberg-rmp420-306712-io-module',
    metaTitle: 'Kongsberg RMP420 306712 I/O Module | Spares India',
    metaDescription:
      'Kongsberg RMP420 (306712) 32-channel I/O module for marine automation. Send revision and quantity for a quote from Alang, India.',
    summary:
      'Kongsberg RMP420 (306712) 32-channel software-configurable multipurpose I/O module (AI, AO, DI, DO, RTD) on 24 VDC.',
    description:
      'The RMP420 is a multipurpose I/O module for alarm monitoring and integrated control systems. Its 32 field channels are configured individually in software, so one module can handle mixed analogue and digital signals.\n\nBefore you order: check that you need the RMP420 (306712) and not the RMP420S or RMP422. Send the revision and firmware shown on your unit.\n\nCorona Marine Parts supplies from Alang and Bhavnagar, India, with worldwide dispatch. Your quote states the condition (new, unused surplus or used), inspection findings and written warranty terms. Corona Marine Parts is an independent supplier and not an authorised Kongsberg distributor.',
    compatibleWith: 'Kongsberg K-Chief / RIO 420 dual redundant 24 VDC process bus (not RMP420S or RMP422)',
    specifications: {
      Brand: 'Kongsberg',
      Model: 'RMP420',
      'Part Number': '306712',
      Channels: '32, software configurable',
      'Signal Types': 'AI, AO, DI, DO, RTD',
      'Pulse / Frequency Inputs': '2 channels',
      Supply: '24 VDC (18 to 31.2 V)',
      'Host Interface': 'Dual redundant process bus',
    },
    imageAlt: 'Kongsberg RMP420 306712 module',
    faqs: [
      {
        question: 'How many channels does the RMP420 have?',
        answer: 'It has 32 field channels.',
      },
      {
        question: 'Can it replace an RDIOR420?',
        answer: 'Do not treat them as interchangeable. The RDIOR420 has relay channels and a different part number.',
      },
    ],
  },
  {
    id: 'rhub200-5',
    itemNumber: 78,
    productTitle: 'Kongsberg RHUB200-5 (603442) RBUS Hub and Repeater',
    brandName: 'Kongsberg',
    modelNumber: 'RHUB200-5',
    partNumber: '603442',
    suggestedSku: '603442',
    primaryKeyword: 'kongsberg rhub200-5',
    keywords: [
      'Kongsberg RHUB200-5',
      'RHUB200-5 603442',
      'Kongsberg 603442',
      'RBUS hub',
      'RBUS hub and repeater',
    ],
    alternatePartNumbers: ['RHUB-200-5', 'RHUB 200-5', '603442'],
    slug: 'kongsberg-rhub200-5-603442-rbus-hub-module',
    metaTitle: 'Kongsberg RHUB200-5 603442 RBUS Hub and Repeater',
    metaDescription:
      'Kongsberg RHUB200-5 (603442) five-channel RBUS hub and repeater, RIO200 family. Send a label photo for a quote.',
    summary:
      'Five-channel Kongsberg RHUB200-5 (603442) RBUS hub and repeater in the RIO200 family.',
    description:
      'The RHUB200-5 is a hub and repeater in the RIO200 module family. It is used to distribute and extend the RBUS network between controllers and remote I/O.\n\nBefore you order: check the part number (603442), revision and how your RBUS segments are connected.\n\nCorona Marine Parts supplies from Alang and Bhavnagar, India, with worldwide dispatch. Your quote states the condition (new, unused surplus or used), inspection findings and written warranty terms. Corona Marine Parts is an independent supplier and not an authorised Kongsberg distributor.',
    compatibleWith: 'Kongsberg RIO200 & RBUS rail automation networks',
    specifications: {
      Brand: 'Kongsberg',
      Model: 'RHUB200-5',
      'Part Number': '603442',
      Family: 'RIO200',
      Function: 'RBUS hub and repeater',
      Channels: '5',
    },
    imageAlt: 'Kongsberg RHUB200-5 603442 RBUS hub',
    faqs: [
      {
        question: 'What does the RHUB200-5 do?',
        answer: 'It acts as a hub and repeater on the RBUS network.',
      },
      {
        question: 'Is it a serial interface module?',
        answer: 'No. For serial devices, see the RSER200-4.',
      },
    ],
  },
  {
    id: 'rser200-4',
    itemNumber: 79,
    productTitle: 'Kongsberg RSER200-4 (603444) Serial Line Interface Module',
    brandName: 'Kongsberg',
    modelNumber: 'RSER200-4',
    partNumber: '603444',
    suggestedSku: '603444',
    primaryKeyword: 'kongsberg rser200-4',
    keywords: [
      'Kongsberg RSER200-4',
      'RSER200-4 603444',
      'Kongsberg 603444',
      'Kongsberg serial module',
      'NMEA 0183 interface',
    ],
    alternatePartNumbers: ['RSER-200-4', 'RSER 200-4', '603444'],
    slug: 'kongsberg-rser200-4-603444-serial-interface-module',
    metaTitle: 'Kongsberg RSER200-4 603444 Serial Interface Module',
    metaDescription:
      'Kongsberg RSER200-4 (603444) four-channel isolated serial module: RS232, RS422, RS485. Request a quote from Alang, India.',
    summary:
      'Four-channel Kongsberg RSER200-4 (603444) isolated serial interface supporting RS232, RS422, RS485 and NMEA 0183.',
    description:
      'The RSER200-4 connects serial equipment to Kongsberg controllers. It has four isolated serial field channels and is part of the RIO200 module family.\n\nBefore you order: check part number 603444, the hardware revision and note which device and protocol is on each channel.\n\nCorona Marine Parts supplies from Alang and Bhavnagar, India, with worldwide dispatch. Your quote states the condition (new, unused surplus or used), inspection findings and written warranty terms. Corona Marine Parts is an independent supplier and not an authorised Kongsberg distributor.',
    compatibleWith: 'Kongsberg RIO200 serial & RCU controller networks',
    specifications: {
      Brand: 'Kongsberg',
      Model: 'RSER200-4',
      'Part Number': '603444',
      Family: 'RIO200',
      'Field Channels': '4, isolated',
      Standards: 'RS232, RS422, RS485, NMEA 0183',
      'Controller Links': 'RJ45 (P1 to P3)',
      Supply: '24 VDC via RBUS',
    },
    imageAlt: 'Kongsberg RSER200-4 603444 serial module',
    faqs: [
      {
        question: 'How many serial channels are there?',
        answer: 'Four.',
      },
      {
        question: 'Does it work with NMEA 0183 devices?',
        answer: 'It supports NMEA 0183. Confirm the channel settings for your device.',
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
