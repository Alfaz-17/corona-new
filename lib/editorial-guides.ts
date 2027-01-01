import { brandToSlug, getCategorySlug, getProductSlug } from '@/lib/utils';
import { PR_EDITORIAL_GUIDES, PR_GUIDE_MODELS } from './pr-editorial-guides';
import prProducts from './pr-electronics-products.json';
import { BWTS_GUIDES } from './bwts-guides';

export interface EditorialGuide {
  _id: string;
  slug: string;
  shortLabel: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  keywords: string[];
  excerpt: string;
  image: string;
  date: string;
  author: string;
  relatedCategorySlugs: string[];
  relatedBrandSlugs: string[];
  content: string;
  relatedLinks: Array<{ label: string; href: string }>;
}

export const EDITORIAL_GUIDES: EditorialGuide[] = [
  {
    _id: 'guide-engine-room-automation-system-solutions',
    slug: 'engine-room-automation-system-solutions-guide',
    shortLabel: 'Engine Room Automation Guide',
    title: 'Engine Room Automation System: Panel, I/O & Alarm Matching Guide',
    metaTitle: 'Engine Room Automation Matching Guide | Corona Marine',
    metaDescription:
      'Checklist for matching engine room automation system spares: RCU502, SAU 8810, RM401, Schaller MK5 & ECR fire loops. 24h export to Singapore, USA & ports.',
    primaryKeyword: 'engine room automation system matching guide',
    keywords: [
      'engine room automation system',
      'engine room automation solutions',
      'ship engine control room automation guide',
      'Kongsberg RCU502 RIO 420 Hyundai SAU 8810',
      'Wartsila RM401 DEM401 Schaller MK5',
      'marine fire alarm panel ECR integration',
    ],
    excerpt:
      'Technical reference on how vessel engine room automation systems link propulsion I/O, signal acquisition, generator AVRs, and fire loops—plus how to check part numbers for 24h dispatch to Singapore, USA & global ports.',
    image: '/marine-automation-new.png',
    date: '2026-12-27T10:00:00.000Z',
    author: 'Corona Marine Technical Team',
    relatedCategorySlugs: [
      'engine-room-automation-system',
      'marine-automation',
      'plc-and-io-modules',
      'marine-automation-control-modules',
      'engine-alarms',
      'marine-fire-alarm-system',
    ],
    relatedBrandSlugs: ['kongsberg', 'norcontrol', 'hyundai', 'wartsila', 'selco', 'komeco', 'stx-engine', 'schaller-automation', 'consilium'],
    relatedLinks: [
      { label: 'Engine Room Automation Solutions Hub', href: '/engine-room-automation-solutions' },
      { label: 'Engine Room Automation System Catalog', href: '/products/engine-room-automation-system' },
      { label: 'Marine Fire Alarm Panel Guide', href: '/marine-fire-alarm-panel' },
      { label: 'Marine Fire Alarm Systems', href: '/products/marine-fire-alarm-system' },
      { label: 'Kongsberg RCU Controllers', href: '/kongsberg-rcu-controllers' },
      { label: 'Kongsberg RIO 420 Modules', href: '/kongsberg-rio-420-modules' },
      { label: 'Fire Alarm Panels Compatibility Guide', href: '/blog/marine-fire-alarm-panels-smoke-detection-spares-guide' },
      { label: 'Automation in Ship Systems Guide', href: '/blog/automation-in-ship-systems-equipment-spares-guide' },
      { label: 'Nameplate Identification Checklist', href: '/blog/how-to-identify-marine-automation-part-nameplate' },
    ],
    content: `
      <p><strong>Direct Answer:</strong> A commercial vessel's <strong>engine room automation system</strong> links Engine Control Room (ECR) consoles with local machinery racks—combining distributed I/O controllers, signal acquisition boards, engine exhaust/RPM monitors, generator AVRs, and machinery-space <strong>marine fire alarm panel</strong> loops into one supervised network. Looking for stocked hardware right now? Visit our main <a href="/engine-room-automation-solutions">Engine Room Automation Solutions Stock Hub</a> or <a href="/products/engine-room-automation-system">ECR Category Catalog</a>.</p>

      <h2>Core Subsystems in Modern Engine Room Automation Solutions</h2>
      <p>Whether supporting Unattended Machinery Space (UMS) notation or maintaining legacy vessel switchboards, superintendents and ETOs typically maintain seven interconnected hardware layers inside the <a href="/engine-room-automation-solutions">engine room automation solutions</a> stack:</p>
      <table>
        <thead>
          <tr>
            <th>ECR Subsystem</th>
            <th>Role in Vessel Automation</th>
            <th>Representative Spares &amp; Links</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Distributed RCU &amp; Remote I/O Buses</strong></td>
            <td>Processes propulsion, auxiliary, and alarm telemetry over dual field buses</td>
            <td><a href="/product/kongsberg-rcu502-330924-remote-controller-unit">Kongsberg RCU502 (330924)</a>, <a href="/product/kongsberg-rmp420-306712-io-module">RMP420</a>, <a href="/product/kongsberg-rdior420-306713-digital-io-relay-module">RDIOR420</a>, <a href="/product/kongsberg-rhub200-5-603442-rbus-hub-module">RHUB200-5</a></td>
          </tr>
          <tr>
            <td><strong>Signal Acquisition &amp; Process Controllers</strong></td>
            <td>Digitizes machinery pressure, level, and valve status signals for ECR consoles</td>
            <td><a href="/product/hyundai-nor-control-sau-8810-signal-acquisition-unit">Hyundai Nor Control SAU 8810</a>, <a href="/product/pru4-pnu-marine-automation-control-module-hyundai-cosmopia">PRU-4 PNU</a>, <a href="/product/wartsila-rm401-control-module-marine-automation-marine-spare-parts">Wartsila RM401</a>, <a href="/product/wartsila-dem401-pcb-module-2711304320-pcb-cards-marine-spare-parts">DEM401 2711304320</a></td>
          </tr>
          <tr>
            <td><strong>RPM, Exhaust &amp; Crankcase Safety</strong></td>
            <td>Monitors shaft overspeed, cylinder exhaust temps &amp; oil mist levels</td>
            <td><a href="/product/komeco-esp2000a-marine-engine-speed-measuring-unit-rpm-monitor">Komeco ESP-2000-A</a>, <a href="/product/stx-engine-tm01-12channel-exhaust-gas-temperature-monitor-panel">STX Engine TM-01</a>, <a href="/product/sybille-schaller-dr-kuhn-gmbh-safety-and-monitoring-evaluator-mk5">Schaller MK5 Evaluator</a></td>
          </tr>
          <tr>
            <td><strong>Power Management, AVR &amp; 24V Supply</strong></td>
            <td>Regulates diesel generator voltage, load sharing &amp; switchboard DC rails</td>
            <td><a href="/product/selco-flexgen-advanced-c6200-generator-control-unit">SELCO C6200</a>, <a href="/product/avk-cosimatn-generator-voltage-regulator-module">AVK Cosimat N</a>, <a href="/product/leroysomer-r448lsb-automatic-voltage-regulator-avr">Leroy-Somer R448 LSB</a>, <a href="/product/phoenix-contact-quint-power-dc-24v-10a-power-supply-unit">Phoenix Contact QUINT 24V 10A</a></td>
          </tr>
          <tr>
            <td><strong>Engine Instrumentation &amp; Separators</strong></td>
            <td>Transmits differential pressure, lube switches, steam temp &amp; 15ppm bilge limits</td>
            <td><a href="/product/rosemount-3051cd2a-differential-pressure-transmitter-marine-automation-marine-spare-parts">Rosemount 3051CD2A</a>, <a href="/product/nagano-keiki-c430288-pressure-switch-1-mpa-range">Nagano Keiki C430-288</a>, <a href="/product/nakakita-te236-marine-temperature-controller-for-tank-cleaning-sw-heater">Nakakita TE2-36</a>, <a href="/product/fellow-kogyo-focas1800-15ppm-bilge-alarm">Fellow Kogyo FOCAS-1800</a></td>
          </tr>
          <tr>
            <td><strong>Machinery Space Fire Detection</strong></td>
            <td>Integrates addressable smoke/heat loops &amp; CO2 release alarms with ECR consoles</td>
            <td><a href="/product/consilium-cs3000-marine-fire-alarm-control-panel">Consilium CS3000</a>, <a href="/product/consilium-nsac1-marine-fire-alarm-system-control-panel">NSAC-1</a>, <a href="/product/safetec-sds48-marine-smoke-detection-system-control-panel">Safetec SDS-48</a>, <a href="/marine-fire-alarm-panel">All Marine Fire Alarm Panels →</a></td>
          </tr>
        </tbody>
      </table>

      <h2>How to Specify Replacement Parts Without Rack Compatibility Errors</h2>
      <ol>
        <li><strong>Confirm hardware part number and revision code:</strong> Match complete 6-digit OEM numbers (for example, Kongsberg <code>330924</code> vs <code>421768</code>) and board suffixes shown in our <a href="/blog/how-to-identify-marine-automation-part-nameplate">nameplate identification guide</a>.</li>
        <li><strong>Check ECR fire and safety loop interfaces:</strong> Ensure relay contacts or serial repeaters connecting a <a href="/marine-fire-alarm-panel">marine fire alarm panel</a> to the machinery alarm system share identical loop voltage and protocol rules (see our <a href="/blog/marine-fire-alarm-panels-smoke-detection-spares-guide">fire panel compatibility guide</a>).</li>
        <li><strong>Browse by subsystem hub or send photos:</strong> Compare active stock inside our <a href="/products/engine-room-automation-system">Engine Room Automation System</a> category, <a href="/engine-room-automation-solutions">Engine Room Automation Solutions</a> overview, or <a href="/obsolete-marine-automation-parts">Obsolete Spares Sourcing</a> desk.</li>
      </ol>

      <h2>24-Hour Air Dispatch to Singapore, United States &amp; Global Ports</h2>
      <p>Corona Marine Parts ships verified new, unused surplus, and used engine room automation modules within 24 hours from Bhavnagar/Alang, Gujarat in ESD anti-static export packaging via express DHL, FedEx, or air freight to <strong>Singapore (PSA Tuas, Jurong &amp; ship agents)</strong>, <strong>United States ports (Houston, New Orleans, Savannah, Miami &amp; Seattle)</strong>, Dubai, Rotterdam, and Piraeus under a written 30-day return policy.</p>
    `,
  },
  {
    _id: 'guide-automation-in-ship-systems',
    slug: 'automation-in-ship-systems-equipment-spares-guide',
    shortLabel: 'Automation in Ship Guide',
    title: 'Automation in Ship: Core Shipboard Systems, Panels & Spare Parts',
    metaTitle: 'Automation in Ship: Systems & Spares Guide | Corona Marine',
    metaDescription:
      'Learn how automation in ship works across UMS engine rooms, PLC/I/O racks, power AVRs, tank gauging & fire detection—plus verified marine spare parts worldwide.',
    primaryKeyword: 'automation in ship',
    keywords: [
      'automation in ship',
      'automation in ships',
      'ship automation system',
      'types of automation in ship',
      'UMS automation in marine engineering',
      'marine automation spare parts',
    ],
    excerpt:
      'Complete breakdown of automation in ships: Unattended Machinery Space (UMS), Engine Control Room (ECR) monitoring, Power Management, Cargo/Ballast gauging, Bridge controls & SOLAS fire panels—plus replacement hardware.',
    image: '/marine-automation-new.png',
    date: '2026-12-30T10:00:00.000Z',
    author: 'Corona Marine Technical Team',
    relatedCategorySlugs: [
      'marine-automation',
      'engine-room-automation-system',
      'plc-and-io-modules',
      'marine-automation-control-modules',
      'marine-control-panels',
    ],
    relatedBrandSlugs: ['kongsberg', 'norcontrol', 'hyundai', 'wartsila', 'selco', 'panasia', 'consilium', 'rolls-royce'],
    relatedLinks: [
      { label: 'Marine Automation Spare Parts', href: '/products/marine-automation' },
      { label: 'Engine Room Automation Solutions', href: '/engine-room-automation-solutions' },
      { label: 'Engine Room Automation System', href: '/products/engine-room-automation-system' },
      { label: 'PLC & I/O Modules', href: '/products/plc-and-io-modules' },
      { label: 'Marine Control Panels', href: '/products/marine-control-panels' },
      { label: 'Marine Fire Alarm Panel Hub', href: '/marine-fire-alarm-panel' },
      { label: 'Kongsberg RCU Controllers', href: '/kongsberg-rcu-controllers' },
      { label: 'Request Urgent Spare Quote', href: '/contact?part=Ship+Automation+Module' },
    ],
    content: `
      <p><strong>Direct Answer:</strong> <strong>Automation in ship</strong> operations uses integrated PLC/I/O networks, sensors, safety relays, and bridge/ECR operator consoles to monitor and control propulsion, electrical power, cargo tanks, ballast, and fire alarms—enabling safe <strong>Unattended Machinery Space (UMS)</strong> sailing while reducing crew workload and fuel waste. Need replacement spares? Browse our live <a href="/products/marine-automation">Marine Automation Spare Parts</a> catalog or <a href="/engine-room-automation-solutions">Engine Room Automation Solutions</a> hub.</p>

      <h2>6 Core Areas of Automation in Modern Ships</h2>
      <table>
        <thead>
          <tr>
            <th>Shipboard Automation Area</th>
            <th>What It Controls &amp; Monitors</th>
            <th>Key Spare Parts &amp; Category Links</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>1. Engine Room &amp; UMS Monitoring</strong></td>
            <td>Main/auxiliary engine RPM, exhaust temperatures, lube oil pressure &amp; alarm logging</td>
            <td><a href="/product/kongsberg-rcu502-330924-remote-controller-unit">Kongsberg RCU502</a>, <a href="/product/hyundai-nor-control-sau-8810-signal-acquisition-unit">Hyundai SAU 8810</a>, <a href="/products/engine-room-automation-system">Engine Room Automation System →</a></td>
          </tr>
          <tr>
            <td><strong>2. Power Management &amp; Generator AVRs</strong></td>
            <td>Auto-synchronizing, load sharing, busbar voltage &amp; 24V DC control supplies</td>
            <td><a href="/product/selco-flexgen-advanced-c6200-generator-control-unit">SELCO C6200</a>, <a href="/products/automatic-voltage-regulators">AVRs &amp; Switchboard Spares →</a></td>
          </tr>
          <tr>
            <td><strong>3. Distributed PLC &amp; Remote I/O Buses</strong></td>
            <td>Reads field transmitters (4–20 mA, RTD, digital switches) &amp; drives solenoid valves</td>
            <td><a href="/product/kongsberg-rmp420-306712-io-module">Kongsberg RMP420</a>, <a href="/product/wartsila-rm401-control-module-marine-automation-marine-spare-parts">Wartsila RM401</a>, <a href="/products/plc-and-io-modules">PLC &amp; I/O Modules →</a></td>
          </tr>
          <tr>
            <td><strong>4. Process Sensors &amp; Transmitters</strong></td>
            <td>Differential pressure, steam/heater temp, shaft speed &amp; 15ppm bilge limits</td>
            <td><a href="/product/rosemount-3051cd2a-differential-pressure-transmitter-marine-automation-marine-spare-parts">Rosemount 3051CD2A</a>, <a href="/products/marine-automation-sensors">Marine Sensors &amp; Transmitters →</a></td>
          </tr>
          <tr>
            <td><strong>5. Cargo, Ballast &amp; Water Ingress</strong></td>
            <td>Tank level gauging, heel/trim readouts &amp; bulk-carrier water ingress alarms</td>
            <td><a href="/product/panasia-pa1300-marine-tank-level-monitoring-system">Panasia PA-1300</a>, <a href="/products/tank-gauging">Tank Gauging Systems →</a></td>
          </tr>
          <tr>
            <td><strong>6. Fire Detection &amp; Bridge Control</strong></td>
            <td>Wheelhouse steering/pump control &amp; addressable machinery-space fire panels</td>
            <td><a href="/product/consilium-cs3000-marine-fire-alarm-control-panel">Consilium CS3000</a>, <a href="/product/rollsroyce-marine-display-unit-un-912">Rolls-Royce UN 912</a>, <a href="/marine-fire-alarm-panel">Fire Alarm Panels →</a></td>
          </tr>
        </tbody>
      </table>

      <h2>Advantages of Automation in Ships (and Why Maintenance Spares Matter)</h2>
      <ul>
        <li><strong>Continuous Alarm &amp; UMS Compliance:</strong> Enables engineers to sleep during night hours under class UMS notation because fault alarms route to cabins and bridge repeaters automatically.</li>
        <li><strong>Faster Fault Isolation:</strong> Distributed I/O nodes pinpoint failing channels down to a single sensor loop or I/O card instead of tracing long multicore cables.</li>
        <li><strong>Long-Term Legacy Support Challenge:</strong> Many vessels still sail with reliable 1990s–2010s automation racks whose OEMs discontinued board production—making inspected used and unused-surplus spares essential.</li>
      </ul>

      <h2>Replacing Obsolete Ship Automation Hardware Safely</h2>
      <p>Before sourcing any replacement board, sensor, or operator panel, record the OEM maker, exact 6-to-10-digit part code, and hardware/firmware revision (follow our <a href="/blog/how-to-identify-marine-automation-part-nameplate">nameplate identification checklist</a>). You can also compare ECR subsystems inside our <a href="/blog/engine-room-automation-system-solutions-guide">Engine Room Automation Matching Guide</a>.</p>

      <h2>24-Hour Global Dispatch to Singapore, USA &amp; Major Ports</h2>
      <p>Corona Marine Parts ships verified new, unused surplus, and used ship automation modules within 24 hours from Bhavnagar/Alang, India in ESD anti-static export packing via express DHL, FedEx, or air freight to Singapore, United States ports (Houston, New Orleans, Savannah, Seattle), Dubai, Rotterdam, and Piraeus under a written 30-day return policy.</p>
    `,
  },
  {
    _id: 'guide-identify-marine-automation-nameplate',
    slug: 'how-to-identify-marine-automation-part-nameplate',
    shortLabel: 'Automation Nameplate Guide',
    title: 'How to Identify a Marine Automation Part from Its Nameplate',
    metaTitle: 'Identify Marine Automation Part by Nameplate | Corona Marine',
    metaDescription:
      'Record the maker, model, part number, revision and serial number, then photograph the nameplate and connectors for fast ship automation, PLC and PCB quotes.',
    primaryKeyword: 'identify marine automation part nameplate',
    keywords: [
      'marine automation nameplate guide',
      'how to read marine part number',
      'marine spare part revision check',
      'Kongsberg part number identification',
      'marine PCB and control console matching',
    ],
    excerpt:
      'Record the maker, model, part number, revision and serial number, then photograph the nameplate and connector sides of PLC, PCB and control units before quoting.',
    image: '/products-hero.png',
    date: '2026-12-25T09:00:00.000Z',
    author: 'Corona Marine Technical Team',
    relatedCategorySlugs: ['marine-automation', 'pcb-cards', 'marine-control-panels', 'plc-and-io-modules'],
    relatedBrandSlugs: ['kongsberg', 'hyundai', 'norcontrol', 'wartsila', 'musasino', 'omron', 'panasia', 'sfcontrol', 'honeywell', 'rolls-royce'],
    relatedLinks: [
      { label: 'Marine Automation Spare Parts', href: '/products/marine-automation' },
      { label: 'Marine PLC & I/O Modules', href: '/products/plc-and-io-modules' },
      { label: 'Marine Automation Control Modules', href: '/products/marine-automation-control-modules' },
      { label: 'Marine PCB Cards', href: '/products/pcb-cards' },
      { label: 'Marine Control Panels', href: '/products/marine-control-panels' },
      { label: 'Obsolete Spares Sourcing', href: '/obsolete-marine-automation-parts' },
      { label: 'Request a Quote (Attach Photo)', href: '/contact' },
    ],
    content: `
      <p><strong>Direct Answer:</strong> Record the maker, model, exact part number, hardware revision, and serial number, then photograph the nameplate and both connector sides of the unit. Sharing those details lets suppliers confirm physical, pinout, and firmware compatibility before dispatch.</p>

      <h2>Six Steps Before Ordering Any Automation Module or PCB Card</h2>
      <ol>
        <li><strong>Switch off and isolate power</strong> before a qualified technician removes or opens any unit.</li>
        <li><strong>Photograph the nameplate in clear light</strong> so small digits, dashes, and revision letters remain legible — whether matching a <a href="/product/hyundai-nor-control-sau-8810-signal-acquisition-unit">Hyundai Nor Control SAU 8810</a>, <a href="/product/pru4-pnu-marine-automation-control-module-hyundai-cosmopia">Hyundai PRU-4 PNU</a>, or <a href="/product/wartsila-dem401-pcb-module-2711304320-pcb-cards-marine-spare-parts">Wartsila DEM401 2711304320 PCB Module</a>.</li>
        <li><strong>Copy the part number exactly</strong>, including all prefixes, dashes, and suffix letters (for example, Kongsberg RCU502 <code>330924</code> vs RCU502i <code>421768</code>, or <a href="/product/omron-xcsa6422-mew120-electronic-control-pcb-board">Omron XCSA-6422 MEW-120</a> vs <a href="/product/mew113-marine-automation-system-control-pcb">Musasino MEW-113</a>).</li>
        <li><strong>Note the hardware and firmware revision</strong>, because two boards with the same model name (such as <a href="/product/wartsila-rm401-control-module-marine-automation-marine-spare-parts">Wartsila RM401</a>, <a href="/product/honeywell-ta3840c-marine-communication-and-control-unit">Honeywell TA3840C</a>, or <a href="/product/rollsroyce-marine-display-unit-un-912">Rolls-Royce UN 912</a>) can differ by revision in older ship racks.</li>
        <li><strong>Photograph rear connectors and tank/bridge bus labels</strong> on units like <a href="/product/panasia-au2032-marine-water-ingress-alarm-monitor-control-panel">Panasia AU-2032</a>, <a href="/product/panasia-pa1300-marine-tank-level-monitoring-system">Panasia PA-1300</a>, <a href="/product/sfcontrol-leveldatic-100s-multipoint-display-unit-mdu-100s">SF-Control MDU 100S</a>, and <a href="/product/rolls-marine-autopilot-pump-control-panel-system-with-pcb-l00121549">Rolls-Royce L00121549</a> to confirm terminal layout before shipping.</li>
        <li><strong>Include the vessel system name and observed fault</strong> so our Alang technical desk can double-check alternate or superseded references within 24 hours.</li>
      </ol>

      <h2>Quick Nameplate Checklist</h2>
      <table>
        <thead>
          <tr>
            <th>Field on Label</th>
            <th>Why It Matters</th>
            <th>Example</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Maker / OEM</td>
            <td>Identifies the automation platform and bus protocol</td>
            <td>Kongsberg, Wartsila, Hyundai, Honeywell, Rolls-Royce</td>
          </tr>
          <tr>
            <td>Model Name</td>
            <td>Shows the module family</td>
            <td>RMP420, RCU502, SAU 8810, DEM401, MDU 100S</td>
          </tr>
          <tr>
            <td>Exact Part Number</td>
            <td>Primary hardware identifier used to match stock</td>
            <td>306712, 330924, 2711304320, L00121549</td>
          </tr>
          <tr>
            <td>Revision / Suffix</td>
            <td>Prevents hardware/firmware mismatch in ship racks</td>
            <td>Rev D, A2, /02 suffix</td>
          </tr>
        </tbody>
      </table>

      <h2>Frequently Asked Questions</h2>
      <h3>What do you need to quote a marine automation spare?</h3>
      <p>Send the maker name, model, exact part number, destination port, and a clear nameplate photograph via our <a href="/contact">quote form</a> or email <code>sales@coronamarineparts.com</code>.</p>

      <h3>What return policy and dispatch time apply?</h3>
      <p>In-stock units dispatch within 24 hours from Bhavnagar/Alang, India to every major port worldwide and include a 30-day return policy (terms confirmed on your written quotation).</p>
    `,
  },
  {
    _id: 'guide-marine-fire-alarm-panels-smoke-detection',
    slug: 'marine-fire-alarm-panels-smoke-detection-spares-guide',
    shortLabel: 'Marine Fire Detection Guide',
    title: 'Marine Fire Detection System: Types, Working Principles & Spares Guide',
    metaTitle: 'Marine Fire Detection System: Types & Guide | Corona Marine',
    metaDescription:
      'How a marine fire detection system works: smoke, heat & flame detector types, SOLAS panels (CS3000, NSAC-1, SDS-48) & 24h spares courier to USA & Singapore.',
    primaryKeyword: 'marine fire detection system',
    keywords: [
      'marine fire detection system',
      'marine fire detection systems types and working principles',
      'marine fire detection system spares',
      'marine fire alarm panel',
      'ship smoke heat flame detector',
      'SOLAS marine fire detection system',
      'Consilium CS3000 SPK-2 matching',
      'Nittan NSAC-1 marine fire panel guide',
      'Safetec SDS-48 BG02.600 smoke detection',
      'Eltek AFC.04 AFC.05 repeater panel',
    ],
    excerpt:
      'Complete engineering guide to a shipboard marine fire detection system: optical smoke, fixed/rate-of-rise heat, IR/UV flame & sample-extraction working principles, SOLAS ECR interlocks, plus how to match replacement panels across Consilium, Eltek, Nittan, Ravel, and Safetec.',
    image: '/products-hero.png',
    date: '2026-12-31T09:00:00.000Z',
    author: 'Corona Marine Technical Team',
    relatedCategorySlugs: ['marine-fire-alarm-system', 'fire-detection-spares', 'fire-and-safety', 'engine-room-automation-system'],
    relatedBrandSlugs: ['consilium', 'eltek', 'nittan', 'ravel', 'safetec'],
    relatedLinks: [
      { label: 'Marine Fire Alarm Panel Comparison Hub', href: '/marine-fire-alarm-panel' },
      { label: 'Marine Fire Alarm Systems', href: '/products/marine-fire-alarm-system' },
      { label: 'Fire Detection & Alarm Spares', href: '/products/fire-detection-spares' },
      { label: 'Engine Room Automation Solutions', href: '/engine-room-automation-solutions' },
      { label: 'Engine Room Automation System Catalog', href: '/products/engine-room-automation-system' },
      { label: 'Engine Room Automation Guide', href: '/blog/engine-room-automation-system-solutions-guide' },
      { label: 'Consilium Salwico Spares', href: '/brand/consilium' },
      { label: 'Safetec Smoke Detection', href: '/brand/safetec' },
      { label: 'Nittan Fire Panels', href: '/brand/nittan' },
      { label: 'Request Urgent Fire Spare Quote', href: '/contact?part=Marine+Fire+Detection+System' },
    ],
    content: `
      <p><strong>Direct Answer:</strong> A vessel <strong>marine fire detection system</strong> protects crew, cargo, and machinery spaces by continuously monitoring protected zones with <strong>smoke, heat, flame, and sample-extraction sensors</strong> wired back to a central bridge or Engine Control Room (ECR) <a href="/marine-fire-alarm-panel">marine fire alarm panel</a>. When a threshold is crossed, the panel pinpoints the active loop and triggers audible/visual alarms plus automatic ventilation, damper, and fuel-pump shutdown interlocks under IMO SOLAS Chapter II-2 rules.</p>

      <h2>Working Principles of a Marine Fire Detection System</h2>
      <p>Commercial shipboard fire networks track three distinct physical combustion signatures simultaneously because a machinery-room fuel flare-up behaves very differently from a smoldering accommodation cable fire:</p>
      <ol>
        <li><strong>Smoke Particle Sensing (Light Scattering / Obscuration):</strong> Optical chambers inside corridor and cabin detectors measure airborne combustion aerosols before open flame develops, alerting watchkeepers early.</li>
        <li><strong>Thermal Gradient Monitoring (Fixed &amp; Rate-of-Rise Heat):</strong> Bimetal or thermistor elements track either an absolute ceiling temperature or an abnormally rapid temperature climb inside dusty, steamy, or oil-mist environments where optical smoke heads would false-alarm.</li>
        <li><strong>Optical Flame Radiation Sensing (IR / UV):</strong> Infrared and ultraviolet sensors detect flickering flame wavelengths instantaneously across high-ceiling engine rooms, purifier rooms, and boiler fronts.</li>
      </ol>

      <h2>Main Types of Marine Fire Detectors &amp; Vessel Applications</h2>
      <table>
        <thead>
          <tr>
            <th>Detector / System Type</th>
            <th>Working Principle</th>
            <th>Best Shipboard Zones</th>
            <th>Key False-Alarm Advantage</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Optical / Photoelectric Smoke Detector</strong></td>
            <td>LED + photodiode chamber; entering smoke scatters light onto receiver</td>
            <td>Accommodation cabins, corridors, ECR, wheelhouse, switchboard rooms</td>
            <td>Fastest early response to slow smoldering electrical/linen fires</td>
          </tr>
          <tr>
            <td><strong>Fixed-Temperature Heat Detector</strong></td>
            <td>Triggers once ambient air crosses a calibrated limit (typically ~57–75 °C)</td>
            <td>Galleys, laundry rooms, engine casing ceilings</td>
            <td>Immune to steam, welding dust, and diesel exhaust haze</td>
          </tr>
          <tr>
            <td><strong>Rate-of-Rise (RoR) Heat Detector</strong></td>
            <td>Alarms when temperature jumps rapidly (e.g., &gt;8–10 °C/min)</td>
            <td>Auxiliary generator spaces, purifier &amp; boiler flats</td>
            <td>Reacts quickly to sudden fire while tolerating gradual warm-up</td>
          </tr>
          <tr>
            <td><strong>IR / UV Flame Detector</strong></td>
            <td>Reads infrared (CO2 emission band) or ultraviolet arc/flame radiation</td>
            <td>Main engine top, purifier rooms, cargo pump rooms, helidecks</td>
            <td>Instant detection where high airflow blows smoke away</td>
          </tr>
          <tr>
            <td><strong>Sample-Extraction Smoke System</strong></td>
            <td>Blower draws air through cargo hold pipes into central optical cabinet (e.g., <a href="/product/safetec-sds48-marine-smoke-detection-system-control-panel">Safetec SDS-48</a>)</td>
            <td>Dry cargo holds, Ro-Ro decks &amp; CO2-protected compartments</td>
            <td>Centralized cabinet servicing outside hazardous cargo holds</td>
          </tr>
          <tr>
            <td><strong>Manual Call Points (MCP)</strong></td>
            <td>Break-glass / push-button switch sends immediate loop alarm signal</td>
            <td>Escape routes, muster stairs, bridge wings, ECR exits</td>
            <td>Manual crew override for instant emergency escalation</td>
          </tr>
        </tbody>
      </table>

      <h2>Conventional vs. Addressable Marine Fire Alarm Panels &amp; SOLAS Interlocks</h2>
      <p>Every detector loop terminates at a central control cabinet (mounted on the navigation bridge with repeaters in the ECR and fire control station):</p>
      <ul>
        <li><strong>Conventional Zone Panels:</strong> Group multiple detectors onto one zone circuit; an alarm identifies the zone number (for example on zone panels like the <a href="/product/ravel-re-104-marine-fire-alarm-control-panel">Ravel RE-104</a>).</li>
        <li><strong>Addressable Loop Panels:</strong> Assign a unique digital address to each detector and I/O module so watchkeepers see the exact deck, compartment, and sensor fault state (used in systems such as <a href="/product/consilium-cs3000-marine-fire-alarm-control-panel">Consilium CS3000</a>, <a href="/product/consilium-nsac1-marine-fire-alarm-system-control-panel">Consilium NSAC-1</a>, and <a href="/product/nittan-nsac1-addressable-fire-alarm-control-panel">Nittan NSAC-1</a>).</li>
        <li><strong>Automation &amp; Engine Room Integration:</strong> Modern panels link to the vessel <a href="/products/engine-room-automation-system">engine room automation system</a> via potential-free contacts or serial bus to stop engine-room supply/exhaust fans, close fire dampers, trip fuel-oil transfer pumps, and warn before fixed CO2 flooding.</li>
      </ul>

      <h2>How to Match Replacement Marine Fire Detection System Spares</h2>
      <p>Because SOLAS safety gear must remain class-compliant without rewiring loop cabinets, match every detail on your existing nameplate before ordering replacement hardware:</p>
      <ul>
        <li><strong>Consilium / Salwico Systems:</strong> Confirm whether you need a complete controller like the <a href="/product/consilium-cs3000-marine-fire-alarm-control-panel">Consilium CS3000</a> or <a href="/product/consilium-nsac1-marine-fire-alarm-system-control-panel">Consilium NSAC-1</a>, an individual plug-in card like <a href="/product/consilium-salwico-spk2-marine-fire-alarm-indicator-module">Consilium Salwico SPK-2</a>, or an integrated rack assembly like the <a href="/product/consilium-salwico-marine-fire-alarm-system-rack-unit-with-utk2-lpk2-spk2-modules">UTK-2 LPK-2 SPK-2 Fire Alarm Rack Unit</a>.</li>
        <li><strong>Bridge &amp; ECR Repeaters:</strong> On remote repeaters such as the <a href="/product/eltek-afc04-afc05-fire-and-smoke-detection-unit-repeater">Eltek AFC.04 AFC.05 Fire Detection Repeater</a>, check both the internal PCB label and bezel mounting cutout.</li>
        <li><strong>Addressable &amp; Conventional Zone Panels:</strong> Match loop count, detector protocol, and end-of-line resistor ratings on panels including <a href="/product/nittan-nsac1-addressable-fire-alarm-control-panel">Nittan NSAC-1</a> and <a href="/product/ravel-re-104-marine-fire-alarm-control-panel">Ravel RE-104</a>.</li>
        <li><strong>Cargo-Hold Smoke Extraction Cabinets:</strong> Verify fan-sampling voltage and power supply revision on <a href="/product/safetec-sds48-marine-smoke-detection-system-control-panel">Safetec SDS-48</a> panels and <a href="/product/safetec-marine-power-supply-control-module-bg02600">Safetec BG02.600</a> control modules.</li>
      </ul>

      <h2>Frequently Asked Questions</h2>
      <h3>Which fire detector is used in a ship engine room?</h3>
      <p>Engine rooms typically combine <strong>flame detectors (IR/UV)</strong> near fuel purifiers and cylinder tops with <strong>heat detectors</strong> (fixed or rate-of-rise) near hot machinery where normal diesel mist would trigger nuisance alarms on optical smoke sensors.</p>

      <h3>What is the difference between conventional and addressable marine fire detection systems?</h3>
      <p>Conventional systems show only which zone circuit triggered, whereas addressable systems pinpoint the individual sensor ID, monitor loop wiring faults continuously, and support programmable damper/fan shutdown logic.</p>

      <h3>Can I replace a discontinued fire alarm panel or loop card without changing all detectors?</h3>
      <p>Usually yes—provided you source the exact OEM panel model, loop protocol, and hardware revision. Send a clear nameplate photo through our <a href="/contact?part=Marine+Fire+Detection+System">quote form</a> to confirm match and availability.</p>

      <h2>Inspect Live Panel Hubs &amp; Integrated Engine Room Spares</h2>
      <p>Compare model-by-model availability on our <a href="/marine-fire-alarm-panel">Marine Fire Alarm Panel hub</a>, <a href="/products/fire-detection-spares">Fire Detection &amp; Alarm Spares</a> catalog, and <a href="/products/marine-fire-alarm-system">Marine Fire Alarm Systems</a> category, or explore connected machinery monitoring hardware inside our <a href="/engine-room-automation-solutions">Engine Room Automation Solutions</a> overview.</p>

      <h2>24-Hour Air Dispatch to United States, Singapore &amp; Global Ports</h2>
      <p>Urgent SOLAS fire-safety spares undergo pre-dispatch visual, terminal, and nameplate photography checks in Bhavnagar/Alang, India. In-stock units dispatch within 24 hours via express DHL/FedEx air courier to <strong>United States ports (Houston, New Orleans, Miami, Savannah &amp; Seattle)</strong>, <strong>Singapore (PSA/Tuas)</strong>, Dubai, Rotterdam, and Piraeus under our 30-day return policy.</p>
    `,
  },
  {
    _id: 'guide-odme-15ppm-bilge-water-monitors',
    slug: 'marine-odme-15ppm-bilge-alarm-chlorine-monitor-guide',
    shortLabel: 'ODME & Bilge Alarm Guide',
    title: 'Marine ODME, 15ppm Bilge Alarms & Tanker Water Monitors: Buyer Guide',
    metaTitle: 'Marine ODME, 15ppm Bilge & Salinity Guide | Corona Marine',
    metaDescription:
      'Checklist for quoting Brannstrom CleanTrack 1000 ODME, VAF OILCON, Fellow Kogyo FOCAS-1800 15ppm bilge alarms, Alfa Laval DS21 salinometers & BWMS units.',
    primaryKeyword: 'marine ODME and 15ppm bilge alarm spares guide',
    keywords: [
      'Brannstrom CleanTrack 1000 ODM',
      'VAF Instruments OILCON spares',
      'Fellow Kogyo FOCAS-1800 bilge alarm',
      'Alfa Laval DS21 salinometer control panel',
      'Techcross TCL-4 ECS-Ex2 H Scientific CDX',
    ],
    excerpt:
      'Key label, software version, and sensor-loop details required before quoting MARPOL ODME computers, 15ppm bilge oil monitors, salinometers, and ballast treatment enclosures.',
    image: '/products-hero.png',
    date: '2026-12-23T10:00:00.000Z',
    author: 'Corona Marine Technical Team',
    relatedCategorySlugs: ['marine-automation', 'marine-control-panels', 'tank-gauging', 'oil-purifier-controls'],
    relatedBrandSlugs: ['brannstrom', 'vaf-instruments', 'fellow-kogyo', 'alfa-laval', 'h-scientific', 'techcross', 'selco'],
    relatedLinks: [
      { label: 'Marine Automation Spares', href: '/products/marine-automation' },
      { label: 'Brannstrom CleanTrack Stock', href: '/brand/brannstrom' },
      { label: 'VAF Instruments OILCON', href: '/brand/vaf-instruments' },
      { label: 'Fellow Kogyo Spares', href: '/brand/fellow-kogyo' },
      { label: 'Request Environmental Monitor Quote', href: '/contact?part=ODME+Bilge+Alarm' },
    ],
    content: `
      <p><strong>Direct Answer:</strong> When replacing MARPOL discharge monitors, 15ppm bilge alarms, freshwater salinometers, or ballast chlorine controllers, share the front-panel type plate, EPROM/firmware version, and power/sensor terminal ratings so the replacement integrates without recalibration delays.</p>

      <h2>Critical Verification Points by Equipment Type</h2>
      <ul>
        <li><strong>Oil Discharge Monitoring Equipment (ODME):</strong> Confirm Mk generation and board revision on computer units like the <a href="/product/brannstrom-cleantrack-1000-oil-discharge-monitor-odm-computer-unit">Brannstrom CleanTrack 1000 ODM Computer Unit</a> and <a href="/product/vaf-instruments-oilcon-oil-discharge-monitor-unit">VAF Instruments OILCON Oil Discharge Monitor</a>.</li>
        <li><strong>15ppm Oily Water Separator Alarms:</strong> Verify measuring cell pairing and relay outputs for <a href="/product/fellow-kogyo-focas1800-15ppm-bilge-alarm">Fellow Kogyo FOCAS-1800</a> 15ppm bilge alarm units.</li>
        <li><strong>Freshwater Salinity &amp; Vapour Pressure Panels:</strong> Check supply voltage and electrode/sensor probe compatibility for <a href="/product/alfa-laval-salinometer-ds21-control-panel">Alfa Laval DS21</a> and tanker vapour pressure units like <a href="/product/selco-m3000-marine-tank-vapour-pressure-monitoring-panel">SELCO M3000</a>.</li>
        <li><strong>Hazardous-Zone Ballast &amp; Chlorine Monitors:</strong> Confirm Ex classification and sample-cell type for the <a href="/product/techcross-tcl-4-ecsex2-marine-pressurized-control-enclosure">Techcross TCL-4 ECS-Ex2</a> and <a href="/product/h-scientific-cdx-hazardous-environment-online-chlorine-monitor">H Scientific CDX Chlorine Monitor</a>.</li>
      </ul>

      <h2>Worldwide Dispatch from Alang, India</h2>
      <p>All ODME, bilge, and water-monitoring electronics ship in anti-static export packaging within 24 hours of confirmation to Singapore, Dubai, Rotterdam, Piraeus, Houston, and Indian ports, backed by our 30-day return policy.</p>
    `,
  },
  {
    _id: 'guide-avr-generator-protection-power-supplies',
    slug: 'marine-avr-generator-protection-power-supply-guide',
    shortLabel: 'AVR, Power & Bridge Controls Guide',
    title: 'Marine AVRs, Generator Protection & 24V Switchboard Modules Guide',
    metaTitle: 'Marine AVR & Generator Protection Guide | Corona Marine',
    metaDescription:
      'Match AVK Cosimat N, Leroy-Somer R448 LSB AVRs, SELCO C6200 & T2900 relays, Phoenix Contact QUINT 24V power supplies & bridge controls cleanly.',
    primaryKeyword: 'marine AVR and generator control spares guide',
    keywords: [
      'AVK Cosimat N Leroy-Somer R448 LSB AVR',
      'SELCO C6200 FlexGen UI T2900',
      'Phoenix Contact QUINT POWER 24V 10A',
      'SE-CORP wiper controller Kahlenberg M-611',
      'marine switchboard protection spares',
    ],
    excerpt:
      'How to match alternator automatic voltage regulators, generator load-sharing relays, 24V DC power supplies, and wheelhouse signal controls before vessel arrival.',
    image: '/products-hero.png',
    date: '2026-12-22T10:00:00.000Z',
    author: 'Corona Marine Technical Team',
    relatedCategorySlugs: ['ship-electrical-components', 'marine-control-panels', 'automatic-voltage-regulators', 'industrial-electronics'],
    relatedBrandSlugs: ['avk', 'leroy-somer', 'selco', 'phoenix-contact', 'secorp', 'kahlenberg', 'takuyo-riken'],
    relatedLinks: [
      { label: 'Ship Electrical Components', href: '/products/ship-electrical-components' },
      { label: 'Marine Control Panels', href: '/products/marine-control-panels' },
      { label: 'SELCO Generator Spares', href: '/brand/selco' },
      { label: 'Leroy-Somer & AVK Spares', href: '/brand/leroy-somer' },
      { label: 'Request Switchboard Quote', href: '/contact?part=Marine+AVR+Generator' },
    ],
    content: `
      <p><strong>Direct Answer:</strong> Before replacing a marine generator AVR, protection relay, switchboard power supply, or bridge auxiliary controller, confirm the sensing voltage range, CT/frequency input, DIN/panel cutout dimensions, and exact terminal block configuration.</p>

      <h2>Pre-Order Checks for Switchboard &amp; Bridge Hardware</h2>
      <ul>
        <li><strong>Automatic Voltage Regulators (AVRs):</strong> Verify stator/PMG excitation wiring and sensing voltage strapping on <a href="/product/avk-cosimatn-generator-voltage-regulator-module">AVK Cosimat N</a> and <a href="/product/leroysomer-r448lsb-automatic-voltage-regulator-avr">Leroy-Somer R448 LSB</a> units.</li>
        <li><strong>Generator Control &amp; Differential Protection:</strong> Compare version labels on <a href="/product/selco-flexgen-advanced-c6200-generator-control-unit">SELCO C6200</a>, <a href="/product/selco-flexgen-ui-generator-control-panel">SELCO FlexGen UI</a>, and <a href="/product/littelfuse-selco-t2900-3phase-differential-current-protection-unit">SELCO T2900 Differential Current Protection</a> modules.</li>
        <li><strong>24V DC Control Power Supplies:</strong> Confirm output current rating, input AC/DC range, and DC OK signal contacts for <a href="/product/phoenix-contact-quint-power-dc-24v-10a-power-supply-unit">Phoenix Contact QUINT POWER 24V 10A</a>.</li>
        <li><strong>Wheelhouse Wiper, Whistle &amp; Depth Controls:</strong> Check heater/motor stage ratings on bridge panels such as <a href="/product/secorp-wiper-control-box-wgpzrpc01s-marine-control-panels-marine-spare-parts">SE-CORP WGP-ZRP/C01-S</a>, <a href="/product/kahlenberg-m611-soundlight-signal-controller-marine-control-panels-marine-spare-parts">Kahlenberg M-611</a>, and <a href="/product/takuyo-riken-tr205wb-marine-depth-control-panel">Takuyo Riken TR-205W-B</a>.</li>
      </ul>

      <h2>24-Hour Dispatch &amp; 30-Day Return Guarantee</h2>
      <p>Every electrical spare is photographed upfront and dispatches within 24 hours from Bhavnagar/Alang, India to global ports with a 30-day return policy.</p>
    `,
  },
  {
    _id: 'guide-pressure-temperature-rpm-engine-sensors',
    slug: 'marine-pressure-temperature-angle-engine-sensors-guide',
    shortLabel: 'Engine Sensors & Gauges Guide',
    title: 'Marine Engine Pressure Switches, Transmitters, RPM & Oil Mist Spares Guide',
    metaTitle: 'Marine Engine Sensors, RPM & Oil Mist Guide | Corona Marine',
    metaDescription:
      'Match Nagano Keiki C430-288, Rosemount 3051CD2A, KINAX WT707, SMC ISG 220-031, Nakakita TE2-36, Komeco RPM, STX TM-01, Schaller MK5 & Cummins spares.',
    primaryKeyword: 'marine engine pressure transmitter and sensor guide',
    keywords: [
      'Nagano Keiki C430-288 pressure switch',
      'Rosemount 3051CD2A marine transmitter',
      'Camille Bauer KINAX WT707 rudder transmitter',
      'Schaller Dr. Kuhn MK5 Komeco STX Engine',
      'Nakakita TE2-36 SMC ISG 220-031',
    ],
    excerpt:
      'Essential pressure-range, thread, 4-20 mA output, thermocouple, and mechanical fit checks before ordering marine engine instrumentation and machinery spares.',
    image: '/products-hero.png',
    date: '2026-12-21T10:00:00.000Z',
    author: 'Corona Marine Technical Team',
    relatedCategorySlugs: ['engine-machinery-spare-parts', 'marine-automation', 'marine-automation-sensors', 'engine-alarms', 'steering-gear-panels'],
    relatedBrandSlugs: ['nagano-keiki', 'rosemount', 'smc', 'camille-bauer', 'nakakita', 'komeco', 'stx-engine', 'schaller-automation', 'cummins'],
    relatedLinks: [
      { label: 'Marine Sensors & Transmitters', href: '/products/marine-automation-sensors' },
      { label: 'Engine Alarm & Monitoring Systems', href: '/products/engine-alarms' },
      { label: 'Rosemount 3051CD2A Model Guide', href: '/blog/rosemount-3051cd2a-model-code-guide' },
      { label: 'Nagano Keiki Spares', href: '/brand/nagano-keiki' },
      { label: 'Schaller Automation Spares', href: '/brand/schaller-automation' },
      { label: 'Request Instrumentation Quote', href: '/contact?part=Marine+Engine+Sensor' },
    ],
    content: `
      <p><strong>Direct Answer:</strong> Match process range, wet-wetted thread/flange size, electrical signal (4-20 mA, dry contact, thermocouple), and complete model string on your existing instrumentation tag before ordering engine-room sensors or mechanical spares.</p>

      <h2>Instrumentation &amp; Engine Room Matching Notes</h2>
      <ul>
        <li><strong>Pressure Switches, Gauges &amp; Differential Transmitters:</strong> Confirm calibrated range and microswitch contact rating on <a href="/product/nagano-keiki-c430288-pressure-switch-1-mpa-range">Nagano Keiki C430-288</a>, <a href="/product/nks-nagano-marine-pressure-gauge-04-kgcm-engine-machinery-spare-parts-marine-spare-parts">NKS NAGANO 0-4 kg/cm² Pressure Gauge</a>, <a href="/product/smc-isg-220031-pressure-control-switch">SMC ISG 220-031</a>, and HART range codes on <a href="/product/rosemount-3051cd2a-differential-pressure-transmitter-marine-automation-marine-spare-parts">Rosemount 3051CD2A</a>.</li>
        <li><strong>Angular Position &amp; Temperature Control:</strong> Check shaft coupling geometry and angular travel on <a href="/product/kinax-wt707-angular-position-converter-marine-automation-marine-spare-parts">Camille Bauer KINAX WT707</a> and steam/seawater heater setpoints on <a href="/product/nakakita-te236-marine-temperature-controller-for-tank-cleaning-sw-heater">Nakakita TE2-36</a>.</li>
        <li><strong>RPM, Exhaust &amp; Crankcase Safety Monitors:</strong> Verify pickup pulse count, K/J thermocouple channels, and oil-mist detector revisions for <a href="/product/komeco-esp2000a-marine-engine-speed-measuring-unit-rpm-monitor">Komeco ESP-2000-A</a>, <a href="/product/stx-engine-tm01-12channel-exhaust-gas-temperature-monitor-panel">STX Engine TM-01</a>, and <a href="/product/sybille-schaller-dr-kuhn-gmbh-safety-and-monitoring-evaluator-mk5">Schaller / Dr. Kuhn MK5</a>.</li>
        <li><strong>Diesel Fuel &amp; Mechanical Engine Spares:</strong> Always match full maker injector numbers on heavy engine components such as the <a href="/product/cummins-fuel-injector-340660420-engine-machinery-spare-parts-marine-spare-parts">Cummins Fuel Injector 3406604-20</a>.</li>
      </ul>

      <h2>Fast Export from Bhavnagar / Alang, India</h2>
      <p>Send a nameplate or dial photo to verify exact thread/range compatibility. In-stock spares dispatch within 24 hours to every major marine port worldwide under our 30-day return policy.</p>
    `,
  },
  {
    _id: 'guide-marine-automation-control-modules',
    slug: 'marine-automation-control-modules-types-applications',
    shortLabel: 'Control Modules Guide',
    title: 'Marine Automation Control Modules: Types and Shipboard Applications',
    metaTitle: 'Marine Automation Control Modules Guide | Corona Marine',
    metaDescription:
      'Overview of marine signal acquisition, generator AVR, communication, and machinery control modules and how to verify replacement part numbers.',
    primaryKeyword: 'marine automation control modules',
    keywords: [
      'marine control modules applications',
      'ship signal acquisition unit SAU 8810',
      'Hyundai PRU-4 PNU Wartsila RM401',
      'Honeywell TA3840C SELCO C6200',
    ],
    excerpt:
      'A practical breakdown of engine control modules, signal acquisition units, generator AVRs, and communication controllers used aboard commercial ships.',
    image: '/products-hero.png',
    date: '2026-12-20T10:00:00.000Z',
    author: 'Corona Marine Technical Team',
    relatedCategorySlugs: ['marine-automation-control-modules', 'marine-automation', 'plc-and-io-modules', 'pcb-cards'],
    relatedBrandSlugs: ['hyundai', 'norcontrol', 'wartsila', 'honeywell', 'selco', 'avk', 'leroy-somer'],
    relatedLinks: [
      { label: 'Marine Automation Control Modules', href: '/products/marine-automation-control-modules' },
      { label: 'Marine Automation Parts Hub', href: '/products/marine-automation' },
      { label: 'Marine PLC & I/O Modules', href: '/products/plc-and-io-modules' },
      { label: 'Marine PCB Cards', href: '/products/pcb-cards' },
      { label: 'Request Control Module Quote', href: '/contact?part=Marine+Control+Module' },
    ],
    content: `
      <p><strong>Direct Answer:</strong> Shipboard automation systems divide control hardware into signal acquisition modules, generator protection/AVR boards, communication interfaces, and machinery monitoring cards. Before sourcing a replacement, match the exact maker code, supply voltage, and revision printed on the unit label.</p>

      <h2>Common Control Module Types in Vessel Installations</h2>
      <ul>
        <li><strong>Signal Acquisition &amp; Engine Room Modules:</strong> Collect analog/binary sensor signals from machinery spaces into the main alarm bus—such as the <a href="/product/hyundai-nor-control-sau-8810-signal-acquisition-unit">Hyundai Nor Control SAU 8810</a>, <a href="/product/pru4-pnu-marine-automation-control-module-hyundai-cosmopia">Hyundai PRU-4 PNU</a>, and <a href="/product/wartsila-rm401-control-module-marine-automation-marine-spare-parts">Wartsila RM401 Control Module</a>.</li>
        <li><strong>Generator AVR &amp; Power Management Controllers:</strong> Stabilize alternator voltage and synchronise load sharing using modules like the <a href="/product/selco-flexgen-advanced-c6200-generator-control-unit">SELCO C6200</a>, <a href="/product/avk-cosimatn-generator-voltage-regulator-module">AVK Cosimat N</a>, and <a href="/product/leroysomer-r448lsb-automatic-voltage-regulator-avr">Leroy-Somer R448 LSB</a>.</li>
        <li><strong>Tank Gauging, Communication &amp; Environmental Control Units:</strong> Bridge field loops to CCR monitors on equipment including <a href="/product/honeywell-ta3840c-marine-communication-and-control-unit">Honeywell TA3840C</a> and <a href="/product/techcross-tcl-4-ecsex2-marine-pressurized-control-enclosure">Techcross TCL-4 ECS-Ex2</a>.</li>
      </ul>

      <h2>Verification &amp; Worldwide Dispatch</h2>
      <p>Share your cabinet nameplate photograph to confirm pinout, suffix, and hardware compatibility before shipping from Bhavnagar, India.</p>
    `,
  },
  {
    _id: 'guide-new-vs-used-marine-automation-parts',
    slug: 'new-vs-used-marine-automation-parts-buyers-guide',
    shortLabel: 'New vs Used Spares Guide',
    title: 'New vs Used Marine Automation Parts: What Vessel Buyers Should Check',
    metaTitle: 'New vs Used Marine Automation Parts Guide | Corona Marine',
    metaDescription:
      'What to verify when buying new, unused surplus, or inspected used marine automation boards, control panels, and legacy ship electronics from Alang.',
    primaryKeyword: 'used marine automation parts guide',
    keywords: [
      'new vs used marine automation parts',
      'buying used ship electronics from Alang',
      'legacy marine PCB card verification',
      'Musasino MEW-113 Wartsila DEM401 Rolls-Royce UN 912',
    ],
    excerpt:
      'When OEM control modules are discontinued or carry long lead times, checking label revisions, connectors, photos, and return terms makes sourcing used electronics straightforward.',
    image: '/products-hero.png',
    date: '2026-12-19T10:00:00.000Z',
    author: 'Corona Marine Technical Team',
    relatedCategorySlugs: ['marine-automation', 'pcb-cards', 'marine-control-panels', 'plc-and-io-modules'],
    relatedBrandSlugs: ['musasino', 'omron', 'wartsila', 'rolls-royce', 'panasia', 'sfcontrol'],
    relatedLinks: [
      { label: 'Marine Automation Spare Parts', href: '/products/marine-automation' },
      { label: 'Marine PCB Cards', href: '/products/pcb-cards' },
      { label: 'Testing & 30-Day Return Policy', href: '/warranty-and-testing' },
      { label: 'Shipping & Every-Port Export', href: '/shipping-and-export' },
      { label: 'Request Part Availability', href: '/contact' },
    ],
    content: `
      <p><strong>Direct Answer:</strong> When an OEM marine automation board or display is out of production, an inspected used or unused-surplus spare often avoids a costly control retrofit. Always verify exact part number, revision suffix, front/rear condition photos, and written return terms before ordering.</p>

      <h2>Four Buyer Checks for Legacy &amp; Used Electronics</h2>
      <ol>
        <li><strong>Confirm True Condition Grade:</strong> Ask for written confirmation whether the unit is New, Unused Surplus, or Used—for example on legacy PCBs like <a href="/product/mew113-marine-automation-system-control-pcb">Musasino MEW-113</a>, <a href="/product/omron-xcsa6422-mew120-electronic-control-pcb-board">Omron XCSA-6422 MEW-120</a>, or <a href="/product/wartsila-dem401-pcb-module-2711304320-pcb-cards-marine-spare-parts">Wartsila DEM401 2711304320</a>.</li>
        <li><strong>Inspect Real Close-Up Photos:</strong> Request front, nameplate, and terminal images—vital for panels like <a href="/product/rollsroyce-marine-display-unit-un-912">Rolls-Royce UN 912</a> and <a href="/product/sfcontrol-leveldatic-100s-multipoint-display-unit-mdu-100s">SF-Control MDU 100S</a>.</li>
        <li><strong>Verify ESD Packaging &amp; Lead Time:</strong> Confirm anti-static wrapping and air courier options from India to your next port of call.</li>
        <li><strong>Check Return Policy Terms:</strong> All Corona Marine Parts orders include written 30-day return &amp; replacement terms on the quotation.</li>
      </ol>
    `,
  },
  {
    _id: 'guide-rcu502-vs-rcu502i',
    slug: 'rcu502-vs-rcu502i-kongsberg-controller-differences',
    shortLabel: 'RCU502 vs RCU502i Guide',
    title: 'Kongsberg RCU502 vs RCU502i: Part Numbers, Revisions & Ordering Checklist',
    metaTitle: 'Kongsberg RCU502 vs RCU502i Guide | Corona Marine',
    metaDescription:
      'Compare Kongsberg RCU502 (330924) vs RCU502i (421768) controllers before ordering: hardware revision checks, vessel software loading, and quote requirements.',
    primaryKeyword: 'Kongsberg RCU502 vs RCU502i',
    keywords: [
      'RCU502 vs RCU502i',
      'Kongsberg RCU502 330924',
      'Kongsberg RCU502i 421768',
      'Kongsberg K-Chief remote controller unit',
    ],
    excerpt:
      'Why RCU502 (330924) and RCU502i (421768) cannot be ordered interchangeably—plus what vessel software and revision details to verify before quotation.',
    image: '/marine-automation-new.png',
    date: '2026-12-26T10:00:00.000Z',
    author: 'Corona Marine Technical Team',
    relatedCategorySlugs: ['marine-automation', 'engine-room-automation-system', 'plc-and-io-modules'],
    relatedBrandSlugs: ['kongsberg'],
    relatedLinks: [
      { label: 'Kongsberg RCU502 (330924)', href: '/product/kongsberg-rcu502-330924-remote-controller-unit' },
      { label: 'Kongsberg RCU Controllers Hub', href: '/kongsberg-rcu-controllers' },
      { label: 'All Kongsberg Marine Spare Parts', href: '/brand/kongsberg' },
      { label: 'Kongsberg RMP420 I/O Module', href: '/product/kongsberg-rmp420-306712-io-module' },
      { label: 'Kongsberg RSER200-4 Serial Module', href: '/product/kongsberg-rser200-4-603444-serial-interface-module' },
      { label: 'Nameplate Identification Guide', href: '/blog/how-to-identify-marine-automation-part-nameplate' },
    ],
    content: `
      <p><strong>Direct Answer:</strong> Do not assume an <a href="/product/kongsberg-rcu502-330924-remote-controller-unit">RCU502 (330924)</a> can replace an RCU502i (421768) directly. They carry different Kongsberg part numbers, hardware revisions, and configuration requirements.</p>

      <h2>RCU502 vs RCU502i Comparison Checklist</h2>
      <table>
        <thead>
          <tr>
            <th>Check Item</th>
            <th>RCU502</th>
            <th>RCU502i</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Part Number</td>
            <td><code>330924</code></td>
            <td><code>421768</code> (confirm label)</td>
          </tr>
          <tr>
            <td>Role</td>
            <td>Remote controller unit interfacing with RIO / serial buses</td>
            <td>Updated controller variant — verify system manual</td>
          </tr>
          <tr>
            <td>Vessel Software</td>
            <td>Ask supplier what is loaded; service engineer loading may be needed</td>
            <td>Confirm firmware &amp; vessel configuration before swap</td>
          </tr>
        </tbody>
      </table>

      <h2>Four Checks Before Confirming Your Order</h2>
      <ol>
        <li>Photograph the side/front nameplate clearly showing <code>RCU502</code>, part number <code>330924</code>, serial number, and revision letter/number.</li>
        <li>Verify companion <a href="/product/kongsberg-rmp420-306712-io-module">RMP420</a>, <a href="/product/kongsberg-rdior420-306713-digital-io-relay-module">RDIOR420</a>, and <a href="/product/kongsberg-rser200-4-603444-serial-interface-module">RSER200-4</a> modules on your bus.</li>
        <li>Confirm with your system documentation or qualified Kongsberg service engineer whether software loading or configuration restoration is required after installation.</li>
        <li>Browse <a href="/brand/kongsberg">All Kongsberg Marine Spare Parts</a> or visit our <a href="/kongsberg-rcu-controllers">Kongsberg RCU Controllers</a> hub for current stock enquiries.</li>
      </ol>
    `,
  },
  {
    _id: 'guide-rmp420-vs-rdior420',
    slug: 'rmp420-vs-rdior420-kongsberg-io-modules-comparison',
    shortLabel: 'RMP420 vs RDIOR420 Guide',
    title: 'Kongsberg RMP420 vs RDIOR420: Channels, Relays & Fit Differences',
    metaTitle: 'Kongsberg RMP420 vs RDIOR420 Guide | Corona Marine',
    metaDescription:
      'Compare Kongsberg RMP420 (306712) 32-channel multipurpose I/O vs RDIOR420 (306713) 16 DI/DO + 16 relay module and RTB420 termination board.',
    primaryKeyword: 'Kongsberg RMP420 vs RDIOR420',
    keywords: [
      'RMP420 vs RDIOR420',
      'Kongsberg RMP420 306712',
      'Kongsberg RDIOR420 306713',
      'Kongsberg RTB420 326843',
      'Kongsberg RIO 420 modules',
    ],
    excerpt:
      'Key channel, signal-type, D-Sub RBUS connector, and interchangeability differences between Kongsberg RMP420 (306712), RDIOR420 (306713), and RTB420 (326843).',
    image: '/marine-automation-new.png',
    date: '2026-12-26T08:00:00.000Z',
    author: 'Corona Marine Technical Team',
    relatedCategorySlugs: ['plc-and-io-modules', 'marine-automation', 'engine-room-automation-system'],
    relatedBrandSlugs: ['kongsberg'],
    relatedLinks: [
      { label: 'Kongsberg RMP420 (306712)', href: '/product/kongsberg-rmp420-306712-io-module' },
      { label: 'Kongsberg RDIOR420 (306713)', href: '/product/kongsberg-rdior420-306713-digital-io-relay-module' },
      { label: 'Kongsberg RTB420 (326843)', href: '/product/kongsberg-rtb420-326843-termination-board' },
      { label: 'Kongsberg RIO 420 Modules Hub', href: '/kongsberg-rio-420-modules' },
      { label: 'All Kongsberg Marine Spare Parts', href: '/brand/kongsberg' },
      { label: 'PLC & I/O Modules Category', href: '/products/plc-and-io-modules' },
    ],
    content: `
      <p><strong>Direct Answer:</strong> Do not swap an <a href="/product/kongsberg-rmp420-306712-io-module">RMP420 (306712)</a> and an <a href="/product/kongsberg-rdior420-306713-digital-io-relay-module">RDIOR420 (306713)</a>—or mistake either active I/O module for the passive <a href="/product/kongsberg-rtb420-326843-termination-board">RTB420 (326843)</a> termination board.</p>

      <h2>RMP420 vs RDIOR420 Technical Comparison</h2>
      <table>
        <thead>
          <tr>
            <th>Specification</th>
            <th>RMP420 (306712)</th>
            <th>RDIOR420 (306713)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Function</td>
            <td>Remote multipurpose I/O module</td>
            <td>Remote digital I/O &amp; relay module</td>
          </tr>
          <tr>
            <td>Field Channels</td>
            <td>32 software-configurable (AI, AO, DI, DO, RTD) + 2 pulse/frequency inputs</td>
            <td>16 solid-state channels (DI/DO) + 16 NC/NO relay channels</td>
          </tr>
          <tr>
            <td>Supply</td>
            <td>24 VDC (18 to 31.2 V)</td>
            <td>24 VDC (18 to 31.2 V), 8 W typical</td>
          </tr>
          <tr>
            <td>Connectors &amp; Bus</td>
            <td>Dual redundant process bus</td>
            <td>2 x 9-pin male D-Sub RS485 RBUS; 2.5 mm² screw power terminals</td>
          </tr>
          <tr>
            <td>Watch Variant Suffix</td>
            <td>Do not confuse with RMP420S or RMP422</td>
            <td>Do not confuse with RDIO420S</td>
          </tr>
        </tbody>
      </table>

      <h2>Verify Nameplate &amp; Terminals Before Quoting</h2>
      <p>Check the printed part number, revision, and companion <a href="/product/kongsberg-rtb420-326843-termination-board">RTB420</a> board condition before ordering. See our <a href="/kongsberg-rio-420-modules">RIO 420 Modules Hub</a> and <a href="/brand/kongsberg">All Kongsberg Marine Spare Parts</a> directory for availability.</p>
    `,
  },
  ...PR_EDITORIAL_GUIDES,
  ...BWTS_GUIDES,
];

const GUIDE_BY_SLUG = new Map(EDITORIAL_GUIDES.map((g) => [g.slug.toLowerCase(), g]));

export interface GuideSummary {
  slug: string;
  title: string;
  shortLabel?: string;
}

const DB_GUIDE_META: Record<string, GuideSummary> = {
  'rosemount-3051cd2a-model-code-guide': {
    slug: 'rosemount-3051cd2a-model-code-guide',
    title: 'How to Read a Rosemount 3051CD2A Model Code Before Ordering',
    shortLabel: '3051CD2A Model Code Guide',
  },
  'twin-disc-mg-3201-marine-transmission-reliable-power-for-marine-applications': {
    slug: 'twin-disc-mg-3201-marine-transmission-reliable-power-for-marine-applications',
    title: 'Twin Disc MG-3201 Marine Transmission & Propulsion Power Guide',
    shortLabel: 'Engine & Transmission Guide',
  },
};

export function getGuideSlugsForProduct(product: any): string[] {
  if (!product) return ['how-to-identify-marine-automation-part-nameplate'];

  const slug = getProductSlug(product).toLowerCase();
  const catSlug =
    typeof product.category === 'object' ? getCategorySlug(product.category).toLowerCase() : '';
  const haystack = [
    slug,
    product.title,
    product.brandName,
    product.brand?.name,
    product.modelNumber,
    product.primaryKeyword,
    catSlug,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  const slugs: string[] = [];
  const push = (guideSlug: string) => {
    if (!slugs.includes(guideSlug)) slugs.push(guideSlug);
  };

  const prProduct = prProducts.find((p) => p.slug === slug);
  if (prProduct) {
    for (const [guideSlug, models] of Object.entries(PR_GUIDE_MODELS)) {
      if (models.includes(prProduct.modelNumber)) push(guideSlug);
    }
    return slugs;
  }

  // 0a. Kongsberg RCU vs RCU502i & RMP420 vs RDIOR420 comparison guides
  if (/kongsberg|rcu[-_\s]?502|rhub[-_\s]?200|rser[-_\s]?200|330924|603442|603444/.test(haystack)) {
    push('rcu502-vs-rcu502i-kongsberg-controller-differences');
  }
  if (/kongsberg|rmp[-_\s]?420|rdior[-_\s]?420|rtb[-_\s]?420|rio[-_\s]?420|306712|306713|326843/.test(haystack)) {
    push('rmp420-vs-rdior420-kongsberg-io-modules-comparison');
  }

  // 0. Engine Room Automation System Solutions Guide & Automation in Ship Pillar Guide
  if (
    catSlug === 'engine-room-automation-system' ||
    /rcu502|rmp420|rdior420|rtb420|rhub200|rser200|sau[\s-]?8810|pru-4|pru4|rm401|dem401|ta3840c|tm-01|esp-2000|mk5|schaller|c6200|flexgen|cosimat|r448|quint power|engine room automation/.test(
      haystack
    )
  ) {
    push('engine-room-automation-system-solutions-guide');
    push('automation-in-ship-systems-equipment-spares-guide');
  }

  if (
    catSlug === 'marine-automation' ||
    catSlug === 'plc-and-io-modules' ||
    catSlug === 'marine-automation-control-modules'
  ) {
    push('automation-in-ship-systems-equipment-spares-guide');
  }

  // 1. Fire Alarm & Smoke Detection
  if (
    catSlug.includes('fire') ||
    /fire|smoke|salwico|consilium|eltek|nittan|ravel|safetec|spk-2|spk2|cs3000|nsac|sds-48|sds48|bg02\.600|afc\.04|afc04|utk-2|utk2/.test(
      haystack
    )
  ) {
    push('marine-fire-alarm-panels-smoke-detection-spares-guide');
  }

  // 2. ODME, 15ppm Bilge Alarms, Chlorine, Salinometer & Tanker Vapour Monitors
  if (
    /odme|oil discharge|bilge|focas|cleantrack|oilcon|brannstrom|vaf|fellow kogyo|chlorine|h scientific|techcross|tcl-4|salinometer|ds21|m3000|vapour pressure/.test(
      haystack
    )
  ) {
    push('marine-odme-15ppm-bilge-alarm-chlorine-monitor-guide');
  }

  // 3. AVRs, Generator Controls, Switchboard Power & Auxiliary Bridge Controls
  if (
    catSlug === 'ship-electrical-components' ||
    /cosimat|avk|leroy-somer|r448|selco|c6200|flexgen|t2900|quint power|phoenix contact|wiper|wgp-zrp|se-corp|secorp|kahlenberg|m-611|takuyo|tr-205|bg02\.600/.test(
      haystack
    )
  ) {
    if (!/m3000/.test(haystack)) {
      push('marine-avr-generator-protection-power-supply-guide');
    }
  }

  // 4. Engine Sensors, Pressure Switches, Transmitters, Temperature, RPM, Oil Mist & Mechanical
  if (
    catSlug === 'engine-machinery-spare-parts' ||
    /pressure|nagano|rosemount|3051|smc|isg|kinax|wt707|camille bauer|nakakita|te2-36|te236|komeco|esp-2000|esp2000|stx engine|tm-01|tm01|schaller|dr\. kuhn|mk5|cummins|injector|gauge/.test(
      haystack
    )
  ) {
    if (!/leroy-somer|r448|m3000|vapour pressure/.test(haystack)) {
      push('marine-pressure-temperature-angle-engine-sensors-guide');
    }
  }

  // Rosemount 3051CD2A DB model-code guide
  if (/rosemount|3051/.test(haystack)) {
    push('rosemount-3051cd2a-model-code-guide');
  }

  // 5. Automation Control Modules Guide (symmetric with module hub)
  if (
    /control module|control unit|voltage regulator|avr|sau 8810|sau-8810|pru-4|pru4|ta3840c|rm401|cosimat|r448|c6200|cleantrack|tcl-4|bg02\.600/.test(
      haystack
    )
  ) {
    push('marine-automation-control-modules-types-applications');
  }

  // 6. Legacy PCB & Display Buyer Guide (New vs Used)
  if (/pcb|mew-113|mew113|mew-120|mew120|dem401|un 912|l00121549|pa-1300|au-2032|mdu 100s|flexgen/.test(haystack)) {
    push('new-vs-used-marine-automation-parts-buyers-guide');
  }

  // 7. DB Engine & Transmission Guide for diesel machinery spares
  if (catSlug === 'engine-machinery-spare-parts' || /cummins|stx engine|tm-01/.test(haystack)) {
    if (!/leroy-somer|r448/.test(haystack)) {
      push('twin-disc-mg-3201-marine-transmission-reliable-power-for-marine-applications');
    }
  }

  // 8. Nameplate Identification Guide (primary for core automation/PCB/bridge items + fallback)
  if (
    slugs.length === 0 ||
    /kongsberg|rcu502|rmp420|rdior420|rtb420|rhub200|rser200|sau 8810|sau-8810|pru-4|pru4|rm401|dem401|ta3840c|mew-113|mew-120|xcsa-6422|au-2032|pa-1300|mdu 100s|un 912|l00121549|mk5|wgp-zrp|m-611|tr-205|m3000/.test(
      haystack
    )
  ) {
    push('how-to-identify-marine-automation-part-nameplate');
  }

  return slugs;
}

export function classifyProductGuideSlug(product: any): string {
  return getGuideSlugsForProduct(product)[0] || 'how-to-identify-marine-automation-part-nameplate';
}

export function getGuideForProduct(product: any): EditorialGuide {
  const slug = classifyProductGuideSlug(product);
  return GUIDE_BY_SLUG.get(slug) || EDITORIAL_GUIDES[0];
}

export function getRelevantGuidesForProduct(product: any): GuideSummary[] {
  const slugs = getGuideSlugsForProduct(product);
  const out: GuideSummary[] = [];
  for (const s of slugs) {
    const editorial = GUIDE_BY_SLUG.get(s.toLowerCase());
    if (editorial) {
      out.push({
        slug: editorial.slug,
        title: editorial.title,
        shortLabel: editorial.shortLabel,
      });
    } else if (DB_GUIDE_META[s]) {
      out.push(DB_GUIDE_META[s]);
    }
  }
  return out;
}

export function getProductsForGuide(guideSlugOrId: string, allProducts: any[]): any[] {
  const target = decodeURIComponent(guideSlugOrId || '').trim().toLowerCase();
  if (!Array.isArray(allProducts) || allProducts.length === 0) return [];

  const editorial = EDITORIAL_GUIDES.find(
    (g) => g.slug.toLowerCase() === target || g._id.toLowerCase() === target
  );
  const resolvedSlug = editorial ? editorial.slug : target;

  return allProducts.filter((p) => getGuideSlugsForProduct(p).includes(resolvedSlug));
}

export function getGuidesForCategory(categorySlugOrName: string): EditorialGuide[] {
  const key = (categorySlugOrName || '').trim().toLowerCase();
  const matched = EDITORIAL_GUIDES.filter(
    (g) =>
      g.relatedCategorySlugs.includes(key) ||
      (key.includes('automation') && g.slug.includes('automation-in-ship')) ||
      (key.includes('fire') && (g.slug.includes('fire-alarm') || g.slug.includes('engine-room-automation'))) ||
      ((key.includes('engine') || key.includes('sensors') || key.includes('plc')) &&
        (g.slug.includes('engine-sensors') || g.slug.includes('engine-room-automation'))) ||
      (key.includes('control-modules') && (g.slug.includes('control-modules') || g.slug.includes('engine-room-automation'))) ||
      ((key.includes('electrical') || key.includes('voltage')) && (g.slug.includes('avr-generator') || g.slug.includes('engine-room-automation'))) ||
      ((key.includes('odme') || key.includes('purifier')) && g.slug.includes('odme')) ||
      (key.includes('navigation') &&
        (g.slug.includes('avr-generator') || g.slug.includes('new-vs-used') || g.slug.includes('engine-sensors'))) ||
      (key.includes('tank-gauging') &&
        (g.slug.includes('new-vs-used') || g.slug.includes('odme') || g.slug.includes('engine-sensors'))) ||
      (key.includes('control-panels') &&
        (g.slug.includes('avr-generator') || g.slug.includes('odme') || g.slug.includes('fire-alarm') || g.slug.includes('nameplate') || g.slug.includes('new-vs-used')))
  );
  if (!matched.some((g) => g.slug === 'how-to-identify-marine-automation-part-nameplate')) {
    const nameplateGuide = GUIDE_BY_SLUG.get('how-to-identify-marine-automation-part-nameplate');
    if (nameplateGuide) matched.push(nameplateGuide);
  }
  return matched;
}

export function getGuidesForBrand(brandSlugOrName: string, brandProducts: any[] = []): EditorialGuide[] {
  const brandSlug = brandToSlug(brandSlugOrName || '');
  const seen = new Set<string>();
  const out: EditorialGuide[] = [];

  for (const p of brandProducts) {
    for (const guideSlug of getGuideSlugsForProduct(p)) {
      const g = GUIDE_BY_SLUG.get(guideSlug.toLowerCase());
      if (g && !seen.has(g.slug)) {
        seen.add(g.slug);
        out.push(g);
      }
    }
  }

  for (const g of EDITORIAL_GUIDES) {
    if (g.relatedBrandSlugs.includes(brandSlug) && !seen.has(g.slug)) {
      seen.add(g.slug);
      out.push(g);
    }
  }

  const fallbackGuide = GUIDE_BY_SLUG.get('how-to-identify-marine-automation-part-nameplate');
  if (fallbackGuide && !seen.has(fallbackGuide.slug)) {
    out.push(fallbackGuide);
  }

  return out;
}

export function getEditorialGuideBySlug(slugOrId: string): EditorialGuide | undefined {
  const target = decodeURIComponent(slugOrId || '').trim().toLowerCase();
  return EDITORIAL_GUIDES.find(
    (g) => g.slug.toLowerCase() === target || g._id.toLowerCase() === target
  );
}
