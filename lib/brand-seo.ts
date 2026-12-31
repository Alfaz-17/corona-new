import { FaqEntry } from '@/lib/seo-faqs';
import { formatAbsoluteSeoTitle } from '@/lib/site-config';
import { formatBrandDisplayName } from '@/lib/utils';

export interface BrandSeoProfile {
  slug: string;
  name: string;
  eyebrow?: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  h1: string;
  intro: string;
  productFamilies: string[];
  identificationTips: string[];
  relatedCategories: { name: string; slug: string }[];
  matchPatterns: string[];
  faqs: FaqEntry[];
}

interface CompactBrandSpec {
  slug: string;
  name: string;
  titleFocus: string;
  summaryFocus: string;
  systemDomain: string;
  productFamilies: string[];
  relatedCategories: { name: string; slug: string }[];
  matchPatterns: string[];
  extraKeywords?: string[];
  identificationTip?: string;
  identificationTipsOverride?: string[];
  eyebrowOverride?: string;
  h1Override?: string;
  introOverride?: string;
  metaTitleOverride?: string;
  metaDescriptionOverride?: string;
  faqsOverride?: FaqEntry[];
}

function buildBrandProfile(spec: CompactBrandSpec): BrandSeoProfile {
  const display = spec.name;
  const familiesInline = spec.productFamilies.slice(0, 3).join(', ').toLowerCase();

  const intro =
    spec.introOverride ||
    (`Corona Marine Parts supplies ${display} ${spec.summaryFocus} for commercial ships, tankers, bulk carriers, and offshore support vessels from our facility in Bhavnagar near Alang Shipyard, Gujarat, India. ` +
      `Many vessels operate ${display} ${spec.systemDomain} where original factory parts are either discontinued or carry multi-week maker lead times. Sourcing directly from decommissioned ships in Alang as well as verified surplus stock, we supply inspected modules—including ${familiesInline}—in New, Unused Surplus, or Used condition with condition grading confirmed clearly on every quotation. ` +
      `Before packing and international dispatch by air courier or freight, our team checks each ${display} unit against your nameplate code, model suffix, hardware revision, and connector pin condition, and provides clear pre-dispatch photographs along with written warranty terms per order. We are an independent supplier unless explicitly stated otherwise.`);

  const metaTitle = spec.metaTitleOverride || `${display} ${spec.titleFocus} | Corona Marine`;
  const metaDescription =
    spec.metaDescriptionOverride ||
    `Inspected ${display} ${spec.summaryFocus} sourced in Alang, India. Condition stated in writing with worldwide shipping. Request a quote.`;

  const keywords = Array.from(
    new Set([
      `${display} marine spare parts`,
      `${display} ship automation spares`,
      `used ${display} marine parts`,
      `used ${display} marine parts India`,
      `${display} marine parts Alang`,
      ...(spec.extraKeywords || []),
      'Corona Marine Parts',
    ])
  );

  const identificationTips = spec.identificationTipsOverride || [
    spec.identificationTip ||
      `Send a clear photograph of the ${display} equipment nameplate showing the full model code, part number (P/N), and serial number.`,
    `Note the hardware or firmware revision printed on PCB labels or terminal housings so replacement boards match your rack version.`,
    `Share your vessel system type (bridge console, engine control room, switchboard, or cargo deck) to confirm signal and voltage compatibility.`,
  ];

  const faqs: FaqEntry[] = spec.faqsOverride || [
    {
      question: `How can I confirm a ${display} spare part fits my ship system?`,
      answer: `Email or submit via our quote form the exact ${display} model code, part number, and a nameplate photo. Our Bhavnagar technical team compares markings, terminals, and revision labels before quoting.`,
    },
    {
      question: `What condition are your ${display} parts supplied in?`,
      answer: `Depending on stock availability near Alang, we supply ${display} items in New, Unused Surplus, or Used condition. The exact condition grade, inspection findings, and warranty terms are stated in writing on every quote.`,
    },
    {
      question: `Do you ship ${display} marine spares outside India?`,
      answer: `Yes. We export ${display} electronics and mechanical spares from Gujarat, India worldwide via air courier and freight to Singapore, Dubai, Rotterdam, Piraeus, Houston, and major shipyards.`,
    },
  ];

  return {
    slug: spec.slug,
    name: display,
    eyebrow: spec.eyebrowOverride || 'Independent Marine Spares Supplier',
    metaTitle: formatAbsoluteSeoTitle(metaTitle, 60),
    metaDescription: metaDescription.length <= 160 ? metaDescription : metaDescription.slice(0, 157) + '...',
    keywords,
    h1: spec.h1Override || `${display} Marine Spare Parts`,
    intro,
    productFamilies: spec.productFamilies,
    identificationTips,
    relatedCategories: spec.relatedCategories,
    matchPatterns: spec.matchPatterns,
    faqs,
  };
}

const COMPACT_SPECS: CompactBrandSpec[] = [
  {
    slug: 'pr-electronics',
    name: 'PR electronics',
    titleFocus: 'Spares Supplier India',
    summaryFocus: 'signal conditioning modules and spares',
    systemDomain: 'signal conditioning equipment',
    productFamilies: ['Trip amplifiers', 'Isolation amplifiers', 'Signal converters', 'Power supplies', 'Displays'],
    relatedCategories: [{ name: 'Marine Automation', slug: 'marine-automation' }],
    matchPatterns: ['pr electronics', 'pr-electronics'],
    extraKeywords: ['PR electronics spares', 'PR 2231', 'PR 2237', 'PR electronics supplier India'],
    h1Override: 'PR electronics Modules and Spares',
    introOverride: 'Corona Marine Parts supplies PR electronics signal conditioning modules from Alang, India. Explore trip amplifiers, isolators, signal controllers, power supplies and display fronts for marine automation applications. Send the full model code and a nameplate photo so we can confirm the unit, condition and availability before quoting. We are an independent supplier.',
    metaTitleOverride: 'PR Electronics Spares Supplier India | Corona Marine',
    metaDescriptionOverride: 'Explore PR electronics modules and spares from Alang, India. Find PR 2231, PR 2237 and other signal modules. Send a label photo for a quote.',
    identificationTipsOverride: ['Photograph the front panel and side label, including the full model code.', 'Check the supply voltage, input and output ranges, terminal layout and any suffix.', 'For hazardous-area equipment, verify the applicable Ex marking and certificate with your responsible engineer.'],
  },
  {
    slug: 'kongsberg',
    name: 'Kongsberg',
    eyebrowOverride: 'Independent Marine Spares Supplier',
    titleFocus: 'Marine Spare Parts',
    h1Override: 'Kongsberg Marine Automation Spare Parts',
    metaTitleOverride: 'Kongsberg Marine Spare Parts | RCU502, RMP420 | Corona',
    metaDescriptionOverride:
      'Kongsberg RCU502, RMP420, RDIOR420, RTB420, RHUB200-5 and RSER200-4 spares from Alang, India. Send your part number for a quote.',
    introOverride:
      'Corona Marine Parts supplies Kongsberg automation spares from Alang and Bhavnagar, India, with worldwide dispatch. Our listed parts include remote controller units, I/O modules, termination boards, RBUS hubs and serial interface modules. Availability changes, so send us the part number and revision to get a current quote.',
    summaryFocus: 'automation modules, remote I/O cards, and bridge control electronics',
    systemDomain: 'AutoChief, K-Chief, and Norcontrol machinery automation systems',
    productFamilies: [
      'Remote controller units: RCU502 (330924) and vessel automation controllers',
      'RIO 420 remote I/O and relay modules: RMP420 (306712), RDIOR420 (306713), RTB420 (326843)',
      'RIO200 RBUS hubs and isolated serial interfaces: RHUB200-5 (603442), RSER200-4 (603444)',
      'AutoChief propulsion, K-Chief engine room monitoring and alarm units',
    ],
    relatedCategories: [
      { name: 'Engine Room Automation System', slug: 'engine-room-automation-system' },
      { name: 'PLC & I/O Modules', slug: 'plc-and-io-modules' },
      { name: 'Marine Automation', slug: 'marine-automation' },
      { name: 'Engine Alarm Systems', slug: 'engine-alarms' },
    ],
    identificationTipsOverride: [
      'Photograph the full nameplate, including model, part number and serial number.',
      'Note the hardware and software revision on the label.',
      'Tell us the vessel system where the part is fitted.',
      'Send the quantity and delivery port or country.',
    ],
    matchPatterns: ['kongsberg', 'norcontrol', 'autochief', 'k-chief', 'rcu502'],
    extraKeywords: [
      'Kongsberg spares supplier',
      'Kongsberg automation spares',
      'K-Chief spare parts',
      'Kongsberg parts India',
      'Kongsberg spares Alang',
      'Kongsberg RCU502 330924',
      'Kongsberg RMP420 306712',
      'Kongsberg RDIOR420 306713',
      'Kongsberg RTB420 326843',
      'Kongsberg RHUB200-5 603442',
      'Kongsberg RSER200-4 603444',
    ],
    faqsOverride: [
      {
        question: 'Are you an authorised Kongsberg distributor?',
        answer: 'No. We are an independent marine spare parts supplier.',
      },
      {
        question: 'How do I know a part fits my system?',
        answer: 'Send the part number, revision and a nameplate photo. We compare them before quoting.',
      },
      {
        question: 'Can I replace an RCU502 with an RCU502i?',
        answer:
          'Do not assume so. Confirm compatibility with your system documents or a qualified Kongsberg service engineer.',
      },
      {
        question: 'Do you supply used parts?',
        answer: 'Condition varies by item and is written on the quote.',
      },
      {
        question: 'Do you ship outside India?',
        answer: 'Yes, we dispatch worldwide.',
      },
      {
        question: 'Can I order a Kongsberg part that is not listed?',
        answer: 'Yes, send an enquiry. We will tell you whether we can source it.',
      },
    ],
  },
  {
    slug: 'abb',
    name: 'ABB',
    titleFocus: 'Marine Automation & Electrical Spares',
    summaryFocus: 'automation boards, drives, switchboard relays, and power modules',
    systemDomain: 'Advant OCS, turbocharger instrumentation, and marine switchboard systems',
    productFamilies: [
      'ABB Advant I/O modules, communication interfaces, and CPU racks',
      'ACS marine variable frequency drives (VFD) and control boards',
      'Generator protection relays, contactors, and circuit breaker spares',
      'Power supply units and shipboard motor control starters',
    ],
    relatedCategories: [
      { name: 'Marine Automation', slug: 'marine-automation' },
      { name: 'Industrial Electronics', slug: 'industrial-electronics' },
      { name: 'AVR Modules', slug: 'automatic-voltage-regulators' },
    ],
    matchPatterns: ['abb', 'advant'],
    extraKeywords: ['ABB marine automation spares', 'ABB Advant marine spares', 'ABB ship switchboard parts'],
  },
  {
    slug: 'siemens',
    name: 'Siemens',
    titleFocus: 'Marine PLC & Drive Spares',
    summaryFocus: 'SIMATIC PLCs, S7 I/O modules, HMI panels, and power supplies',
    systemDomain: 'engine room automation cabinets, cargo pump rooms, and switchboards',
    productFamilies: [
      'SIMATIC S7-300, S7-400, and S5 PLC processors and digital/analog cards',
      'SITOP 24V DC marine switchboard power supplies',
      'MICROMASTER / SINAMICS marine drive modules and operator panels',
      'Relay blocks, contactors, and Profibus communication couplers',
    ],
    relatedCategories: [
      { name: 'Marine Automation', slug: 'marine-automation' },
      { name: 'Industrial Electronics', slug: 'industrial-electronics' },
    ],
    matchPatterns: ['siemens', 'simatic', 'sitop', 's7-300', 's7-400', 's7-1200'],
    extraKeywords: ['Siemens SIMATIC marine spares', 'Siemens S7 marine PLC', 'Siemens SITOP power supply ship'],
  },
  {
    slug: 'rolls-royce',
    name: 'Rolls-Royce',
    titleFocus: 'Steering Gear & Marine Spares',
    summaryFocus: 'steering gear alarm panels, display units, autopilot, and pump controls',
    systemDomain: 'hydraulic steering gear, rudder angle feedback, and thruster control systems',
    productFamilies: [
      'Steering gear pump monitoring & alarm panels',
      'Marine display units (UN-912) and rudder angle indicator displays',
      'Autopilot pump control systems (including PCB L00121549)',
      'Dual pump duty/standby automation control panels and amplifiers',
    ],
    relatedCategories: [
      { name: 'Steering Gear & Rudder Panels', slug: 'steering-gear-panels' },
      { name: 'Hydraulic Components', slug: 'hydraulic' },
      { name: 'Marine Automation', slug: 'marine-automation' },
    ],
    matchPatterns: ['rolls-royce', 'rolls royce', 'royce dual pump', 'rolls marine', 'un-912', 'l00121549'],
    extraKeywords: ['Rolls-Royce UN-912 marine display', 'Rolls-Royce steering gear alarm panel', 'Rolls-Royce marine spares Alang'],
  },
  {
    slug: 'consilium',
    name: 'Consilium',
    titleFocus: 'Salwico Marine Fire Detection Spares',
    summaryFocus: 'Salwico fire alarm panels, loop processors, and engine room protection racks',
    systemDomain: 'Salwico CS3000, CS4000, NSAC1, and fixed marine fire detection systems',
    productFamilies: [
      'Consilium CS3000 and NSAC1 fire alarm control panels',
      'Salwico rack units and loop processor modules (UTK2, LPK2, SPK2)',
      'Engine room fire detection & protection control units',
      'Addressable smoke/heat detectors and bridge repeater panels',
    ],
    relatedCategories: [
      { name: 'Fire Detection & Alarm Spares', slug: 'fire-detection-spares' },
      { name: 'Fire & Safety Electronics', slug: 'fire-and-safety' },
    ],
    matchPatterns: ['consilium', 'salwico', 'cs3000', 'utk2', 'lpk2', 'spk2'],
    extraKeywords: ['Consilium Salwico CS3000 spares', 'Consilium SPK2 board', 'Salwico NSAC1 fire panel'],
    identificationTip: 'Include the Salwico module code (e.g. CS3000, NSAC1, UTK2, LPK2, SPK2) and any 6-digit board number such as 042101 from the PCB sticker.',
  },
  {
    slug: 'honeywell',
    name: 'Honeywell',
    titleFocus: 'Marine Automation & Safety Spares',
    summaryFocus: 'communication control units, tank gauging modules, and safety electronics',
    systemDomain: 'vessel automation loops, fire/gas safety monitors, and HVAC controls',
    productFamilies: [
      'Marine communication and control units (including TA3840C)',
      'Cargo tank pressure, temperature, and level transmitter modules',
      'Fire, flame, and hazardous gas detection electronics',
      'Differential pressure switches and valve position actuators',
    ],
    relatedCategories: [
      { name: 'Marine Automation', slug: 'marine-automation' },
      { name: 'Industrial Electronics', slug: 'industrial-electronics' },
      { name: 'Fire Detection & Alarm Spares', slug: 'fire-detection-spares' },
    ],
    matchPatterns: ['honeywell', 'ta3840c'],
    extraKeywords: ['Honeywell TA3840C marine unit', 'Honeywell marine automation obsolete spares'],
  },
  {
    slug: 'wartsila',
    name: 'Wartsila',
    titleFocus: 'Marine Engine & Automation Spares',
    summaryFocus: 'engine automation PCBs, control modules, and monitoring cards',
    systemDomain: 'Wartsila diesel engine safety, monitoring, and automation cabinets',
    productFamilies: [
      'Engine control modules (including RM401 series)',
      'Monitoring and interface PCB cards (including DEM401 2711304320)',
      'Cylinder exhaust gas, cooling water, and lube oil safety sensors',
      'Governor actuators and engine room control box assemblies',
    ],
    relatedCategories: [
      { name: 'Engine Alarm Systems', slug: 'engine-alarms' },
      { name: 'Marine Automation', slug: 'marine-automation' },
    ],
    matchPatterns: ['wartsila', 'rm401', 'dem401', '2711304320'],
    extraKeywords: ['Wartsila RM401 control module', 'Wartsila DEM401 PCB 2711304320', 'Wartsila automation spares'],
  },
  {
    slug: 'alfa-laval',
    name: 'Alfa Laval',
    titleFocus: 'Purifier Control & Salinometer Spares',
    summaryFocus: 'purifier automation controllers, salinometers, and separator spares',
    systemDomain: 'fuel/lube oil centrifugal purifiers and freshwater generator systems',
    productFamilies: [
      'Alfa Laval marine automation control units and EPC sequence boxes',
      'Salinometer control panels (including DS21 freshwater monitoring)',
      'Purifier water transducers, solenoid valves, and display boards',
      'Freshwater generator and plate heat exchanger spares',
    ],
    relatedCategories: [
      { name: 'Oil Purifier Controls', slug: 'oil-purifier-controls' },
      { name: 'Pumps & Purifier Controls', slug: 'pumps' },
    ],
    matchPatterns: ['alfa laval', 'alfa-laval', 'salinometer ds21'],
    extraKeywords: ['Alfa Laval EPC controller', 'Alfa Laval DS21 salinometer', 'Alfa Laval purifier spares Alang'],
  },
  {
    slug: 'selco',
    name: 'Selco',
    titleFocus: 'Marine Generator & Alarm Spares',
    summaryFocus: 'generator controllers, protection relays, and tank monitoring panels',
    systemDomain: 'marine power management, genset synchronizers, and cargo tank monitoring',
    productFamilies: [
      'Selco Flexgen Advanced C6200 & Flexgen UI generator control units',
      'Littelfuse Selco T2900 3-phase differential current protection units',
      'Selco M3000 marine tank vapour pressure monitoring panels',
      'Analog alarm annunciators, synchronizers, and reverse power relays',
    ],
    relatedCategories: [
      { name: 'Automatic Voltage Regulators', slug: 'automatic-voltage-regulators' },
      { name: 'Engine Alarm Systems', slug: 'engine-alarms' },
      { name: 'Tank Gauging & Level Monitoring', slug: 'tank-gauging' },
    ],
    matchPatterns: ['selco', 'flexgen', 't2900', 'c6200', 'm3000'],
    extraKeywords: ['Selco Flexgen C6200 controller', 'Selco T2900 differential relay', 'Selco M3000 tank pressure'],
  },
  {
    slug: 'hyundai',
    name: 'Hyundai',
    titleFocus: 'Cosmopia & Marine Automation Spares',
    summaryFocus: 'Cosmopia control modules, operation alarm panels, and signal units',
    systemDomain: 'Hyundai Heavy Industries marine alarm monitoring and engine automation',
    productFamilies: [
      'Hyundai Operation Alarm Indication Control Panels',
      'Hyundai Cosmopia automation modules (including PRU4 PNU)',
      'Hyundai Nor Control SAU-8810 signal acquisition units',
      'Switchboard indicators, relay boards, and starter modules',
    ],
    relatedCategories: [
      { name: 'Marine Automation', slug: 'marine-automation' },
      { name: 'Engine Alarm Systems', slug: 'engine-alarms' },
    ],
    matchPatterns: ['hyundai', 'cosmopia', 'pru4 pnu'],
    extraKeywords: ['Hyundai Cosmopia PRU4 module', 'Hyundai marine alarm indication panel', 'Hyundai SAU-8810'],
  },
  {
    slug: 'norcontrol',
    name: 'Norcontrol',
    titleFocus: 'Marine Engine Automation Spares',
    summaryFocus: 'engine signal acquisition units and DataChief monitoring modules',
    systemDomain: 'Norcontrol DataChief / AutoChief vessel engine monitoring systems',
    productFamilies: [
      'SAU-8810 marine engine signal acquisition units',
      'Remote I/O boards and thermocouple / PT100 signal conditioners',
      'Engine control room operator panels and power modules',
    ],
    relatedCategories: [
      { name: 'Engine Alarm Systems', slug: 'engine-alarms' },
      { name: 'Marine Automation', slug: 'marine-automation' },
    ],
    matchPatterns: ['norcontrol', 'nor control', 'sau-8810', 'sau 8810'],
    extraKeywords: ['Norcontrol SAU 8810 spares', 'SAU-8810 signal acquisition unit', 'Norcontrol automation parts'],
  },
  {
    slug: 'rosemount',
    name: 'Rosemount',
    titleFocus: 'Marine Pressure & Control Transmitters',
    summaryFocus: 'differential pressure transmitters and ship control instrumentation',
    systemDomain: 'cargo tank, pipeline flow, filter, and boiler pressure measurement loops',
    productFamilies: [
      'Rosemount 3051CD2A differential pressure transmitters',
      'Marine control system instrumentation units and electronics housings',
      'Temperature, pressure, and tank level transmitters',
    ],
    relatedCategories: [
      { name: 'Marine Automation', slug: 'marine-automation' },
      { name: 'Tank Gauging & Level Monitoring', slug: 'tank-gauging' },
    ],
    matchPatterns: ['rosemount', '3051cd2a', '3051cd'],
    extraKeywords: ['Rosemount 3051CD2A DP transmitter', 'Emerson Rosemount marine spares'],
  },
  {
    slug: 'furuno',
    name: 'Furuno',
    titleFocus: 'Marine Radar & Navigation Spares',
    summaryFocus: 'bridge radar components, transceivers, and navigation electronics',
    systemDomain: 'X-band/S-band marine radars, ECDIS, echo sounders, and GMDSS equipment',
    productFamilies: [
      'Marine radar processor PCBs, magnetron units, and modulator boards',
      'Bridge monitor power supplies and keyboard trackball panels',
      'GP/AIS receivers, echo sounder transducers, and junction boxes',
    ],
    relatedCategories: [
      { name: 'Navigation & Radar Equipment', slug: 'navigation' },
      { name: 'Industrial Electronics', slug: 'industrial-electronics' },
    ],
    matchPatterns: ['furuno'],
    extraKeywords: ['Furuno marine radar spares', 'Furuno navigation electronics Alang'],
  },
  {
    slug: 'jrc',
    name: 'JRC',
    titleFocus: 'Marine Radar & Bridge Spares',
    summaryFocus: 'radar transceiver boards, displays, and navigation spares',
    systemDomain: 'Japan Radio Co. vessel radar, Satcom, and GMDSS communication suites',
    productFamilies: [
      'Marine radar magnetrons, circulators, and RF transceiver modules',
      'ARPA radar display PCBs and power supply units',
      'JRC Inmarsat, MF/HF DSC, and VHF communication spares',
    ],
    relatedCategories: [
      { name: 'Navigation & Radar Equipment', slug: 'navigation' },
      { name: 'Industrial Electronics', slug: 'industrial-electronics' },
    ],
    matchPatterns: ['jrc', 'japan radio'],
    extraKeywords: ['JRC marine radar spare parts', 'JRC bridge electronics India'],
  },
  {
    slug: 'yokogawa',
    name: 'Yokogawa',
    titleFocus: 'Marine Automation & Process Spares',
    summaryFocus: 'process controllers, chart recorders, gyro interfaces, and I/O modules',
    systemDomain: 'boiler combustion controls, marine gyrocompasses, and cargo monitoring',
    productFamilies: [
      'Digital process controllers and UT/UP series temperature controllers',
      'Marine gyro compass repeaters and autopilot control cards',
      'Signal conditioners, isolators, and fieldbus I/O modules',
    ],
    relatedCategories: [
      { name: 'Marine Automation', slug: 'marine-automation' },
      { name: 'Navigation & Radar Equipment', slug: 'navigation' },
    ],
    matchPatterns: ['yokogawa'],
    extraKeywords: ['Yokogawa marine spares', 'Yokogawa marine gyro spares'],
  },
  {
    slug: 'omron',
    name: 'Omron',
    titleFocus: 'Marine PLC & PCB Control Spares',
    summaryFocus: 'electronic control boards, PLC racks, safety switches, and relays',
    systemDomain: 'auxiliary machinery automation, tank gauging boards, and switchboards',
    productFamilies: [
      'Electronic control PCB boards (including XCSA6422 MEW120)',
      'Compact and modular PLCs, digital counters, and timers',
      '24V DC power supplies, safety interlock switches, and solid-state relays',
    ],
    relatedCategories: [
      { name: 'Industrial Electronics', slug: 'industrial-electronics' },
      { name: 'Marine Automation', slug: 'marine-automation' },
      { name: 'Tank Gauging & Level Monitoring', slug: 'tank-gauging' },
    ],
    matchPatterns: ['omron', 'xcsa6422'],
    extraKeywords: ['Omron XCSA6422 MEW120 PCB', 'Omron marine automation spares'],
  },
  {
    slug: 'mitsubishi-electric',
    name: 'Mitsubishi Electric',
    titleFocus: 'Marine PLC, Drive & Switchgear Spares',
    summaryFocus: 'MELSEC PLC cards, inverters, and marine motor control gear',
    systemDomain: 'shipboard pump starters, crane drives, and machinery automation cabinets',
    productFamilies: [
      'MELSEC-Q / FX / AnS series CPU and I/O modules',
      'FREQROL variable frequency inverters and drive boards',
      'Molded case circuit breakers (MCCB), air circuit breakers, and magnetic contactors',
    ],
    relatedCategories: [
      { name: 'Industrial Electronics', slug: 'industrial-electronics' },
      { name: 'Marine Automation', slug: 'marine-automation' },
    ],
    matchPatterns: ['mitsubishi electric', 'mitsubishi eletric', 'mitsubishi', 'melsec'],
    extraKeywords: ['Mitsubishi MELSEC marine PLC', 'Mitsubishi ship switchgear spares'],
  },
  {
    slug: 'schneider-electric',
    name: 'Schneider Electric',
    titleFocus: 'Marine Switchboard & Automation Spares',
    summaryFocus: 'Modicon PLCs, Altivar drives, circuit breakers, and panel operators',
    systemDomain: 'main marine switchboards, distribution panels, and motor control centers',
    productFamilies: [
      'Modicon PLC controllers and I/O expansion cards',
      'Altivar variable speed drives and Tesys motor starters',
      'Masterpact / Compact NSX breakers and Telemecanique panel switches',
    ],
    relatedCategories: [
      { name: 'Industrial Electronics', slug: 'industrial-electronics' },
      { name: 'Marine Automation', slug: 'marine-automation' },
    ],
    matchPatterns: ['schneider electric', 'schinder electric', 'schneider', 'modicon', 'telemecanique'],
    extraKeywords: ['Schneider Electric marine switchgear', 'Telemecanique marine spares'],
  },
  {
    slug: 'woodward',
    name: 'Woodward',
    titleFocus: 'Marine Governor & Load Sharing Spares',
    summaryFocus: '2301D speed controls, load sharing modules, and actuator spares',
    systemDomain: 'main & auxiliary marine diesel generator governing and paralleling',
    productFamilies: [
      'Woodward 2301A / 2301D digital load sharing and speed controls',
      'EasyGen genset controllers and power management modules',
      'Proportional electric actuators and magnetic speed pickups',
    ],
    relatedCategories: [
      { name: 'Engine Alarm Systems', slug: 'engine-alarms' },
      { name: 'Marine Automation', slug: 'marine-automation' },
    ],
    matchPatterns: ['woodward', '2301d', '2301a'],
    extraKeywords: ['Woodward 2301D marine governor', 'Woodward generator load sharing spares'],
  },
  {
    slug: 'autronica',
    name: 'Autronica',
    titleFocus: 'Marine Fire & Cargo Monitoring Spares',
    summaryFocus: 'AutroSafe fire panels, detectors, loop cards, and radar level spares',
    systemDomain: 'SOLAS vessel fire detection loops and Kongsberg/Autronica monitoring',
    productFamilies: [
      'AutroSafe / BS-100 addressable fire alarm control boards',
      'Optical smoke, heat, and flame detectors (BH/BD/BHH series)',
      'Engine alarm units (ALA101) and cargo tank level monitoring sensors',
    ],
    relatedCategories: [
      { name: 'Fire Detection & Alarm Spares', slug: 'fire-detection-spares' },
      { name: 'Engine Alarm Systems', slug: 'engine-alarms' },
    ],
    matchPatterns: ['autronica', 'autrosafe'],
    extraKeywords: ['Autronica marine fire detection spares', 'Autronica AutroSafe panel boards'],
  },
  {
    slug: 'danfoss',
    name: 'Danfoss',
    titleFocus: 'Marine Drives, Valves & Switches',
    summaryFocus: 'VLT frequency drives, pressure/temperature switches, and hydraulics',
    systemDomain: 'engine room cooling loops, hydraulic valve blocks, and pump drives',
    productFamilies: [
      'Danfoss MBC / KPI marine pressure switches and temperature transmitters',
      'VLT marine drives and soft-starter control modules',
      'Proportional hydraulic valve coils and actuator blocks',
    ],
    relatedCategories: [
      { name: 'Hydraulic Components', slug: 'hydraulic' },
      { name: 'Industrial Electronics', slug: 'industrial-electronics' },
    ],
    matchPatterns: ['danfoss'],
    extraKeywords: ['Danfoss marine pressure switch', 'Danfoss VLT marine drive spares'],
  },
  {
    slug: 'panasia',
    name: 'Panasia',
    titleFocus: 'Water Ingress & Tank Level Spares',
    summaryFocus: 'AU2032 bulk carrier water ingress alarms and PA1300 tank gauging',
    systemDomain: 'cargo hold flooding alarms, tank gauging consoles, and ballast water systems',
    productFamilies: [
      'Panasia AU2032 marine water ingress alarm monitor control panels',
      'Panasia PA1300 marine tank level monitoring displays',
      'Water ingress hold sensors, barrier modules, and buzzer panels',
    ],
    relatedCategories: [
      { name: 'Tank Gauging & Level Monitoring', slug: 'tank-gauging' },
      { name: 'Marine Automation', slug: 'marine-automation' },
    ],
    matchPatterns: ['panasia', 'au2032', 'pa1300'],
    extraKeywords: ['Panasia AU2032 water ingress alarm', 'Panasia PA1300 tank level monitoring'],
  },
  {
    slug: 'safetec',
    name: 'Safetec',
    titleFocus: 'Smoke Detection & Power Module Spares',
    summaryFocus: 'SDS48 cargo hold smoke detection panels and BG02.600 power supplies',
    systemDomain: 'cargo hold sample-extraction smoke detection and fire alarm cabinets',
    productFamilies: [
      'Safetec SDS48 marine smoke detection system control panels',
      'Safetec BG02.600 power supply control modules',
      'Smoke chamber fan motors and zone alarm interface PCBs',
    ],
    relatedCategories: [
      { name: 'Fire Detection & Alarm Spares', slug: 'fire-detection-spares' },
      { name: 'Fire & Safety Electronics', slug: 'fire-and-safety' },
    ],
    matchPatterns: ['safetec', 'sds48', 'bg02.600'],
    extraKeywords: ['Safetec SDS48 smoke detection panel', 'Safetec BG02.600 power module'],
  },
  {
    slug: 'eltek',
    name: 'Eltek',
    titleFocus: 'Marine Fire Repeater & Alarm Spares',
    summaryFocus: 'AFC04 and AFC05 fire and smoke detection repeater panels',
    systemDomain: 'ship bridge and engine control room fire alarm repeater networks',
    productFamilies: [
      'Eltek AFC04 and AFC05 fire & smoke detection unit repeaters',
      'Loop interface cards and marine rectifier / battery charger modules',
    ],
    relatedCategories: [
      { name: 'Fire Detection & Alarm Spares', slug: 'fire-detection-spares' },
      { name: 'Fire & Safety Electronics', slug: 'fire-and-safety' },
    ],
    matchPatterns: ['eltek', 'afc04', 'afc05'],
    extraKeywords: ['Eltek AFC04 AFC05 fire detection repeater', 'Eltek fire alarm marine spares'],
  },
  {
    slug: 'nagano-keiki',
    name: 'Nagano Keiki',
    titleFocus: 'Marine Pressure Switches & Gauges',
    summaryFocus: 'C430288 pressure switches and NKS 0-4 kg/cm2 marine gauges',
    systemDomain: 'lube oil, fuel oil, cooling water, and starting air pressure monitoring',
    productFamilies: [
      'Nagano Keiki C430288 1 MPa marine pressure switches',
      'NKS Nagano glycerin-filled pressure gauges (0-4 kg/cm2 range)',
      'Digital pressure transmitters and capillary alarm switches',
    ],
    relatedCategories: [
      { name: 'Engine Alarm Systems', slug: 'engine-alarms' },
      { name: 'Hydraulic Components', slug: 'hydraulic' },
    ],
    matchPatterns: ['nagano keiki', 'nks nagano', 'c430288'],
    extraKeywords: ['Nagano Keiki C430288 pressure switch', 'NKS Nagano marine pressure gauge'],
  },
  {
    slug: 'phoenix-contact',
    name: 'Phoenix Contact',
    titleFocus: 'Marine DIN-Rail Power Supplies',
    summaryFocus: 'QUINT POWER 24V DC power supplies, relays, and signal isolators',
    systemDomain: 'shipboard automation enclosures, bridge consoles, and 24V DC busbars',
    productFamilies: [
      'Phoenix Contact QUINT POWER 24V DC 10A DIN-rail power supplies',
      'Industrial surge arresters, decoupling diodes, and signal converters',
    ],
    relatedCategories: [
      { name: 'Industrial Electronics', slug: 'industrial-electronics' },
      { name: 'Marine Automation', slug: 'marine-automation' },
    ],
    matchPatterns: ['phoenix contact', 'quint power'],
    extraKeywords: ['Phoenix Contact QUINT POWER 24V 10A', 'marine DIN rail power supply'],
  },
  {
    slug: 'leroy-somer',
    name: 'Leroy-Somer',
    titleFocus: 'Marine Alternator AVR Spares',
    summaryFocus: 'R448 LSB automatic voltage regulators for marine generators',
    systemDomain: 'marine diesel generator excitation and alternator voltage control',
    productFamilies: [
      'Leroy-Somer R448 LSB automatic voltage regulator (AVR) boards',
      'Alternator excitation diodes, surge suppressors, and sensing modules',
    ],
    relatedCategories: [
      { name: 'Automatic Voltage Regulators', slug: 'automatic-voltage-regulators' },
      { name: 'Engine Alarm Systems', slug: 'engine-alarms' },
    ],
    matchPatterns: ['leroy-somer', 'leroy somer', 'r448'],
    extraKeywords: ['Leroy-Somer R448 LSB AVR', 'Leroy Somer marine generator AVR'],
  },
  {
    slug: 'avk',
    name: 'AVK',
    titleFocus: 'Generator Voltage Regulator Spares',
    summaryFocus: 'Cosimat N voltage regulator modules for marine alternators',
    systemDomain: 'marine shaft generators and auxiliary diesel alternator excitation',
    productFamilies: [
      'AVK Cosimat N generator voltage regulator AVR modules',
      'Voltage droop CT interfaces and excitation control cards',
    ],
    relatedCategories: [
      { name: 'Automatic Voltage Regulators', slug: 'automatic-voltage-regulators' },
      { name: 'Industrial Electronics', slug: 'industrial-electronics' },
    ],
    matchPatterns: ['avk', 'cosimat n'],
    extraKeywords: ['AVK Cosimat N voltage regulator', 'AVK marine AVR spares'],
  },
  {
    slug: 'cummins',
    name: 'Cummins',
    titleFocus: 'Marine Diesel Engine Spares',
    summaryFocus: 'fuel injectors, sensors, and auxiliary diesel engine spare parts',
    systemDomain: 'marine propulsion engines, auxiliary gensets, and emergency generators',
    productFamilies: [
      'Cummins marine fuel injectors (including 340660420)',
      'Governor actuators, pressure/temperature sensors, and starter solenoids',
    ],
    relatedCategories: [
      { name: 'Engine Alarm Systems', slug: 'engine-alarms' },
      { name: 'Pumps & Purifier Controls', slug: 'pumps' },
    ],
    matchPatterns: ['cummins', '340660420'],
    extraKeywords: ['Cummins fuel injector 340660420', 'Cummins marine diesel spares'],
  },
  {
    slug: 'brannstrom',
    name: 'Brannstrom',
    titleFocus: 'CleanTrack ODME Computer Spares',
    summaryFocus: 'CleanTrack 1000 Oil Discharge Monitor (ODM) computers and spares',
    systemDomain: 'tanker MARPOL Annex I slop and ballast water discharge monitoring',
    productFamilies: [
      'Brannstrom CleanTrack 1000 ODM computer control units',
      'Oil content measuring cells, flow sensors, and valve control modules',
    ],
    relatedCategories: [
      { name: 'ODME & Bilge Alarm Systems', slug: 'odme-oil-discharge-monitoring' },
      { name: 'Marine Automation', slug: 'marine-automation' },
    ],
    matchPatterns: ['brannstrom', 'cleantrack'],
    extraKeywords: ['Brannstrom CleanTrack 1000 ODM', 'tanker ODME computer unit'],
  },
  {
    slug: 'vaf-instruments',
    name: 'VAF Instruments',
    titleFocus: 'OILCON ODME & Flow Spares',
    summaryFocus: 'OILCON oil discharge monitors and marine flowmeter electronics',
    systemDomain: 'tanker oil discharge monitoring and 15 ppm bilge separator loops',
    productFamilies: [
      'VAF Instruments OILCON oil discharge monitor control units',
      'Optical oil-in-water detector heads and flow computer spares',
    ],
    relatedCategories: [
      { name: 'ODME & Bilge Alarm Systems', slug: 'odme-oil-discharge-monitoring' },
      { name: 'Pumps & Purifier Controls', slug: 'pumps' },
    ],
    matchPatterns: ['vaf instruments', 'oilcon'],
    extraKeywords: ['VAF Instruments OILCON ODME', 'VAF OILCON marine spares'],
  },
  {
    slug: 'fellow-kogyo',
    name: 'Fellow Kogyo',
    titleFocus: 'FOCAS1800 15ppm Bilge Alarm Spares',
    summaryFocus: 'FOCAS1800 15ppm bilge alarms and oily water separator monitors',
    systemDomain: 'MARPOL engine room oily water separator overboard discharge protection',
    productFamilies: [
      'Fellow Kogyo FOCAS1800 15ppm bilge oil content alarm monitors',
      'Sample cell assemblies and 3-way overboard valve control relays',
    ],
    relatedCategories: [
      { name: 'ODME & Bilge Alarm Systems', slug: 'odme-oil-discharge-monitoring' },
      { name: 'Pumps & Purifier Controls', slug: 'pumps' },
    ],
    matchPatterns: ['fellow kogyo', 'focas1800'],
    extraKeywords: ['Fellow Kogyo FOCAS1800 15ppm bilge alarm', 'oily water separator alarm spares'],
  },
  {
    slug: 'techcross',
    name: 'Techcross',
    titleFocus: 'Ballast Water ECS Control Spares',
    summaryFocus: 'TCL-4 ECSEX2 pressurized control enclosures and BWTS electronics',
    systemDomain: 'Electro-Cleen System (ECS) marine ballast water treatment installations',
    productFamilies: [
      'Techcross TCL-4 ECSEX2 pressurized hazardous-area control enclosures',
      'Ballast water treatment PLC cabinets, sensors, and rectifier controls',
    ],
    relatedCategories: [
      { name: 'Marine Automation', slug: 'marine-automation' },
      { name: 'Industrial Electronics', slug: 'industrial-electronics' },
    ],
    matchPatterns: ['techcross', 'ecsex2', 'tcl-4'],
    extraKeywords: ['Techcross TCL-4 ECSEX2 enclosure', 'Techcross BWTS ECS spares'],
  },
  {
    slug: 'nittan',
    name: 'Nittan',
    titleFocus: 'Addressable Fire Alarm Spares',
    summaryFocus: 'NSAC1 addressable fire alarm control panels and detection spares',
    systemDomain: 'bridge & accommodation addressable marine fire detection installations',
    productFamilies: [
      'Nittan NSAC1 addressable fire alarm control panels',
      'Loop interface cards and addressable marine detectors',
    ],
    relatedCategories: [
      { name: 'Fire Detection & Alarm Spares', slug: 'fire-detection-spares' },
      { name: 'Fire & Safety Electronics', slug: 'fire-and-safety' },
    ],
    matchPatterns: ['nittan'],
    extraKeywords: ['Nittan NSAC1 fire alarm panel', 'Nittan marine fire spares'],
  },
  {
    slug: 'ravel',
    name: 'Ravel',
    titleFocus: 'Marine Fire Alarm Panel Spares',
    summaryFocus: 'RE-104 fire alarm control panels and zone detection modules',
    systemDomain: 'marine accommodation and machinery space conventional fire panels',
    productFamilies: [
      'Ravel RE-104 marine fire alarm control panels',
      'Zone sounder relays and power supply control boards',
    ],
    relatedCategories: [
      { name: 'Fire Detection & Alarm Spares', slug: 'fire-detection-spares' },
      { name: 'Fire & Safety Electronics', slug: 'fire-and-safety' },
    ],
    matchPatterns: ['ravel', 're-104'],
    extraKeywords: ['Ravel RE-104 fire alarm control panel', 'Ravel marine fire panel'],
  },
  {
    slug: 'sfcontrol',
    name: 'SFControl',
    titleFocus: 'Leveldatic Tank Gauging Spares',
    summaryFocus: 'Leveldatic 100S multipoint display units (MDU-100S) and level panels',
    systemDomain: 'cargo, ballast, and service tank hydrostatic level gauging consoles',
    productFamilies: [
      'SFControl Leveldatic 100S multipoint display units (MDU-100S)',
      'Tank level bargraph displays and signal conditioner cards',
    ],
    relatedCategories: [
      { name: 'Tank Gauging & Level Monitoring', slug: 'tank-gauging' },
      { name: 'Marine Automation', slug: 'marine-automation' },
    ],
    matchPatterns: ['sfcontrol', 'sf-control', 'leveldatic', 'mdu-100s', 'mdu 100s'],
    extraKeywords: ['SFControl Leveldatic 100S MDU-100S', 'marine tank level display spares'],
  },
  {
    slug: 'komeco',
    name: 'Komeco',
    titleFocus: 'Engine Speed & RPM Monitor Spares',
    summaryFocus: 'ESP2000A engine speed measuring units and bridge RPM monitors',
    systemDomain: 'main diesel propulsion RPM measurement and overspeed indication',
    productFamilies: [
      'Komeco ESP2000A marine engine speed measuring units',
      'Propeller shaft tachometer transmitters and RPM displays',
    ],
    relatedCategories: [
      { name: 'Engine Alarm Systems', slug: 'engine-alarms' },
      { name: 'Marine Automation', slug: 'marine-automation' },
    ],
    matchPatterns: ['komeco', 'esp2000a', 'esp-2000-a'],
    extraKeywords: ['Komeco ESP2000A engine speed measuring unit', 'marine RPM monitor spares'],
  },
  {
    slug: 'nakakita',
    name: 'Nakakita',
    titleFocus: 'Marine Valve & Temp Control Spares',
    summaryFocus: 'TE236 tank cleaning temperature controllers and pneumatic regulators',
    systemDomain: 'cargo tank cleaning seawater heaters and engine room temperature control',
    productFamilies: [
      'Nakakita TE236 marine temperature controllers for seawater heaters',
      'Pneumatic control valves, pressure transmitters, and level switches',
    ],
    relatedCategories: [
      { name: 'Marine Automation', slug: 'marine-automation' },
      { name: 'Hydraulic Components', slug: 'hydraulic' },
    ],
    matchPatterns: ['nakakita', 'te236', 'te2-36'],
    extraKeywords: ['Nakakita TE236 temperature controller', 'tank cleaning heater controller spares'],
  },
  {
    slug: 'smc',
    name: 'SMC',
    titleFocus: 'Marine Pneumatic Control Spares',
    summaryFocus: 'ISG 220031 pressure control switches, solenoid valves, and FRL units',
    systemDomain: 'ship control air systems, pneumatic actuators, and automation manifolds',
    productFamilies: [
      'SMC ISG 220031 marine pressure control switches',
      'Pneumatic solenoid valves, air regulators, and pressure transmitters',
    ],
    relatedCategories: [
      { name: 'Hydraulic Components', slug: 'hydraulic' },
      { name: 'Industrial Electronics', slug: 'industrial-electronics' },
    ],
    matchPatterns: ['smc', 'isg 220031', 'isg220031', 'isg 220-031'],
    extraKeywords: ['SMC ISG 220031 pressure control switch', 'SMC pneumatic marine spares'],
  },
  {
    slug: 'stx-engine',
    name: 'STX Engine',
    titleFocus: 'Exhaust & Engine Monitoring Spares',
    summaryFocus: 'TM-01 12-channel exhaust gas temperature monitors and engine panels',
    systemDomain: 'marine main and auxiliary diesel cylinder exhaust monitoring',
    productFamilies: [
      'STX Engine TM-01 12-channel exhaust gas temperature monitor panels',
      'Cylinder thermocouple scanning modules and engine room alarm panels',
    ],
    relatedCategories: [
      { name: 'Engine Alarm Systems', slug: 'engine-alarms' },
      { name: 'Marine Automation', slug: 'marine-automation' },
    ],
    matchPatterns: ['stx engine', 'stx tm-01', 'tm-01'],
    extraKeywords: ['STX TM-01 exhaust gas temperature monitor', '12 channel marine EGT panel'],
  },
  {
    slug: 'kahlenberg',
    name: 'Kahlenberg',
    titleFocus: 'Marine Signal Controller Spares',
    summaryFocus: 'M611 sound and light signal controllers and bridge horn timers',
    systemDomain: 'COLREG bridge acoustic and optical navigation signaling systems',
    productFamilies: [
      'Kahlenberg M611 marine sound and light signal controllers',
      'Fog timer modules and horn solenoid control panels',
    ],
    relatedCategories: [
      { name: 'Navigation & Radar Equipment', slug: 'navigation' },
      { name: 'Industrial Electronics', slug: 'industrial-electronics' },
    ],
    matchPatterns: ['kahlenberg', 'm611'],
    extraKeywords: ['Kahlenberg M611 signal controller', 'marine sound light controller'],
  },
  {
    slug: 'takuyo-riken',
    name: 'Takuyo Riken',
    titleFocus: 'Marine Depth Control Panel Spares',
    summaryFocus: 'TR205WB marine depth control panels and navigation indicators',
    systemDomain: 'bridge water-depth monitoring and navigational alarm displays',
    productFamilies: [
      'Takuyo Riken TR205WB marine depth control panels',
      'Bridge depth alarm repeaters and interface modules',
    ],
    relatedCategories: [
      { name: 'Navigation & Radar Equipment', slug: 'navigation' },
      { name: 'Marine Automation', slug: 'marine-automation' },
    ],
    matchPatterns: ['takuyo riken', 'tr205wb'],
    extraKeywords: ['Takuyo Riken TR205WB depth control panel', 'marine depth indicator spares'],
  },
  {
    slug: 'sonove-rockson',
    name: 'Sonove Rockson',
    titleFocus: 'Marine Automation Display Monitors',
    summaryFocus: 'marine-grade console display monitors and HMI spares',
    systemDomain: 'engine control room and bridge workstation monitoring screens',
    productFamilies: [
      'Sonove Rockson automation marine-grade display monitors',
      'Dimmable bridge/ECR LCD monitor assemblies',
    ],
    relatedCategories: [
      { name: 'Marine Automation', slug: 'marine-automation' },
      { name: 'Industrial Electronics', slug: 'industrial-electronics' },
    ],
    matchPatterns: ['sonove', 'rockson'],
    extraKeywords: ['Sonove Rockson marine display monitor', 'Rockson automation display spare'],
  },
  {
    slug: 'h-scientific',
    name: 'H Scientific',
    titleFocus: 'Online Chlorine Analyser Spares',
    summaryFocus: 'CDX hazardous-environment online chlorine monitors',
    systemDomain: 'marine ballast water and hazardous-area water treatment systems',
    productFamilies: [
      'H Scientific CDX hazardous-environment online chlorine monitors',
      'Chlorine analyser electronics and sensor flow assemblies',
    ],
    relatedCategories: [
      { name: 'Industrial Electronics', slug: 'industrial-electronics' },
      { name: 'Fire & Safety Electronics', slug: 'fire-and-safety' },
    ],
    matchPatterns: ['h scientific', 'h-scientific'],
    extraKeywords: ['H Scientific CDX chlorine monitor', 'hazardous area chlorine analyser marine'],
  },
  {
    slug: 'secorp',
    name: 'Secorp',
    titleFocus: 'Marine Window Wiper Controller Spares',
    summaryFocus: 'WGPZRPC01S bridge window wiper control boxes and switches',
    systemDomain: 'wheelhouse straight-line and pantograph marine window wipers',
    productFamilies: [
      'Secorp wiper control box WGPZRPC01S',
      'Bridge wiper speed/heater control panels',
    ],
    relatedCategories: [
      { name: 'Navigation & Radar Equipment', slug: 'navigation' },
      { name: 'Industrial Electronics', slug: 'industrial-electronics' },
    ],
    matchPatterns: ['secorp', 'se-corp', 'wgpzrpc01s', 'wgp-zrp/c01-s'],
    extraKeywords: ['Secorp wiper control box WGPZRPC01S', 'marine bridge wiper controller'],
  },
  {
    slug: 'kinax',
    name: 'KINAX',
    titleFocus: 'Angular Position Converter Spares',
    summaryFocus: 'WT707 angular position converters and signal transmitters',
    systemDomain: 'rudder angle, controllable-pitch propeller, and valve feedback loops',
    productFamilies: [
      'KINAX WT707 angular position converters (Camille Bauer / Gossen Metrawatt)',
      'Capacitive angle transmitters and 4-20 mA feedback transducers',
    ],
    relatedCategories: [
      { name: 'Steering Gear & Rudder Panels', slug: 'steering-gear-panels' },
      { name: 'Marine Automation', slug: 'marine-automation' },
    ],
    matchPatterns: ['kinax', 'wt707', 'camille bauer', 'gossen metrawatt'],
    extraKeywords: ['KINAX WT707 angular position converter', 'marine rudder angle transmitter'],
  },
  {
    slug: 'camille-bauer',
    name: 'Camille Bauer',
    titleFocus: 'Marine Signal Transmitters & Converters',
    summaryFocus: 'KINAX angular position converters and signal transmitters',
    systemDomain: 'rudder angle, pitch feedback, and marine process instrumentation',
    productFamilies: [
      'Camille Bauer KINAX WT707 angular position converters',
      'Marine 4-20 mA signal transmitters and measuring transducers',
    ],
    relatedCategories: [
      { name: 'Marine Automation', slug: 'marine-automation' },
      { name: 'Steering Gear & Rudder Panels', slug: 'steering-gear-panels' },
    ],
    matchPatterns: ['camille bauer', 'kinax', 'wt707'],
    extraKeywords: ['Camille Bauer KINAX WT707', 'Camille Bauer marine spare parts India'],
  },
  {
    slug: 'musasino',
    name: 'Musasino',
    titleFocus: 'Tank Gauging & Level PCB Spares',
    summaryFocus: 'MEW-113 microprocessor CPU control boards and tank gauging PCBs',
    systemDomain: 'cargo and ballast tank level gauging systems',
    productFamilies: [
      'Musasino MEW-113 microprocessor CPU control PCB boards',
      'Tank level gauging amplifier and display interface modules',
    ],
    relatedCategories: [
      { name: 'PCB Cards', slug: 'pcb-cards' },
      { name: 'Tank Gauging & Level Monitoring', slug: 'tank-gauging' },
    ],
    matchPatterns: ['musasino', 'mew-113', 'mew113', 'mew-120', 'mew120'],
    extraKeywords: ['Musasino MEW-113 PCB', 'Musasino tank gauging spares Alang'],
  },
  {
    slug: 'schaller-automation',
    name: 'Schaller Automation',
    titleFocus: 'Visatron Oil Mist Detectors & Spares',
    summaryFocus: 'oil mist detection monitors, evaluator units, and engine safety spares',
    systemDomain: 'main and auxiliary marine diesel crankcase oil mist protection',
    productFamilies: [
      'Schaller / Dr. Kuhn safety and monitoring evaluator MK5 units',
      'Marine oil mist detection evaluation and alarm spares',
    ],
    relatedCategories: [
      { name: 'Engine Alarm Systems', slug: 'engine-alarms' },
      { name: 'Marine Automation', slug: 'marine-automation' },
    ],
    matchPatterns: ['schaller', 'dr. kuhn', 'visatron', 'evaluator mk5'],
    extraKeywords: ['Schaller Automation Visatron spares', 'Schaller MK5 evaluator marine'],
  },
  {
    slug: 'mtl',
    name: 'MTL',
    titleFocus: 'Intrinsic Safety & Process Interface Modules',
    summaryFocus: 'intrinsically safe barriers, galvanic isolators, and hazardous-area interface modules',
    systemDomain: 'tanker cargo instrumentation, hazardous-area loops, and marine automation cabinets',
    productFamilies: [
      'MTL galvanic isolators and intrinsic safety barriers (MTL4500 / MTL5500 / MTL7700)',
      'Hazardous-area analog, HART, and switch/proximity interface modules',
      'Marine & industrial DIN-rail signal conditioners and surge protectors',
    ],
    relatedCategories: [
      { name: 'Marine Automation', slug: 'marine-automation' },
      { name: 'Industrial Electronics', slug: 'industrial-electronics' },
      { name: 'Tank Gauging & Level Monitoring', slug: 'tank-gauging' },
    ],
    matchPatterns: ['mtl', 'mtl45', 'mtl55', 'mtl77', 'eaton mtl'],
    extraKeywords: ['MTL modules supplier India', 'MTL intrinsic safety barrier marine', 'MTL spares stockist'],
  },
];

const BRAND_PROFILE_MAP: Record<string, BrandSeoProfile> = {};
for (const spec of COMPACT_SPECS) {
  BRAND_PROFILE_MAP[spec.slug] = buildBrandProfile(spec);
}

export const ALL_CURATED_BRAND_SLUGS = COMPACT_SPECS.map((s) => s.slug);

export const ALL_CURATED_BRAND_SUMMARIES = COMPACT_SPECS.map((s) => ({
  slug: s.slug,
  name: s.name,
  titleFocus: s.titleFocus,
}));

export function isKnownCuratedBrandSlug(slug: string): boolean {
  const clean = decodeURIComponent(slug || '').toLowerCase().trim();
  return Boolean(BRAND_PROFILE_MAP[clean]);
}

export function getBrandSeoProfile(slugOrName: string, fallbackName?: string): BrandSeoProfile {
  const key = decodeURIComponent(slugOrName || '').toLowerCase().trim();
  if (BRAND_PROFILE_MAP[key]) {
    return BRAND_PROFILE_MAP[key];
  }

  for (const profile of Object.values(BRAND_PROFILE_MAP)) {
    if (
      profile.slug === key ||
      profile.name.toLowerCase() === key ||
      profile.matchPatterns.some((p) => p.length >= 4 && key === p)
    ) {
      return profile;
    }
  }

  const displayName = formatBrandDisplayName(fallbackName || slugOrName);
  return buildBrandProfile({
    slug: key || displayName.toLowerCase().replace(/\s+/g, '-'),
    name: displayName,
    titleFocus: 'Marine Spare Parts',
    summaryFocus: 'automation modules, electronics, and ship spare parts',
    systemDomain: 'vessel machinery, switchboard, and control systems',
    productFamilies: [
      `${displayName} control modules, PCB cards, and operator interfaces`,
      `${displayName} instrumentation sensors, transmitters, and alarm panels`,
      `${displayName} electrical switchgear and mechanical spare components`,
    ],
    relatedCategories: [
      { name: 'Marine Automation', slug: 'marine-automation' },
      { name: 'Industrial Electronics', slug: 'industrial-electronics' },
      { name: 'Engine Alarm Systems', slug: 'engine-alarms' },
    ],
    matchPatterns: [displayName.toLowerCase()],
  });
}
