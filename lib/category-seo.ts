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
}

const PROFILES: Record<string, CategorySeoProfile> = {
  'marine-automation': {
    slug: 'marine-automation',
    name: 'Marine Automation',
    title: 'Marine Automation Spare Parts, Alang India',
    metaDescription:
      'PLC, I/O modules, control units and automation spares for ships and offshore vessels. Reconditioned and tested. Quote within 24 hours.',
    keywords: [
      'marine automation spare parts',
      'ship PLC modules',
      'marine remote I/O modules',
      'Kongsberg automation spares',
      'ABB ship automation spares',
      'reconditioned marine automation India',
      'Alang marine automation parts',
    ],
    h1: 'Marine Automation Spare Parts',
    intro:
      'Corona Marine Parts supplies reconditioned, used, and new marine automation spare parts for commercial ships, offshore vessels, and repair yards worldwide. From our Bhavnagar facility near Alang Shipyard, Gujarat, we source control modules, PLC processors, remote I/O cards, operator panels, and power supply units removed from decommissioned tonnage as well as surplus stock. Every module is checked for nameplate accuracy, PCB and connector integrity, and bench-powered where applicable before export packing. Send us your manufacturer, model, and part number for current stock and condition details.',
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
    title: 'Marine Industrial Electronics and Power Supplies',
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
    title: 'Marine Fire Detection and Safety Spares',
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
    title: 'Marine Pumps and Purifier Control Spares',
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
};

const ALIAS_MAP: Record<string, string> = {
  'automation': 'marine-automation',
  'marine-automation': 'marine-automation',
  'plc-and-io-modules': 'marine-automation',
  'electronics': 'industrial-electronics',
  'industrial-electronics': 'industrial-electronics',
  'safety': 'fire-and-safety',
  'fire-and-safety': 'fire-and-safety',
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
};

export const CORE_CATEGORY_SLUGS = [
  'marine-automation',
  'industrial-electronics',
  'fire-and-safety',
  'engine-alarms',
] as const;

export function isKnownCategorySeoSlug(slug: string): boolean {
  const key = decodeURIComponent(slug || '').toLowerCase().trim();
  const mapped = ALIAS_MAP[key];
  return Boolean(PROFILES[key] || (mapped && PROFILES[mapped]));
}

export function getCategorySeoProfile(
  slugOrName: string,
  fallbackName?: string
): CategorySeoProfile {
  const key = slugOrName.toLowerCase().trim();
  const mappedKey = ALIAS_MAP[key];
  if (mappedKey && PROFILES[mappedKey]) {
    return PROFILES[mappedKey];
  }

  for (const [alias, target] of Object.entries(ALIAS_MAP)) {
    if (key.includes(alias) && PROFILES[target]) {
      return PROFILES[target];
    }
  }

  const displayName =
    fallbackName ||
    slugOrName.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());

  return {
    slug: slugOrName,
    name: displayName,
    title: `${displayName} Spare Parts, Alang India`,
    metaDescription: `Supply of new, reconditioned and used ${displayName.toLowerCase()} from Bhavnagar, near Alang, India. Inspected before dispatch with worldwide shipping.`,
    keywords: [
      `${displayName.toLowerCase()} marine spare parts`,
      `ship ${displayName.toLowerCase()}`,
      `used ${displayName.toLowerCase()} Alang`,
      'Corona Marine Parts',
      'marine spares exporter India',
    ],
    h1: `${displayName} Spare Parts`,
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
