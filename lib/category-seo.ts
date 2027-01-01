import { formatAbsoluteSeoTitle } from '@/lib/site-config';
import { BWTS_INTRO, BWTS_META, BWTS_SLUG } from './bwts-guides';
import { getCategorySlug } from '@/lib/utils';

export interface ClusterLinkItem {
  label: string;
  href: string;
  note?: string;
}

export interface CategorySeoProfile {
  slug: string;
  name: string;
  title: string;
  metaDescription: string;
  keywords: string[];
  h1: string;
  intro: string;
  popularBrands: { name: string; slug: string }[];
  applications: string[];
  inspectionNote: string;
  matchPatterns?: string[];
  parentCluster?: ClusterLinkItem;
  relatedClusterLinks?: ClusterLinkItem[];
}

const MARINE_AUTOMATION_CLUSTER_LINKS: ClusterLinkItem[] = [
  { label: 'Engine Room Automation System', href: '/products/engine-room-automation-system', note: 'ECR monitoring, distributed I/O & alarm racks' },
  { label: 'PLC & I/O Modules', href: '/products/plc-and-io-modules', note: 'Signal acquisition, control & CPU racks' },
  { label: 'Marine Automation Control Modules', href: '/products/marine-automation-control-modules', note: 'Generator, AVR & process controllers' },
  { label: 'Marine Sensors & Transmitters', href: '/products/marine-automation-sensors', note: 'Pressure, temperature, angle & 15ppm monitors' },
  { label: 'Engine Alarm & Monitoring Systems', href: '/products/engine-alarms', note: 'RPM, exhaust temp & engine safety evaluators' },
  { label: 'Marine Fire Alarm Systems', href: '/products/marine-fire-alarm-system', note: 'Bridge & engine room fire alarm panels' },
  { label: 'Marine PCB Cards', href: '/products/pcb-cards', note: 'Microprocessor control & tank gauging boards' },
  { label: 'Marine Control Panels', href: '/products/marine-control-panels', note: 'Bridge displays & operator panels' },
];

const PROFILES: Record<string, CategorySeoProfile> = {
  [BWTS_SLUG]: {
    slug: BWTS_SLUG,
    name: 'Ballast Water Treatment Systems',
    title: BWTS_META.metaTitle,
    metaDescription: BWTS_META.metaDescription,
    keywords: ['BWTS spare parts', 'BWTS', 'ballast water treatment system', 'ballast water management system'],
    h1: 'BWTS Spare Parts for Ballast Water Treatment Systems',
    intro: BWTS_INTRO,
    popularBrands: [{ name: 'Techcross', slug: 'techcross' }],
    applications: ['Control and monitoring', 'Electrochlorination and TRO monitoring', 'UV treatment and filtration'],
    inspectionNote: 'Match the maker, model, revision and applicable documentation with the responsible engineer before ordering.',
  },
  'pr-electronics': {
    slug: 'pr-electronics',
    name: 'PR electronics',
    title: 'PR Electronics Marine Spares | Corona Marine',
    metaDescription: 'Browse PR electronics marine spares, including PR 2231 and PR 2237 trip amplifiers, isolators and power supplies. Request a quote from Alang, India.',
    keywords: ['PR electronics spares', 'PR 2231', 'PR 2237', 'PR electronics marine automation', 'PR electronics supplier India'],
    h1: 'PR electronics Marine Spare Parts',
    intro: 'Browse PR electronics trip amplifiers, signal isolators, controllers, power supplies and display fronts for marine automation. Send the full model code and a nameplate photo to confirm the matching unit and request a quote from Corona Marine Parts in Alang, India.',
    popularBrands: [{ name: 'PR electronics', slug: 'pr-electronics' }],
    applications: ['Shipboard alarm and monitoring circuits', 'Signal conditioning and isolation', 'Process control and transmitter loops'],
    inspectionNote: 'Match the complete model suffix, supply voltage, signal ranges and terminal layout to the original unit. Verify applicable certification for hazardous-area installations.',
    parentCluster: { label: 'Marine Automation', href: '/products/marine-automation' },
  },
  'marine-automation': {
    slug: 'marine-automation',
    name: 'Marine Automation',
    title: 'Marine Automation Parts Supplier in India | Corona Marine',
    metaDescription:
      'Marine automation parts from Alang, India: control modules, PCB cards, alarm and monitoring units. Send a part number or nameplate photo for a quote.',
    keywords: [
      'marine automation parts',
      'marine automation spares',
      'marine automation spare parts supplier India',
      'used marine automation equipment',
      'ship PLC HMI I/O modules',
      'marine remote I/O modules',
      'marine control system spare parts',
      'Alang ship spare parts stockist',
      'PR electronics marine automation',
      'PR 2231',
      'PR 2237',
    ],
    h1: 'Marine Automation Spare Parts',
    intro:
      'Corona Marine Parts supplies marine automation spare parts and electronic control equipment for vessel operators, marine engineers, ship managers, and repair yards. From Bhavnagar near Alang Shipyard, India, our range covers control modules, PLC/I/O units, sensors, transmitters, monitoring panels, and PCB cards in verified new, unused surplus, or used condition. Explore PR electronics trip amplifiers, isolators, signal controllers and power supplies, including PR 2231 and PR 2237. Send the full model code and a label photo to confirm condition and availability.',
    popularBrands: [
      { name: 'PR electronics', slug: 'pr-electronics' },
      { name: 'Hyundai', slug: 'hyundai' },
      { name: 'Wartsila', slug: 'wartsila' },
      { name: 'Honeywell', slug: 'honeywell' },
      { name: 'Camille Bauer', slug: 'camille-bauer' },
      { name: 'Rosemount', slug: 'rosemount' },
    ],
    applications: [
      'Engine control room (ECR) monitoring and alarm consoles',
      'Cargo, ballast, and tank level gauging & water ingress loops',
      'Generator AVR, excitation, and load-sharing switchboards',
      'Oil discharge monitoring (ODME) and 15 ppm bilge control loops',
    ],
    inspectionNote:
      'Automation modules, sensors, and control boards undergo visual PCB inspection, pin/terminal verification, nameplate matching, and anti-static export packaging prior to dispatch.',
    matchPatterns: [
      'marine automation',
      'automation control',
      'signal acquisition',
      'sau 8810',
      'sau-8810',
      'pru-4',
      'pru4',
      'rm401',
      'dem401',
      'ta3840c',
      'mew-113',
      'mew-120',
      'xcsa-6422',
      'pa-1300',
      'au-2032',
      'mdu 100s',
      'un 912',
      'l00121549',
      'cosimat',
      'r448',
      't2900',
      'c6200',
      'quint power',
      'tcl-4',
      'tr-205w-b',
      'm-611',
      'kinax',
      '3051cd2a',
      'c430-288',
      'isg 220-031',
      'te2-36',
    ],
    relatedClusterLinks: [
      { label: 'PR electronics Marine Spare Parts', href: '/products/pr-electronics', note: 'PR 2231, PR 2237, isolators and signal modules' },
      ...MARINE_AUTOMATION_CLUSTER_LINKS,
      { label: 'Automation in Ship: Full Systems Guide', href: '/blog/automation-in-ship-systems-equipment-spares-guide', note: 'How ship automation UMS, ECR, power & bridge loops work' },
      { label: 'Kongsberg RCU502 & Controllers', href: '/kongsberg-rcu-controllers', note: 'RCU502 (330924) remote controller units' },
      { label: 'Kongsberg RIO 420 (RMP420, RDIOR420, RTB420)', href: '/kongsberg-rio-420-modules', note: '306712, 306713 & 326843 RIO 420 spares' },
      { label: 'Kongsberg RIO200 (RHUB200-5, RSER200-4)', href: '/kongsberg-rio200-modules', note: '603442 RBUS hub & 603444 serial interface' },
    ],
  },
  'industrial-electronics': {
    slug: 'industrial-electronics',
    name: 'Industrial Electronics',
    title: 'Marine Industrial Electronics | Corona Marine Parts',
    metaDescription:
      'Power supplies, indicators, interface modules and control electronics for marine systems. Request availability and a quote from Bhavnagar, India.',
    keywords: [
      'marine industrial electronics',
      'shipboard power supply modules',
      'marine signal converters',
      'Schneider Electric marine spares',
      'Mitsubishi marine PLC drive',
      'used marine electronics Alang',
    ],
    h1: 'Industrial Electronics for Ships',
    intro:
      'Marine switchboards and machinery control cabinets rely on robust industrial power supplies, signal converters, relays, and interface modules—many of which are discontinued by original manufacturers. Corona Marine Parts supplies inspected marine electronics sourced near Alang Shipyard in Gujarat, India. We check part numbers, input/output ratings, housing integrity, and terminal blocks before packing and dispatching internationally via courier or air freight.',
    popularBrands: [
      { name: 'ABB', slug: 'abb' },
      { name: 'Schneider Electric', slug: 'schneider-electric' },
      { name: 'Mitsubishi Electric', slug: 'mitsubishi-electric' },
      { name: 'Omron', slug: 'omron' },
      { name: 'Honeywell', slug: 'honeywell' },
    ],
    applications: [
      '24V DC marine switchboard power supply redundancy',
      'Analog signal isolators and temperature/pressure converters',
      'Motor starter relays, drives, and soft-starter electronics',
      'Auxiliary control panel indicators and interface units',
    ],
    inspectionNote:
      'Electronic modules are verified against exact part/revision codes, inspected for moisture or heat damage, and packed in moisture-barrier ESD protection.',
    matchPatterns: ['phoenix contact', 'quint power', 'power supply', 't2900', 'differential current', 'bg02.600'],
  },
  'fire-and-safety': {
    slug: 'fire-and-safety',
    name: 'Fire & Safety Electronics',
    title: 'Marine Fire & Safety Spares | Corona Marine Parts',
    metaDescription:
      'Fire detection panels, detectors, alarms and emergency bridge electronics for vessels. Send your model for compatible spares.',
    keywords: [
      'marine fire detection spares',
      'ship fire alarm panel modules',
      'Autronica fire detector spares',
      'Consilium fire detection parts',
      'oil mist detector marine spares',
      'ship safety electronics Alang',
    ],
    h1: 'Fire Detection and Safety Electronics',
    intro:
      'Maintaining vessel fire detection loops and safety alarm systems often requires exact replacement loop cards, addressable smoke/heat/flame detectors, and repeater panels compatible with existing installations. Corona Marine Parts sources and inspects marine fire and safety electronics from our Bhavnagar warehouse near Alang, India, helping ship managers keep older vessel systems operational with fast international courier delivery.',
    popularBrands: [
      { name: 'Kongsberg', slug: 'kongsberg' },
      { name: 'Honeywell', slug: 'honeywell' },
      { name: 'Autronica', slug: 'autronica' },
      { name: 'Consilium', slug: 'consilium' },
    ],
    applications: [
      'Accommodation and engine room fire detection loops',
      'Fixed fire-fighting release and gas detection panels',
      'Bridge fire alarm repeaters and call-point replacements',
      'Oil mist detection and safety shutdown circuits',
    ],
    inspectionNote:
      'Safety and detection hardware is checked for housing seals, sensor windows, PCB condition, and model compatibility before quotation and shipping.',
  },
  'engine-alarms': {
    slug: 'engine-alarms',
    name: 'Engine Alarm & Monitoring Systems',
    title: 'Marine Engine Alarm & Monitoring Systems | Corona Marine',
    metaDescription:
      'Engine room alarm monitoring systems, RPM monitors, exhaust temperature panels, and pressure alarms sourced from Alang, India.',
    keywords: [
      'marine engine alarm systems',
      'ship engine monitoring system',
      'marine alarm monitoring parts',
      'Komeco ESP-2000-A engine RPM monitor',
      'STX Engine TM-01 exhaust temperature monitor',
      'Schaller MK5 oil mist evaluator',
    ],
    h1: 'Marine Engine Alarm and Monitoring Systems',
    intro:
      'Engine room safety depends on accurate alarm monitoring racks, exhaust gas temperature displays, shaft RPM monitors, pressure switches, and crankcase oil mist evaluators. Corona Marine Parts supplies inspected marine engine alarm systems and monitoring spares from Bhavnagar, India, confirming exact part numbers, hardware condition, and pre-dispatch unit photos before international shipping.',
    popularBrands: [
      { name: 'Komeco', slug: 'komeco' },
      { name: 'STX Engine', slug: 'stx-engine' },
      { name: 'Schaller Automation', slug: 'schaller-automation' },
      { name: 'Wartsila', slug: 'wartsila' },
    ],
    applications: [
      'Main and auxiliary engine RPM speed and overspeed monitoring',
      '12-channel diesel cylinder exhaust gas temperature supervision',
      'Crankcase oil mist safety evaluation and machinery alarm loops',
      'Cargo tank vapour pressure and cooling/lube pressure alarms',
    ],
    inspectionNote:
      'Engine control and alarm spares are inspected for connector pins, calibration tags, and nameplate part numbers, with unit photos sent prior to dispatch.',
    matchPatterns: ['engine speed', 'rpm monitor', 'exhaust gas', 'oil mist', 'sau 8810', 'sau-8810', 'pru-4', 'tm-01', 'esp-2000-a', 'esp-2000', 'komeco', 'stx engine', 'schaller', 'mk5', 'm3000', 'cummins', 'pressure gauge', 'c430-288', 'rm401', 'dem401'],
    parentCluster: { label: 'Marine Automation Parts', href: '/products/marine-automation' },
    relatedClusterLinks: MARINE_AUTOMATION_CLUSTER_LINKS.filter((l) => l.href !== '/products/engine-alarms'),
  },
  'engine-room-automation-system': {
    slug: 'engine-room-automation-system',
    name: 'Engine Room Automation System',
    title: 'Engine Room Automation System & Spares | Corona Marine',
    metaDescription:
      'Engine room automation system modules & engine room automation solutions: ECR controllers, I/O cards & AVRs. 24h air shipping to Singapore, USA & ports.',
    keywords: [
      'engine room automation system',
      'engine room automation solutions',
      'engine room automation solutions Singapore',
      'ship engine room automation spares',
      'ECR alarm and monitoring system',
      'UMS engine room automation modules',
      'Kongsberg RCU502 RIO 420 Hyundai SAU 8810',
      'Wartsila RM401 DEM401 Schaller MK5',
      'Corona Marine Parts Alang',
    ],
    h1: 'Engine Room Automation System & Solutions Spares',
    intro:
      'Reliable engine room automation solutions keep unattended machinery spaces (UMS) and Engine Control Rooms (ECR) operating safely across cargo vessels, tankers, and offshore fleets. Corona Marine Parts supplies inspected engine room automation system spares from Bhavnagar near Alang Shipyard, India—with 24-hour DHL/FedEx air courier export to Singapore (PSA/Tuas), United States ports, Europe, and the Middle East—covering Kongsberg RCU/RIO controllers, Hyundai/Norcontrol signal acquisition units, Wartsila control boards, exhaust and RPM monitors, generator AVRs, and machinery space fire alarm panels.',
    popularBrands: [
      { name: 'Kongsberg', slug: 'kongsberg' },
      { name: 'Norcontrol', slug: 'norcontrol' },
      { name: 'Wartsila', slug: 'wartsila' },
      { name: 'SELCO', slug: 'selco' },
      { name: 'Schaller Automation', slug: 'schaller-automation' },
    ],
    applications: [
      'Engine Control Room (ECR) remote I/O buses & alarm monitoring racks',
      'Main engine speed, exhaust temperature & crankcase oil mist protection',
      'Generator excitation, AVR regulation & 24V switchboard power supplies',
      'Machinery space fire detection, 15ppm bilge & purifier control loops',
    ],
    inspectionNote:
      'Engine room automation modules undergo nameplate/part-number verification, hardware revision checking, connector pin inspection, and ESD anti-static export packing.',
    matchPatterns: [
      'rcu502',
      'rmp420',
      'rdior420',
      'rtb420',
      'rhub200',
      'rser200',
      'sau 8810',
      'sau-8810',
      'pru-4',
      'pru4',
      'rm401',
      'dem401',
      'ta3840c',
      'tm-01',
      'esp-2000-a',
      'esp-2000',
      'mk5',
      'schaller',
      'c6200',
      'flexgen',
      't2900',
      'cosimat',
      'r448',
      'quint power',
      '3051cd2a',
      'c430-288',
      'isg 220-031',
      'te2-36',
      'focas1800',
      'focas-1800',
      'cleantrack',
      'oilcon',
      'engine room automation',
    ],
    parentCluster: { label: 'Marine Automation Parts', href: '/products/marine-automation' },
    relatedClusterLinks: [
      { label: 'Engine Room Automation Solutions Hub', href: '/engine-room-automation-solutions', note: 'Complete ECR subsystem architecture & compatibility guide' },
      { label: 'Marine Fire Alarm Panel Hub', href: '/marine-fire-alarm-panel', note: 'Bridge & machinery space fire alarm panel comparison' },
      ...MARINE_AUTOMATION_CLUSTER_LINKS.filter((l) => l.href !== '/products/engine-room-automation-system'),
    ],
  },
  'navigation': {
    slug: 'navigation',
    name: 'Navigation & Radar Equipment',
    title: 'Navigation and Radar Spare Parts',
    metaDescription:
      'Marine radar spares, magnetrons, gyro compass parts, GPS, AIS, and bridge navigation equipment exported worldwide from Alang, India.',
    keywords: [
      'marine radar spare parts',
      'Furuno navigation spares',
      'JRC radar magnetron spares',
      'gyro compass marine spares',
      'ship bridge electronics India',
      'used marine navigation equipment',
    ],
    h1: 'Navigation and Radar Equipment',
    intro:
      'Corona Marine Parts supplies replacement marine navigation and bridge electronics including radar display boards, transceiver units, gyro compass spares, echo sounder components, and communication parts. Located in Bhavnagar near Alang Shipyard, we help vessel operators locate hard-to-find bridge spares for legacy Furuno, JRC, and other marine navigation models, shipped internationally with commercial export paperwork.',
    popularBrands: [
      { name: 'Furuno', slug: 'furuno' },
      { name: 'JRC', slug: 'jrc' },
      { name: 'Kongsberg', slug: 'kongsberg' },
      { name: 'Rolls-Royce', slug: 'rolls-royce' },
    ],
    applications: [
      'X-band and S-band marine radar transceivers and display monitors',
      'Gyro compass repeater and autopilot control systems',
      'Echo sounder, speed log, and ECDIS bridge consoles',
      'GMDSS marine VHF, MF/HF, and satellite communication units',
    ],
    inspectionNote:
      'Bridge navigation units are inspected for display condition, board cleanliness, and exact model/serial compatibility before export packing.',
    matchPatterns: ['navigation', 'radar', 'rudder', 'wiper', 'sound and light', 'depth control', 'kahlenberg', 'takuyo riken', 'se-corp', 'secorp', 'un 912', 'un-912', 'wt707', 'tr-205w-b', 'wgp-zrp', 'm-611', 'l00121549'],
  },
  'pumps': {
    slug: 'pumps',
    name: 'Pumps & Purifier Controls',
    title: 'Marine Pumps & Purifier Controls | Corona Marine',
    metaDescription:
      'Marine pumps, oil purifier control units, centrifugal pump spares, and separator electronics from Alang, India with worldwide shipping.',
    keywords: [
      'marine purifier control units',
      'Alfa Laval EPC controller spares',
      'centrifugal marine pump parts',
      'HFO purifier spares India',
      'oily water separator monitor spares',
      'ship pump spares Alang',
    ],
    h1: 'Pumps and Purifier Controls',
    intro:
      'Fuel oil and lube oil purifiers, ballast pumps, and bilge systems require dependable electrical controllers, EPC units, solenoid blocks, and mechanical pump assemblies. Corona Marine Parts supplies inspected purifier control modules and marine pump spares from Alang, India, helping vessels avoid costly delays when OEM replacement controllers carry long factory lead times.',
    popularBrands: [
      { name: 'Alfa Laval', slug: 'alfa-laval' },
      { name: 'Mitsubishi Electric', slug: 'mitsubishi-electric' },
      { name: 'Danfoss', slug: 'danfoss' },
      { name: 'ABB', slug: 'abb' },
    ],
    applications: [
      'Heavy fuel oil (HFO) and lube oil centrifugal separators',
      'Purifier EPC control panels and water transducer modules',
      'Engine room cooling, ballast, and bilge pumping systems',
      'Oily water separator (OWS) monitors and ODME control units',
    ],
    inspectionNote:
      'Purifier controllers and pump components are verified by maker part number, inspected for seals and PCB integrity, and securely crated for transit.',
  },
  'hydraulic': {
    slug: 'hydraulic',
    name: 'Hydraulic & Pneumatic Components',
    title: 'Marine Hydraulic and Pneumatic Spares',
    metaDescription:
      'Marine hydraulic pumps, proportional valves, actuators, and pneumatic control spares inspected in Bhavnagar, India for global shipping.',
    keywords: [
      'marine hydraulic components',
      'ship proportional hydraulic valves',
      'Danfoss marine hydraulic spares',
      'deck crane hydraulic controls',
      'pneumatic marine actuators',
      'steering gear hydraulic spares',
    ],
    h1: 'Hydraulic and Pneumatic Components',
    intro:
      'Deck cranes, steering gear, hatch covers, and cargo valve actuators depend on precision hydraulic pumps, proportional valves, and pneumatic positioners. Corona Marine Parts sources and inspects hydraulic and pneumatic marine components from Alang Shipyard, confirming port sizes, pressure ratings, and maker part codes before dispatch to shipyards and marine contractors.',
    popularBrands: [
      { name: 'Danfoss', slug: 'danfoss' },
      { name: 'Rolls-Royce', slug: 'rolls-royce' },
      { name: 'Bosch Rexroth', slug: 'bosch-rexroth' },
      { name: 'Mitsubishi Electric', slug: 'mitsubishi-electric' },
    ],
    applications: [
      'Steering gear and thruster hydraulic power packs',
      'Cargo, ballast, and tank valve remote hydraulic actuators',
      'Deck crane winches, windlasses, and mooring controls',
      'Pneumatic engine start and governor actuator assemblies',
    ],
    inspectionNote:
      'Hydraulic and pneumatic units are checked for port threads, seals, housing integrity, and model plate codes prior to export crating.',
    matchPatterns: ['hydraulic', 'pneumatic', 'smc', 'isg 220-031', 'isg220031'],
  },
  'automatic-voltage-regulators': {
    slug: 'automatic-voltage-regulators',
    name: 'Automatic Voltage Regulators (AVR)',
    title: 'Marine Generator AVR Modules | Corona Marine Parts',
    metaDescription:
      'Marine generator automatic voltage regulator (AVR) modules including AVK Cosimat N and Leroy-Somer R448. Inspected in Alang, India.',
    keywords: [
      'marine AVR module',
      'automatic voltage regulator marine',
      'AVK Cosimat N AVR',
      'Leroy Somer R448 LSB AVR',
      'ship generator voltage regulator',
      'alternator AVR spares Alang',
    ],
    h1: 'Marine Automatic Voltage Regulators (AVR)',
    intro:
      'An automatic voltage regulator (AVR) stabilizes shipboard alternator output voltage as auxiliary loads cycle on and off. Corona Marine Parts supplies inspected marine generator AVR boards and regulator modules—including AVK Cosimat N, Leroy-Somer R448 LSB, and switchboard voltage regulators—sourced from Alang Shipyard and approved suppliers with written condition confirmation on every quote.',
    popularBrands: [
      { name: 'ABB', slug: 'abb' },
      { name: 'Leroy-Somer', slug: 'leroy-somer' },
      { name: 'AVK', slug: 'avk' },
      { name: 'Selco', slug: 'selco' },
    ],
    applications: [
      'Main and emergency diesel generator alternators',
      'Shaft generator voltage excitation and regulation cabinets',
      'Parallel generator reactive load sharing switchboards',
      'Offshore auxiliary power generation units',
    ],
    inspectionNote:
      'Generator AVR boards are checked for potentiometer integrity, sensing terminal blocks, PCB solder joints, and maker part numbers before dispatch.',
    matchPatterns: ['avr', 'voltage regulator', 'cosimat', 'r448', 'alternator regulator', 'c6200', 'flexgen'],
    parentCluster: { label: 'Marine Automation Parts', href: '/products/marine-automation' },
    relatedClusterLinks: [
      ...MARINE_AUTOMATION_CLUSTER_LINKS,
      { label: 'Automation in Ship: Full Systems Guide', href: '/blog/automation-in-ship-systems-equipment-spares-guide', note: 'How ship automation UMS, ECR, power & bridge loops work' },
      { label: 'Kongsberg RCU502 & Controllers', href: '/kongsberg-rcu-controllers', note: 'RCU502 (330924) remote controller units' },
      { label: 'Kongsberg RIO 420 (RMP420, RDIOR420, RTB420)', href: '/kongsberg-rio-420-modules', note: '306712, 306713 & 326843 RIO 420 spares' },
      { label: 'Kongsberg RIO200 (RHUB200-5, RSER200-4)', href: '/kongsberg-rio200-modules', note: '603442 RBUS hub & 603444 serial interface' },
    ],
  },
  'oil-purifier-controls': {
    slug: 'oil-purifier-controls',
    name: 'Oil Purifier Controls',
    title: 'Marine Oil Purifier & Separator Controls | Corona Marine',
    metaDescription:
      'Alfa Laval oil purifier control units, EPC panels, salinometers, and separator spares sourced from Alang, India with worldwide shipping.',
    keywords: [
      'Alfa Laval purifier control unit',
      'marine oil purifier controls',
      'separator EPC control spares',
      'Alfa Laval salinometer DS21',
      'HFO purifier spares Alang',
      'ship separator electronics',
    ],
    h1: 'Marine Oil Purifier & Separator Controls',
    intro:
      'Fuel oil and lube oil purifiers depend on reliable control panels, EPC sequence controllers, and water salinity monitors to keep engine filtration continuous at sea. Corona Marine Parts supplies Alfa Laval automation control units, DS21 salinometer panels, and separator spares inspected in Bhavnagar near Alang Shipyard, with pre-dispatch photos and worldwide export shipping.',
    popularBrands: [
      { name: 'Alfa Laval', slug: 'alfa-laval' },
      { name: 'Mitsubishi Electric', slug: 'mitsubishi-electric' },
      { name: 'ABB', slug: 'abb' },
      { name: 'Danfoss', slug: 'danfoss' },
    ],
    applications: [
      'Heavy fuel oil (HFO) and diesel oil centrifugal purifiers',
      'Main engine lubricating oil separator racks',
      'Freshwater generator salinometer monitoring panels',
      'Solenoid valve blocks and discharge timer modules',
    ],
    inspectionNote:
      'Purifier control units and salinometers undergo part-number verification, faceplate switch checks, PCB visual inspection, and anti-static export packing.',
    matchPatterns: ['alfa laval', 'purifier', 'separator', 'salinometer', 'epc controller'],
  },
  'steering-gear-panels': {
    slug: 'steering-gear-panels',
    name: 'Steering Gear & Rudder Panels',
    title: 'Steering Gear & Rudder Panels | Corona Marine',
    metaDescription:
      'Rolls-Royce steering gear alarm panels, dual pump control modules, rudder angle indicators, and autopilot pump panels from Alang, India.',
    keywords: [
      'steering gear alarm panel',
      'Rolls-Royce steering gear spares',
      'rudder angle indicator display',
      'dual pump control panel marine',
      'autopilot pump control panel',
      'rudder indicator amplifier module',
    ],
    h1: 'Steering Gear Alarm & Rudder Control Panels',
    intro:
      'Bridge and steering flat safety depend on responsive pump monitoring panels, duty/standby dual pump controls, and accurate rudder angle indicators. Corona Marine Parts supplies Rolls-Royce and OEM marine steering gear panels, autopilot pump controllers, and rudder amplifier modules verified by maker part code in Alang, India.',
    popularBrands: [
      { name: 'Rolls-Royce', slug: 'rolls-royce' },
      { name: 'Kongsberg', slug: 'kongsberg' },
      { name: 'Furuno', slug: 'furuno' },
      { name: 'Danfoss', slug: 'danfoss' },
    ],
    applications: [
      'Steering flat hydraulic pump monitoring and alarm cabinets',
      'Duty/standby dual steering gear pump automation panels',
      'Bridge wing and wheelhouse rudder angle indicator displays',
      'Autopilot pump control loops and feedback amplifier racks',
    ],
    inspectionNote:
      'Steering gear and rudder displays are inspected for indicator readability, PCB connector pins, nameplate codes, and protective shock-safe packaging.',
    matchPatterns: ['steering gear', 'rudder', 'dual pump', 'autopilot pump', 'l00121549', 'un 912', 'un-912', 'wt707'],
  },
  'tank-gauging': {
    slug: 'tank-gauging',
    name: 'Tank Gauging & Level Monitoring',
    title: 'Marine Tank Gauging & Water Ingress Panels | Corona Marine',
    metaDescription:
      'Marine tank level monitoring, tank gauging PCBs, vapour pressure panels, and bulk carrier water ingress alarm systems from Alang, India.',
    keywords: [
      'marine tank gauging system',
      'tank level monitoring panel',
      'Panasia PA1300 tank level',
      'SFControl Leveldatic 100S',
      'Panasia AU2032 water ingress alarm',
      'Musasino MEW-113 tank gauging PCB',
    ],
    h1: 'Marine Tank Gauging & Level Monitoring Spares',
    intro:
      'Cargo, ballast, service tank gauging, and cargo hold water ingress monitoring require reliable display panels, multipoint evaluators, and interface PCB cards. Corona Marine Parts supplies Panasia PA1300 and AU2032 panels, SFControl Leveldatic 100S MDU units, Selco M3000 vapour pressure monitors, and tank gauging PCBs inspected in Alang, India.',
    popularBrands: [
      { name: 'Honeywell', slug: 'honeywell' },
      { name: 'Kongsberg', slug: 'kongsberg' },
      { name: 'Selco', slug: 'selco' },
      { name: 'Omron', slug: 'omron' },
    ],
    applications: [
      'Cargo and ballast tank level & temperature gauging',
      'Bulk carrier hold water ingress flooding alarm systems',
      'Tank vapour pressure and inert gas monitoring consoles',
      'Engine room service & bunker tank level displays',
    ],
    inspectionNote:
      'Tank monitoring panels and gauging cards are checked for exact model/PCB revisions, terminal strips, and display integrity prior to export.',
    matchPatterns: ['tank level', 'tank gauging', 'water ingress', 'vapour pressure', 'leveldatic', 'mdu-100s', 'mdu 100s', 'mew113', 'mew-113', 'mew120', 'mew-120', 'pa1300', 'pa-1300', 'au2032', 'au-2032', 'm3000', '3051cd2a'],
  },
  'odme-oil-discharge-monitoring': {
    slug: 'odme-oil-discharge-monitoring',
    name: 'ODME & Bilge Alarm Systems',
    title: 'ODME & 15ppm Bilge Alarms | Corona Marine Parts',
    metaDescription:
      'Marine ODME equipment, ODME MK III, Brannstrom CleanTrack 1000, VAF OILCON, and Fellow Kogyo FOCAS1800 15ppm bilge alarms from Alang, India.',
    keywords: [
      'ODME oil discharge monitoring equipment',
      'ODME MK III spare parts',
      '15ppm bilge alarm monitor',
      'Fellow Kogyo FOCAS1800 bilge alarm',
      'Brannstrom CleanTrack 1000 ODM',
      'VAF Instruments OILCON ODME',
    ],
    h1: 'ODME & 15ppm Bilge Alarm Equipment',
    intro:
      'MARPOL Annex I compliance depends on functional Oil Discharge Monitoring Equipment (ODME) on tankers and accurate 15 ppm bilge alarms on oily water separators. Corona Marine Parts sources ODME MK III computers, Brannstrom CleanTrack 1000 units, VAF OILCON monitors, and Fellow Kogyo FOCAS1800 bilge alarms from Alang Shipyard with clear condition confirmation.',
    popularBrands: [
      { name: 'Kongsberg', slug: 'kongsberg' },
      { name: 'ABB', slug: 'abb' },
      { name: 'Honeywell', slug: 'honeywell' },
      { name: 'Siemens', slug: 'siemens' },
    ],
    applications: [
      'Tanker slop tank and ballast overboard discharge monitoring',
      'Engine room oily water separator (OWS) 15 ppm bilge alarms',
      'MARPOL flow rate, oil content, and valve control computers',
      'Computing units, optical sensors, and flow meter spares',
    ],
    inspectionNote:
      'ODME computers and 15 ppm monitors undergo nameplate/serial verification, housing & terminal checks, and secure crating before international dispatch.',
    matchPatterns: ['odme', 'oil discharge', 'cleantrack', 'oilcon', 'focas1800', 'focas-1800', '15ppm', 'bilge alarm', 'chlorine monitor', 'cdx'],
  },
  'marine-fire-alarm-system': {
    slug: 'marine-fire-alarm-system',
    name: 'Marine Fire Alarm System',
    title: 'Marine Fire Alarm Panel & Systems | Corona Marine Parts',
    metaDescription:
      'Marine fire detection system spares & marine fire alarm panel units: Consilium, Nittan, Safetec & Eltek. 24h air shipping to USA, Singapore & global ports.',
    keywords: [
      'marine fire detection system',
      'marine fire alarm panel',
      'marine fire alarm panels',
      'marine fire alarm system spares',
      'ship fire alarm panel modules',
      'Consilium Salwico CS3000 NSAC1 spares',
      'Eltek AFC04 AFC05 fire detection repeater',
      'Safetec SDS-48 smoke detection panel',
      'Autronica Nittan Ravel marine fire panel',
      'Alang ship fire alarm spares',
    ],
    h1: 'Marine Fire Alarm Panel & Detection Systems',
    intro:
      'A reliable marine fire detection system and fire alarm panel setup is critical for wheelhouse, accommodation, cargo hold, and engine room fire safety. Corona Marine Parts supplies inspected marine fire alarm panels, repeater units, addressable smoke/heat sensors, and Salwico loop modules sourced in Alang, India, with 24-hour express air delivery to United States ports (Houston, New Orleans, Miami, Savannah), Singapore, and worldwide repair yards.',
    popularBrands: [
      { name: 'Consilium', slug: 'consilium' },
      { name: 'Autronica', slug: 'autronica' },
      { name: 'Nittan', slug: 'nittan' },
      { name: 'Safetec', slug: 'safetec' },
      { name: 'Kongsberg', slug: 'kongsberg' },
    ],
    applications: [
      'Wheelhouse and ECR marine fire alarm panel & repeater installations',
      'Engine room automation & machinery space addressable fire loops',
      'Fixed CO2 release, sprinkler supervision, and zone annunciators',
      'Replacement fire alarm PCB cards, relays, and power supply modules',
    ],
    inspectionNote:
      'Marine fire alarm panels and detector modules are checked for model/part markings, display clarity, terminal integrity, and ESD packaging before worldwide export.',
    matchPatterns: ['fire alarm', 'smoke detection', 'consilium', 'salwico', 'eltek', 'safetec', 'ravel', 'nittan'],
    parentCluster: { label: 'Marine Automation Parts', href: '/products/marine-automation' },
    relatedClusterLinks: [
      { label: 'Marine Fire Alarm Panel Guide & Comparison', href: '/marine-fire-alarm-panel', note: 'Compare Consilium, Nittan, Ravel, Safetec & Eltek panels' },
      { label: 'Marine Fire Detection System: Types & Guide', href: '/blog/marine-fire-alarm-panels-smoke-detection-spares-guide', note: 'Smoke, heat & flame detector principles + SOLAS panels' },
      { label: 'Engine Room Automation System', href: '/products/engine-room-automation-system', note: 'ECR alarm & machinery monitoring integration' },
      { label: 'Engine Room Automation Solutions', href: '/engine-room-automation-solutions', note: 'Complete vessel engine room automation architecture' },
      { label: 'Fire Detection & Alarm Spares', href: '/products/fire-detection-spares', note: 'Smoke extraction, CO2 release & loop module inventory' },
    ],
  },
  'fire-detection-spares': {
    slug: 'fire-detection-spares',
    name: 'Fire Detection & Alarm Spares',
    title: 'Marine Fire Detection System Panels | Corona Marine',
    metaDescription:
      'Marine fire detection system spares: Consilium CS3000, NSAC1, Eltek AFC04/05, Ravel RE-104 & Safetec SDS48. 24h air courier to USA, Singapore & all ports.',
    keywords: [
      'marine fire detection system',
      'marine fire alarm system spares',
      'Consilium Salwico CS3000 spares',
      'Consilium NSAC1 fire alarm panel',
      'Consilium SPK2 UTK2 LPK2 modules',
      'Eltek AFC04 AFC05 fire repeater',
      'Safetec SDS48 smoke detection panel',
    ],
    h1: 'Marine Fire Detection System & Alarm Spares',
    intro:
      'Keeping a vessel marine fire detection system, smoke extraction cabinet, and CO2 release system compliant requires exact replacement panels, loop cards, power supplies, and repeaters. Corona Marine Parts supplies Consilium Salwico CS3000/NSAC1 panels, UTK2/LPK2/SPK2 modules, Eltek repeaters, Safetec SDS48 panels, Ravel RE-104 panels, and Nittan addressable units inspected in Alang, India with 24-hour international air courier to United States, Singapore, European, and Middle Eastern ports.',
    popularBrands: [
      { name: 'Consilium', slug: 'consilium' },
      { name: 'Autronica', slug: 'autronica' },
      { name: 'Kongsberg', slug: 'kongsberg' },
      { name: 'Honeywell', slug: 'honeywell' },
    ],
    applications: [
      'Bridge and ECR addressable marine fire alarm control panels',
      'Engine room and cargo hold smoke detection cabinets',
      'Fixed CO2 and sprinkler release alarm monitoring systems',
      'Fire alarm loop processor, power supply, and repeater cards',
    ],
    inspectionNote:
      'Fire alarm panels and loop modules are inspected for nameplate code, PCB condition, terminal screws, and display glass before anti-static dispatch.',
    matchPatterns: ['fire', 'smoke detection', 'co2 release', 'sprinkler', 'consilium', 'salwico', 'safetec', 'eltek', 'nittan', 'ravel'],
  },
  'plc-and-io-modules': {
    slug: 'plc-and-io-modules',
    name: 'PLC & I/O Modules',
    title: 'Marine PLC & I/O Modules Supplier | Corona Marine',
    metaDescription:
      'Marine PLC, signal acquisition, and remote I/O control modules from Alang, India. Verified nameplate part numbers and worldwide export.',
    keywords: [
      'marine PLC modules',
      'marine remote I/O modules',
      'ship automation PLC',
      'Hyundai Nor Control SAU 8810',
      'Hyundai PRU-4 PNU control module',
      'used marine I/O card',
    ],
    h1: 'Marine PLC and I/O Modules for Ship Automation',
    intro:
      'Corona Marine Parts supplies marine automation I/O acquisition units, bus interface modules, and control rack spares for shipboard engine room and machinery monitoring systems. Each listing states unit condition clearly, and our Bhavnagar team matches exact maker part numbers, terminal layouts, and hardware revisions from your nameplate photo before quoting.',
    popularBrands: [
      { name: 'Hyundai', slug: 'hyundai' },
      { name: 'Norcontrol', slug: 'norcontrol' },
      { name: 'Wartsila', slug: 'wartsila' },
      { name: 'Honeywell', slug: 'honeywell' },
    ],
    applications: [
      'Engine room signal acquisition and remote I/O field racks',
      'Vessel alarm monitoring and distributed control modules',
      'Serial and bus communication interfaces in ECR cabinets',
      'Power supply and termination cards inside automation cubicles',
    ],
    inspectionNote:
      'PLC and remote I/O modules undergo nameplate verification, backplane pin checks, terminal inspection, and ESD packaging prior to worldwide export.',
    matchPatterns: ['plc', 'i/o', 'io module', 'signal acquisition', 'sau 8810', 'sau-8810', 'pru-4', 'pru4', 'rm401', 'ta3840c', 'rcu502', 'rmp420', 'rdior420', 'rtb420', 'rhub200', 'rser200'],
    parentCluster: { label: 'Marine Automation Parts', href: '/products/marine-automation' },
    relatedClusterLinks: MARINE_AUTOMATION_CLUSTER_LINKS.filter((l) => l.href !== '/products/plc-and-io-modules'),
  },
  'marine-automation-control-modules': {
    slug: 'marine-automation-control-modules',
    name: 'Marine Automation Control Modules',
    title: 'Marine Automation Control Modules & Spares | Corona Marine',
    metaDescription:
      'Marine automation control modules, generator AVR controllers, signal acquisition units, and ODME control enclosures from Alang, India.',
    keywords: [
      'marine automation control modules',
      'ship control modules',
      'marine electronic control units',
      'Hyundai PRU-4 PNU Wartsila RM401',
      'Honeywell TA3840C SELCO C6200 AVK Cosimat N',
    ],
    h1: 'Marine Automation Control Modules',
    intro:
      'Vessel engine rooms, switchboards, and ballast systems rely on dedicated electronic control modules for generator voltage regulation, signal acquisition, process communication, and monitoring. Corona Marine Parts supplies inspected marine control modules from Bhavnagar, India—confirming nameplate part codes, revisions, and photos prior to dispatch.',
    popularBrands: [
      { name: 'Honeywell', slug: 'honeywell' },
      { name: 'SELCO', slug: 'selco' },
      { name: 'AVK', slug: 'avk' },
      { name: 'Leroy-Somer', slug: 'leroy-somer' },
    ],
    applications: [
      'Engine control room automation & signal acquisition cabinets',
      'Auxiliary generator excitation, AVR & differential protection',
      'Oil discharge monitoring computers and pressurized ECS enclosures',
      'Communication controllers and switchboard power modules',
    ],
    inspectionNote:
      'Electronic control modules are checked for model suffixes, hardware revisions, connector pins, and ESD safe export packing.',
    matchPatterns: ['control module', 'control unit', 'voltage regulator', 'avr', 'sau 8810', 'sau-8810', 'pru-4', 'pru4', 'ta3840c', 'rm401', 'cosimat', 'r448', 'c6200', 'cleantrack', 'tcl-4', 'bg02.600'],
    parentCluster: { label: 'Marine Automation Parts', href: '/products/marine-automation' },
    relatedClusterLinks: MARINE_AUTOMATION_CLUSTER_LINKS.filter((l) => l.href !== '/products/marine-automation-control-modules'),
  },
  'marine-automation-sensors': {
    slug: 'marine-automation-sensors',
    name: 'Marine Automation Sensors & Transmitters',
    title: 'Marine Sensors & Transmitters | Corona Marine Parts',
    metaDescription:
      'Marine pressure transmitters, angle converters, pressure switches, temperature controllers, and 15ppm bilge sensors from Alang, India.',
    keywords: [
      'marine automation sensors',
      'marine pressure transmitter',
      'marine temperature sensor',
      'Rosemount 3051CD2A marine transmitter',
      'Camille Bauer KINAX WT707',
      'Nagano Keiki C430-288 SMC ISG 220-031',
    ],
    h1: 'Marine Automation Sensors and Transmitters',
    intro:
      'Accurate shipboard process instrumentation requires matching measurement range, output signal, and process fitting code. Corona Marine Parts supplies marine differential pressure transmitters, angular position converters, pressure switches, temperature controllers, and water/bilge monitors sourced from Alang, India with verified nameplate codes.',
    popularBrands: [
      { name: 'Rosemount', slug: 'rosemount' },
      { name: 'Camille Bauer', slug: 'camille-bauer' },
      { name: 'Nagano Keiki', slug: 'nagano-keiki' },
      { name: 'SMC', slug: 'smc' },
    ],
    applications: [
      'Differential pressure tank level, filter & steam 4-20 mA HART loops',
      'Rudder angle, controllable-pitch propeller & valve feedback',
      'Main engine lube oil, air & cooling pressure switches and gauges',
      'Tank cleaning heater control, 15 ppm bilge & chlorine analyzers',
    ],
    inspectionNote:
      'Sensors, switches, and transmitters are checked for full model-code digits, wetted thread condition, electrical terminals, and protective packing.',
    matchPatterns: ['differential pressure transmitter', 'angle transmitter', 'pressure switch', 'pressure control switch', 'pressure gauge', 'temperature controller', 'exhaust gas temperature', 'rpm monitor', 'oil mist', 'chlorine monitor', 'bilge alarm', 'salinometer', 'kinax', 'wt707', 'rosemount', '3051cd2a', 'c430-288', 'isg 220-031', 'te2-36', 'tm-01', 'esp-2000-a', 'focas-1800', 'focas1800', 'oilcon', 'cdx', 'mk5'],
    parentCluster: { label: 'Marine Automation Parts', href: '/products/marine-automation' },
    relatedClusterLinks: MARINE_AUTOMATION_CLUSTER_LINKS.filter((l) => l.href !== '/products/marine-automation-sensors'),
  },
  'pcb-cards': {
    slug: 'pcb-cards',
    name: 'Marine PCB Cards',
    title: 'Marine Automation PCB Cards & Boards | Corona Marine',
    metaDescription:
      'Inspected marine automation PCB cards, microprocessor control boards, and tank gauging PCBs from Alang, India. Send board code for a quote.',
    keywords: [
      'marine automation PCB cards',
      'marine control PCB',
      'ship automation circuit boards',
      'Musasino MEW-113 PCB card',
      'Omron XCSA-6422 MEW-120 PCB',
      'Wartsila DEM401 2711304320 PCB module',
    ],
    h1: 'Marine Automation PCB Cards and Electronic Boards',
    intro:
      'Marine control consoles, engine alarm racks, steering pump panels, and tank gauging cabinets depend on dedicated circuit boards often discontinued by makers. Corona Marine Parts supplies inspected marine automation PCB cards by printed board number and revision from Bhavnagar, India, sharing close-up board photos before dispatch.',
    popularBrands: [
      { name: 'Musasino', slug: 'musasino' },
      { name: 'Omron', slug: 'omron' },
      { name: 'Wartsila', slug: 'wartsila' },
      { name: 'Rolls-Royce', slug: 'rolls-royce' },
    ],
    applications: [
      'Tank level gauging microprocessor and interface PCBs (MEW-113 / MEW-120)',
      'Main engine automation & monitoring backplane boards (DEM401)',
      'Autopilot and hydraulic steering pump control PCBs (L00121549)',
      'Obsolete marine alarm and instrumentation amplifier boards',
    ],
    inspectionNote:
      'Printed circuit boards are inspected for capacitor condition, solder joints, burn marks, and exact edge-connector/part-number matching before ESD shipping.',
    matchPatterns: ['pcb', 'circuit board', 'mew-113', 'mew113', 'mew-120', 'mew120', 'dem401', '2711304320', 'xcsa-6422', 'l00121549'],
    parentCluster: { label: 'Marine Automation Parts', href: '/products/marine-automation' },
    relatedClusterLinks: MARINE_AUTOMATION_CLUSTER_LINKS.filter((l) => l.href !== '/products/pcb-cards'),
  },
  'marine-control-panels': {
    slug: 'marine-control-panels',
    name: 'Marine Control Panels',
    title: 'Marine Control Panels & Spares Supplier | Corona Marine',
    metaDescription:
      'Marine control panels, generator panels, tank level displays, and bridge operator consoles from Alang, India. Request availability.',
    keywords: [
      'marine control panels',
      'ship control panels',
      'marine engine control panel parts',
      'Rolls-Royce UN 912 display unit',
      'Panasia PA-1300 AU-2032 panel',
      'SF-Control MDU 100S SELCO FlexGen UI',
    ],
    h1: 'Marine Control Panels and Automation Equipment',
    intro:
      'Corona Marine Parts supplies inspected marine control panels, bridge indication units, generator panels, and tank level consoles sourced in Bhavnagar near Alang Shipyard, India. Each unit shows its true condition grade and undergoes display, bezel, switch, and terminal inspection before dispatch.',
    popularBrands: [
      { name: 'Rolls-Royce', slug: 'rolls-royce' },
      { name: 'Panasia', slug: 'panasia' },
      { name: 'SELCO', slug: 'selco' },
      { name: 'SF-Control', slug: 'sfcontrol' },
    ],
    applications: [
      'Bridge steering gear, depth, horn & window wiper control panels',
      'Cargo tank level, vapour pressure & hold water ingress panels',
      'Generator switchboard displays and freshwater salinometer units',
      'Shipboard smoke/fire repeater panels and operator displays',
    ],
    inspectionNote:
      'Control panels are inspected for LCD/LED visibility, membrane switch feel, enclosure seals, and terminal labelling prior to shipping.',
    matchPatterns: ['control panel', 'display unit', 'display monitor', 'alarm panel', 'indicator', 'wiper control', 'signal controller', 'depth control', 'cs3000', 'nsac-1', 'sds-48', 're-104', 'afc.04', 'salinometer ds21', 'pa-1300', 'mdu 100s', 'tm-01', 'esp-2000-a'],
    parentCluster: { label: 'Marine Automation Parts', href: '/products/marine-automation' },
    relatedClusterLinks: MARINE_AUTOMATION_CLUSTER_LINKS.filter((l) => l.href !== '/products/marine-control-panels'),
  },
  'ship-electrical-components': {
    slug: 'ship-electrical-components',
    name: 'Ship Electrical Components',
    title: 'Ship Electrical Components & AVR Spares | Corona Marine',
    metaDescription:
      'Ship electrical components, switchboard power supplies, generator AVR regulators, and differential current relays from Alang, India.',
    keywords: [
      'ship electrical components',
      'marine 24V power supply',
      'AVK Cosimat N Phoenix Contact QUINT POWER',
      'SELCO T2900 SELCO FlexGen UI',
      'SE-CORP wiper box Kahlenberg M-611',
    ],
    h1: 'Ship Electrical Components & Power Spares',
    intro:
      'Marine main switchboards, auxiliary generator panels, and wheelhouse consoles rely on regulated 24 VDC power supplies, generator AVR modules, differential current protection relays, and electrical controller boxes. Corona Marine Parts supplies inspected ship electrical components from Bhavnagar near Alang Shipyard, India.',
    popularBrands: [
      { name: 'SELCO', slug: 'selco' },
      { name: 'Phoenix Contact', slug: 'phoenix-contact' },
      { name: 'AVK', slug: 'avk' },
      { name: 'Leroy-Somer', slug: 'leroy-somer' },
    ],
    applications: [
      '24 VDC switchboard redundancy and automation rack power supplies',
      'Alternator voltage regulation and differential current protection',
      'Bridge electrical horn, whistle, and wiper control boxes',
      'Switchboard control power modules and safety relays',
    ],
    inspectionNote:
      'Electrical modules are checked for terminal blocks, rated input/output plate codes, and insulation condition before ESD export packing.',
    matchPatterns: ['avr', 'voltage regulator', 'cosimat', 'r448', 't2900', 'quint power', 'power supply', 'differential current', 'bg02.600', 'flexgen', 'wgp-zrp', 'm-611'],
    parentCluster: { label: 'Marine Automation Parts', href: '/products/marine-automation' },
    relatedClusterLinks: [
      ...MARINE_AUTOMATION_CLUSTER_LINKS,
      { label: 'Automation in Ship: Full Systems Guide', href: '/blog/automation-in-ship-systems-equipment-spares-guide', note: 'How ship automation UMS, ECR, power & bridge loops work' },
      { label: 'Kongsberg RCU502 & Controllers', href: '/kongsberg-rcu-controllers', note: 'RCU502 (330924) remote controller units' },
      { label: 'Kongsberg RIO 420 (RMP420, RDIOR420, RTB420)', href: '/kongsberg-rio-420-modules', note: '306712, 306713 & 326843 RIO 420 spares' },
      { label: 'Kongsberg RIO200 (RHUB200-5, RSER200-4)', href: '/kongsberg-rio200-modules', note: '603442 RBUS hub & 603444 serial interface' },
    ],
  },
  'engine-machinery-spare-parts': {
    slug: 'engine-machinery-spare-parts',
    name: 'Engine & Machinery Spare Parts',
    title: 'Marine Engine & Machinery Spare Parts | Corona Marine',
    metaDescription:
      'Marine machinery spare parts, ship diesel injectors, alternator AVRs, pressure gauges & exhaust monitors from Alang, India. 24h global air courier.',
    keywords: [
      'marine machinery spare parts',
      'marine machinery spares',
      'marine engine machinery spare parts',
      'vessel engine spare parts',
      'ship machinery spare parts',
      'Cummins fuel injector 3406604-20',
      'Leroy-Somer R448 LSB AVR',
      'STX Engine TM-01 Komeco ESP-2000-A',
    ],
    h1: 'Marine Engine and Machinery Spare Parts',
    intro:
      'Corona Marine Parts supplies inspected marine machinery spare parts, vessel engine components, diesel fuel injection spares, alternator AVRs, pressure gauges, and exhaust/RPM monitoring hardware from Bhavnagar near Alang Shipyard, India, with 24-hour international air courier worldwide.',
    popularBrands: [
      { name: 'STX Engine', slug: 'stx-engine' },
      { name: 'Leroy-Somer', slug: 'leroy-somer' },
      { name: 'Cummins', slug: 'cummins' },
      { name: 'Wartsila', slug: 'wartsila' },
    ],
    applications: [
      'Main and auxiliary diesel fuel injection & valve gear',
      'Generator alternator AVR and excitation control',
      'Exhaust gas temperature and shaft RPM alarm loops',
      'Crankcase oil mist detection and engine pressure instrumentation',
    ],
    inspectionNote:
      'Engine and machinery parts are checked for maker part numbers, mechanical threads/seals, and clean export packing.',
    matchPatterns: ['cummins', 'injector', 'r448', 'tm-01', 'esp-2000-a', 'schaller', 'mk5', 'pressure gauge'],
  },
};

const ALIAS_MAP: Record<string, string> = {
  [BWTS_SLUG]: BWTS_SLUG,
  'automation': 'marine-automation',
  'marine-automation': 'marine-automation',
  'plc-and-io-modules': 'plc-and-io-modules',
  'plc-modules': 'plc-and-io-modules',
  'marine-automation-control-modules': 'marine-automation-control-modules',
  'automation-control-modules': 'marine-automation-control-modules',
  'marine-automation-sensors': 'marine-automation-sensors',
  'marine-sensors': 'marine-automation-sensors',
  'pcb-cards': 'pcb-cards',
  'marine-pcb-cards': 'pcb-cards',
  'marine-automation-pcb-cards': 'pcb-cards',
  'marine-control-panels': 'marine-control-panels',
  'control-panels': 'marine-control-panels',
  'electronics': 'industrial-electronics',
  'industrial-electronics': 'industrial-electronics',
  'safety': 'fire-and-safety',
  'fire-and-safety': 'fire-and-safety',
  'fire-alarm': 'fire-detection-spares',
  'fire-alaram': 'fire-detection-spares',
  'marine-fire-alarm-system': 'marine-fire-alarm-system',
  'marine-fire-alaram-system': 'marine-fire-alarm-system',
  'marine-fire-alarm-panel': 'marine-fire-alarm-system',
  'marine-fire-alarm-panels': 'marine-fire-alarm-system',
  'engine-room-automation': 'engine-room-automation-system',
  'engine-room-automation-system': 'engine-room-automation-system',
  'engine-room-automation-solutions': 'engine-room-automation-system',
  'fire-detection': 'fire-detection-spares',
  'fire-detection-spares': 'fire-detection-spares',
  'engine-spare-parts': 'engine-alarms',
  'engine-alarms': 'engine-alarms',
  'engine-alarm-monitoring-systems': 'engine-alarms',
  'engine-machinery-spare-parts': 'engine-machinery-spare-parts',
  'ship-electrical-components': 'ship-electrical-components',
  'generators': 'engine-alarms',
  'navigation': 'navigation',
  'navigation-and-radar': 'navigation',
  'pumps': 'pumps',
  'pumps-and-purifier-controls': 'pumps',
  'hydraulic': 'hydraulic',
  'hydraulic-components': 'hydraulic',
  'deck-machinery': 'hydraulic',
  'avr': 'automatic-voltage-regulators',
  'voltage-regulators': 'automatic-voltage-regulators',
  'automatic-voltage-regulators': 'automatic-voltage-regulators',
  'oil-purifier-controls': 'oil-purifier-controls',
  'purifier-controls': 'oil-purifier-controls',
  'steering-gear': 'steering-gear-panels',
  'steering-gear-panels': 'steering-gear-panels',
  'steering-gear-alarm-panels': 'steering-gear-panels',
  'tank-gauging': 'tank-gauging',
  'tank-level-monitoring': 'tank-gauging',
  'odme': 'odme-oil-discharge-monitoring',
  'oil-discharge-monitoring': 'odme-oil-discharge-monitoring',
  'odme-oil-discharge-monitoring': 'odme-oil-discharge-monitoring',
};

export const CORE_CATEGORY_SLUGS = [
  'ballast-water-treatment-systems',
  'marine-automation',
  'industrial-electronics',
  'fire-and-safety',
  'engine-alarms',
] as const;

export const FUNCTIONAL_CATEGORY_SLUGS = [
  'pr-electronics',
  'engine-room-automation-system',
  'plc-and-io-modules',
  'marine-automation-control-modules',
  'marine-automation-sensors',
  'pcb-cards',
  'marine-control-panels',
  'automatic-voltage-regulators',
  'oil-purifier-controls',
  'steering-gear-panels',
  'tank-gauging',
  'odme-oil-discharge-monitoring',
  'marine-fire-alarm-system',
  'fire-detection-spares',
  'ship-electrical-components',
  'engine-machinery-spare-parts',
] as const;

export const ALL_SEO_CATEGORY_SLUGS = [
  ...CORE_CATEGORY_SLUGS,
  ...FUNCTIONAL_CATEGORY_SLUGS,
  'navigation',
  'pumps',
  'hydraulic',
] as const;

export function isKnownCategorySeoSlug(slug: string): boolean {
  const key = decodeURIComponent(slug || '').toLowerCase().trim();
  const mapped = ALIAS_MAP[key];
  return Boolean(PROFILES[key] || (mapped && PROFILES[mapped]));
}

function formatCategoryDisplayName(rawName: string): string {
  const acronyms = new Set(['pcb', 'plc', 'odme', 'avr', 'io', 'i/o', 'hmi', 'vfd']);
  return String(rawName || '')
    .trim()
    .replace(/alaram/gi, 'Alarm')
    .replace(/\s+/g, ' ')
    .split(' ')
    .map((word) => {
      const lower = word.toLowerCase();
      if (acronyms.has(lower)) return word.toUpperCase();
      if (/^[A-Z0-9&/-]+$/.test(word) && word.length > 4) {
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
      }
      if (/^[a-z]/.test(word)) {
        return word.charAt(0).toUpperCase() + word.slice(1);
      }
      return word;
    })
    .join(' ');
}

export function getCategorySeoProfile(
  slugOrName: string,
  fallbackName?: string
): CategorySeoProfile {
  const key = slugOrName.toLowerCase().trim();
  const mappedKey = ALIAS_MAP[key];
  if (mappedKey && PROFILES[mappedKey]) {
    const profile = PROFILES[mappedKey];
    return {
      ...profile,
      title: formatAbsoluteSeoTitle(profile.title, 60),
    };
  }

  for (const [alias, target] of Object.entries(ALIAS_MAP)) {
    if (key.includes(alias) && PROFILES[target]) {
      const profile = PROFILES[target];
      return {
        ...profile,
        title: formatAbsoluteSeoTitle(profile.title, 60),
      };
    }
  }

  const rawDisplay =
    fallbackName ||
    slugOrName.replace(/-/g, ' ');
  const displayName = formatCategoryDisplayName(rawDisplay);
  const rawSeoTitle = /spare parts$/i.test(displayName)
    ? `${displayName}, Alang`
    : `${displayName} Spare Parts, Alang`;

  return {
    slug: slugOrName,
    name: displayName,
    title: formatAbsoluteSeoTitle(rawSeoTitle, 60),
    metaDescription: `Supply of new, unused surplus and used ${displayName.toLowerCase()} from Bhavnagar, near Alang, India. Inspected before dispatch with worldwide shipping.`,
    keywords: [
      `${displayName.toLowerCase()} marine spare parts`,
      `ship ${displayName.toLowerCase()}`,
      `used ${displayName.toLowerCase()} Alang`,
      'Corona Marine Parts',
      'marine spares exporter India',
    ],
    h1: /spare parts$/i.test(displayName) ? displayName : `${displayName} Spare Parts`,
    intro: `Corona Marine Parts supplies ${displayName.toLowerCase()} sourced from commercial vessels in Alang Shipyard and approved suppliers. From our Bhavnagar facility in Gujarat, India, we inspect every unit for nameplate accuracy and physical condition before dispatch, and support ship owners, fleet managers, and repair yards with worldwide air courier and freight logistics.`,
    popularBrands: [
      { name: 'Kongsberg', slug: 'kongsberg' },
      { name: 'ABB', slug: 'abb' },
      { name: 'Furuno', slug: 'furuno' },
      { name: 'Honeywell', slug: 'honeywell' },
    ],
    applications: [
      'Commercial cargo vessels, tankers, and bulk carriers',
      'Offshore support vessels and marine repair dry-docks',
      'Scheduled maintenance and urgent obsolete part replacements',
    ],
    inspectionNote: `Every ${displayName.toLowerCase()} unit is inspected for model plate verification, housing and terminal condition, and safe export packaging.`,
  };
}

const PRODUCT_CLUSTER_CANDIDATE_SLUGS = [
  'engine-room-automation-system',
  'plc-and-io-modules',
  'marine-automation-control-modules',
  'marine-automation-sensors',
  'pcb-cards',
  'engine-alarms',
  'marine-fire-alarm-system',
  'fire-detection-spares',
  'automatic-voltage-regulators',
  'odme-oil-discharge-monitoring',
  'tank-gauging',
  'steering-gear-panels',
  'oil-purifier-controls',
  'ship-electrical-components',
  'marine-control-panels',
  'navigation',
  'industrial-electronics',
  'hydraulic',
  'marine-automation',
] as const;

export function matchesCategoryPatterns(haystack: string, patterns?: string[]): boolean {
  if (!patterns || patterns.length === 0) return false;
  return patterns.some((raw) => {
    const token = raw.trim().toLowerCase();
    if (!token) return false;
    const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = token.length <= 4 ? new RegExp(`\\b${escaped}\\b`, 'i') : new RegExp(escaped, 'i');
    return regex.test(haystack);
  });
}

export function getRelevantCategoriesForProduct(
  product: any,
  max = 5
): Array<{ slug: string; name: string }> {
  const results: Array<{ slug: string; name: string }> = [];
  const seen = new Set<string>();

  const pushSlug = (slug: string, fallbackName?: string) => {
    if (!slug || seen.has(slug) || results.length >= max) return;
    const profile = getCategorySeoProfile(slug, fallbackName);
    if (!profile || seen.has(profile.slug)) return;
    seen.add(profile.slug);
    results.push({ slug: profile.slug, name: profile.name });
  };

  if (product?.category && typeof product.category === 'object') {
    const primarySlug = getCategorySlug(product.category);
    if (primarySlug) {
      pushSlug(primarySlug, product.category.name);
    }
  }

  const haystack = [
    product?.slug,
    product?.title,
    product?.primaryKeyword,
    Array.isArray(product?.keywords) ? product.keywords.join(' ') : '',
    product?.modelNumber,
    product?.sku,
    product?.summary,
    product?.description,
  ]
    .filter(Boolean)
    .join(' ');

  if (!haystack) return results;

  for (const candidateSlug of PRODUCT_CLUSTER_CANDIDATE_SLUGS) {
    if (results.length >= max) break;
    if (seen.has(candidateSlug)) continue;
    const profile = PROFILES[candidateSlug];
    if (profile && matchesCategoryPatterns(haystack, profile.matchPatterns)) {
      pushSlug(profile.slug, profile.name);
    }
  }

  return results;
}
