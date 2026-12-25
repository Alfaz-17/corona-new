import { formatAbsoluteSeoTitle } from '@/lib/site-config';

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
}

const PROFILES: Record<string, CategorySeoProfile> = {
  'marine-automation': {
    slug: 'marine-automation',
    name: 'Marine Automation',
    title: 'Marine Automation Spare Parts | Corona Marine Parts',
    metaDescription:
      'Marine PLC, I/O modules, control units and PCB cards with stated condition. Request a quote by part number.',
    keywords: [
      'marine automation parts',
      'marine automation spares',
      'marine automation spare parts supplier India',
      'used and reconditioned marine automation equipment',
      'ship PLC HMI I/O modules',
      'marine remote I/O modules',
      'Kongsberg ABB Siemens Alang marine automation',
      'Alang ship spare parts stockist',
    ],
    h1: 'Marine Automation Spare Parts',
    intro:
      'Find control units, I/O modules, PCB cards, transmitters and monitoring equipment for ships. Every listing states whether the item is new, reconditioned or used. If your part is not listed, send a nameplate photo and we will search for it.',
    popularBrands: [
      { name: 'Kongsberg', slug: 'kongsberg' },
      { name: 'ABB', slug: 'abb' },
      { name: 'Siemens', slug: 'siemens' },
      { name: 'Honeywell', slug: 'honeywell' },
      { name: 'Yokogawa', slug: 'yokogawa' },
    ],
    applications: [
      'Engine control room (ECR) consoles and PLC racks',
      'Cargo, ballast, and tank level monitoring systems',
      'Power management and generator load-sharing panels',
      'Bridge and machinery alarm & monitoring stations',
    ],
    inspectionNote:
      'Automation boards and PLC/I/O cards undergo visual PCB inspection, pin/terminal verification, nameplate matching, and anti-static export packaging prior to dispatch.',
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
    name: 'Engine Spare Parts & Alarms',
    title: 'Engine Room Alarm and Control Spares',
    metaDescription:
      'Engine remote control, alarm monitoring, sensors, and machinery spare parts for ships. Condition stated and shipped worldwide from Gujarat, India.',
    keywords: [
      'engine room alarm systems',
      'marine governor speed control',
      'Woodward 2301D marine governor',
      'ship engine monitoring modules',
      'Wartsila automation spares',
      'engine control spares Alang',
    ],
    h1: 'Engine Alarm and Control Systems',
    intro:
      'Engine room reliability depends on accurate alarm monitoring units, speed governors, pressure/temperature switches, and propulsion control levers. Corona Marine Parts supplies engine alarm panels, monitoring modules, and engine room machinery components sourced in Alang, Gujarat. Every item is supplied with clear condition grading (new, reconditioned, or used) and verified part numbers before dispatch to ship repair yards and vessel managers globally.',
    popularBrands: [
      { name: 'Woodward', slug: 'woodward' },
      { name: 'Wartsila', slug: 'wartsila' },
      { name: 'Kongsberg', slug: 'kongsberg' },
      { name: 'Rolls-Royce', slug: 'rolls-royce' },
    ],
    applications: [
      'Main and auxiliary engine alarm & monitoring racks',
      'Bridge-to-engine-room telegraph and remote propulsion control',
      'Generator load sharing, governor, and overspeed protection',
      'Exhaust gas temperature, lube oil, and cooling water monitoring',
    ],
    inspectionNote:
      'Engine control and alarm spares are inspected for connector pins, calibration tags, and nameplate part numbers, with unit photos sent prior to dispatch.',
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
    matchPatterns: ['avr', 'voltage regulator', 'cosimat', 'r448', 'alternator regulator'],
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
    matchPatterns: ['steering gear', 'rudder', 'dual pump', 'autopilot pump', 'l00121549'],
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
    matchPatterns: ['tank level', 'tank gauging', 'water ingress', 'vapour pressure', 'leveldatic', 'mdu-100s', 'mew113', 'mew120', 'pa1300', 'au2032'],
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
    matchPatterns: ['odme', 'oil discharge', 'cleantrack', 'oilcon', 'focas1800', '15ppm', 'bilge alarm'],
  },
  'marine-fire-alarm-system': {
    slug: 'marine-fire-alarm-system',
    name: 'Marine Fire Alarm System',
    title: 'Marine Fire Alarm Systems & Panels | Corona Marine',
    metaDescription:
      'Marine fire alarm panels, loop modules, smoke detectors, and repeater units sourced from Alang, India. Condition stated in writing. Request a quote.',
    keywords: [
      'marine fire alarm system spares',
      'ship fire alarm panel modules',
      'Consilium Salwico CS3000 NSAC1 spares',
      'Eltek AFC04 AFC05 fire detection repeater',
      'Safetec SDS-48 smoke detection panel',
      'Autronica Nittan Ravel marine fire panel',
      'Alang ship fire alarm spares',
    ],
    h1: 'Marine Fire Alarm Systems & Panels',
    intro:
      'A reliable vessel fire alarm system is essential for bridge and engine room safety. Corona Marine Parts supplies inspected marine fire detection panels, repeater units, addressable smoke/heat sensors, and loop boards sourced in Alang, India, with condition grading and export paperwork confirmed on every quote.',
    popularBrands: [
      { name: 'Consilium', slug: 'consilium' },
      { name: 'Autronica', slug: 'autronica' },
      { name: 'Kongsberg', slug: 'kongsberg' },
      { name: 'Honeywell', slug: 'honeywell' },
    ],
    applications: [
      'Wheelhouse and ECR fire alarm control and repeater panels',
      'Machinery space addressable smoke, heat, and flame detection loops',
      'Fixed CO2 release, sprinkler supervision, and zone annunciators',
      'Replacement fire alarm PCB cards, relays, and power modules',
    ],
    inspectionNote:
      'Marine fire alarm panels and detector modules are checked for model/part markings, display clarity, terminal integrity, and ESD packaging before worldwide export.',
    matchPatterns: ['fire alarm', 'smoke detection', 'consilium', 'salwico', 'eltek', 'safetec', 'ravel', 'nittan'],
  },
  'fire-detection-spares': {
    slug: 'fire-detection-spares',
    name: 'Fire Detection & Alarm Spares',
    title: 'Marine Fire Detection & Alarm Control Panels | Corona Marine',
    metaDescription:
      'Consilium Salwico CS3000 & NSAC1, Eltek AFC04/05, Ravel RE-104, Safetec SDS48, and CO2/sprinkler release marine panels from Alang, India.',
    keywords: [
      'marine fire alarm system spares',
      'Consilium Salwico CS3000 spares',
      'Consilium NSAC1 fire alarm panel',
      'Consilium SPK2 UTK2 LPK2 modules',
      'Eltek AFC04 AFC05 fire repeater',
      'Safetec SDS48 smoke detection panel',
    ],
    h1: 'Marine Fire Detection & Alarm Spares',
    intro:
      'Keeping vessel fire detection, smoke detection, and CO2 release systems compliant requires exact replacement panels, loop cards, power supplies, and repeaters. Corona Marine Parts supplies Consilium Salwico CS3000/NSAC1 panels, UTK2/LPK2/SPK2 modules, Eltek repeaters, Safetec SDS48 panels, Ravel RE-104 panels, and Nittan addressable units inspected in Alang, India.',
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
    title: 'Marine PLC Modules & Ship Remote I/O Cards | Corona Marine',
    metaDescription:
      'Marine PLC processors, ship remote I/O modules, and termination boards (Kongsberg, Siemens, ABB) in stated condition from Alang, India.',
    keywords: [
      'marine PLC modules',
      'ship PLC I/O cards',
      'Kongsberg RIO 420 I/O modules',
      'Siemens S7 marine PLC spares',
      'ABB Advant I/O module India',
      'reconditioned marine I/O card',
    ],
    h1: 'Marine PLC & Remote I/O Modules',
    intro:
      'Corona Marine Parts supplies new, reconditioned, and used marine PLC processors, remote I/O cards, and field termination boards for engine room and cargo automation cabinets. Every listing states unit condition clearly, and our Alang team verifies exact part numbers and hardware revisions from your nameplate photo before quoting.',
    popularBrands: [
      { name: 'Kongsberg', slug: 'kongsberg' },
      { name: 'Siemens', slug: 'siemens' },
      { name: 'ABB', slug: 'abb' },
      { name: 'Mitsubishi Electric', slug: 'mitsubishi-electric' },
    ],
    applications: [
      'Engine room remote I/O racks and distributed signal cabinets',
      'Vessel alarm monitoring and machinery control PLC processors',
      'Serial communication interfaces (RS422/RS485/NMEA 0183) and RBUS hubs',
      'Analog PT100, 4-20 mA, and digital relay termination assemblies',
    ],
    inspectionNote:
      'PLC and remote I/O modules undergo nameplate verification, backplane pin checks, terminal inspection, and ESD packaging prior to worldwide export.',
    matchPatterns: ['plc', 'i/o', 'io module', 'rcu502', 'rmp420', 'rdior420', 'rtb420', 'rhub200', 'rser200', 'simatic', 's7-', 'cpu'],
  },
  'pcb-cards': {
    slug: 'pcb-cards',
    name: 'Marine PCB Cards',
    title: 'Marine PCB Cards & Ship Control Boards | Corona Marine',
    metaDescription:
      'Inspected marine PCB cards, ship control boards, amplifier cards, and tank gauging PCBs from Alang, India. Send board code for a quote.',
    keywords: [
      'marine PCB cards',
      'ship control PCB',
      'marine automation circuit board',
      'boiler and burner control PCB marine',
      'ship amplifier PCB spares Alang',
    ],
    h1: 'Marine PCB Cards & Control Boards',
    intro:
      'Marine control consoles, alarm racks, and level gauging panels rely on specialized PCB cards that are often obsolete from original makers. Corona Marine Parts sources and inspects replacement control PCBs by printed board code and revision in Alang, India, sharing close-up board and component photos with every quote.',
    popularBrands: [
      { name: 'Kongsberg', slug: 'kongsberg' },
      { name: 'Consilium', slug: 'consilium' },
      { name: 'ABB', slug: 'abb' },
      { name: 'Honeywell', slug: 'honeywell' },
    ],
    applications: [
      'Tank gauging, rudder indicator, and amplifier rack PCBs',
      'Fire detection and engine alarm loop interface boards',
      'Power supply and rectifier regulation circuit boards',
      'Obsolete marine console motherboards and I/O backplanes',
    ],
    inspectionNote:
      'Printed circuit boards are inspected for capacitor condition, solder joints, burn marks, and exact edge-connector/part-number matching before ESD shipping.',
    matchPatterns: ['pcb', 'circuit board', 'amplifier', 'mew113', 'mew-113', 'mew120', 'board', 'card'],
  },
  'marine-control-panels': {
    slug: 'marine-control-panels',
    name: 'Marine Control Panels',
    title: 'Marine Control Panel Spares | Corona Marine',
    metaDescription:
      'Marine control panels, engine room alarm displays, operator interfaces, and rotary panel spares from Alang, India. Request a quote.',
    keywords: [
      'marine control panel spares',
      'ship alarm indication control panel',
      'marine HMI display panel',
      'engine room monitoring console spares',
      'marine operator panel Alang',
    ],
    h1: 'Marine Control Panel Spares',
    intro:
      'Corona Marine Parts supplies inspected marine control panels, operator alarm indication units, and marine-grade display monitors from Alang Shipyard, India. Every unit shows its true condition grade and undergoes display, bezel, switch, and terminal inspection before dispatch.',
    popularBrands: [
      { name: 'Rolls-Royce', slug: 'rolls-royce' },
      { name: 'Kongsberg', slug: 'kongsberg' },
      { name: 'Consilium', slug: 'consilium' },
      { name: 'Siemens', slug: 'siemens' },
    ],
    applications: [
      'Main and auxiliary engine alarm indication panels',
      'Bridge steering flat and ballast pump operator panels',
      'Fire detection repeater displays and CO2 release cabinets',
      'Marine control room monitors and HMI stations',
    ],
    inspectionNote:
      'Control panels are inspected for LCD/LED visibility, membrane switch feel, enclosure seals, and terminal labelling prior to shipping.',
    matchPatterns: ['control panel', 'alarm indication', 'display monitor', 'display unit', 'operator', 'monitoring panel'],
  },
};

const ALIAS_MAP: Record<string, string> = {
  'automation': 'marine-automation',
  'marine-automation': 'marine-automation',
  'plc-and-io-modules': 'plc-and-io-modules',
  'plc-modules': 'plc-and-io-modules',
  'pcb-cards': 'pcb-cards',
  'marine-pcb-cards': 'pcb-cards',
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
  'fire-detection': 'fire-detection-spares',
  'fire-detection-spares': 'fire-detection-spares',
  'engine-spare-parts': 'engine-alarms',
  'engine-alarms': 'engine-alarms',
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
  'marine-automation',
  'industrial-electronics',
  'fire-and-safety',
  'engine-alarms',
] as const;

export const FUNCTIONAL_CATEGORY_SLUGS = [
  'plc-and-io-modules',
  'pcb-cards',
  'marine-control-panels',
  'automatic-voltage-regulators',
  'oil-purifier-controls',
  'steering-gear-panels',
  'tank-gauging',
  'odme-oil-discharge-monitoring',
  'fire-detection-spares',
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
    metaDescription: `Supply of new, reconditioned and used ${displayName.toLowerCase()} from Bhavnagar, near Alang, India. Inspected before dispatch with worldwide shipping.`,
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
