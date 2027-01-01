import type { EditorialGuide } from './editorial-guides';

export const BWTS_SLUG = 'ballast-water-treatment-systems';
export const BWTS_INTRO = 'Corona Marine Parts supplies spare parts for ship ballast water treatment systems (BWTS), also called ballast water management systems (BWMS). We are an independent supplier in Bhavnagar, near the Alang shipbreaking yard. Send the maker, model, part number and a nameplate photo, and we will confirm availability, condition and price.';
export const BWTS_META = {
  metaTitle: 'BWTS Spare Parts | Ballast Water Treatment System Spares',
  metaDescription: 'BWTS spare parts from Alang, India. Ballast water management system parts for ships. Send your part number or nameplate photo for a quote.',
};

const category = '<a href="/products/ballast-water-treatment-systems">BWTS spare parts</a>';
const pru = '<a href="/product/techcross-ex-proof-system-cautions-panel">Techcross PRU-01 cautions panel</a>';
const tcl = '<a href="/product/techcross-tcl-4-ecsex2-marine-pressurized-control-enclosure">Techcross TCL-4 ECS-Ex2 enclosure</a>';
const sources = '<a href="https://www.imo.org/en/mediacentre/hottopics/pages/implementing-the-bwm-convention.aspx">IMO implementation guidance</a>';
const techcross = '<a href="https://techcross.com/techcross/data/Techcross_BWMS.pdf">Techcross BWMS literature</a>';

type Input = Pick<EditorialGuide, 'slug' | 'title' | 'shortLabel' | 'metaTitle' | 'metaDescription' | 'primaryKeyword' | 'keywords' | 'excerpt' | 'content'>;
function guide(data: Input): EditorialGuide {
  return {
    ...data, _id: 'guide-' + data.slug, date: '2027-01-01T09:00:00.000Z',
    author: 'Corona Marine Parts',
    image: '/marine-automation-new.png',
    relatedCategorySlugs: [BWTS_SLUG], relatedBrandSlugs: ['techcross'],
    relatedLinks: [
      { label: 'BWTS spare parts', href: '/products/' + BWTS_SLUG },
      { label: 'Techcross PRU-01', href: '/product/techcross-ex-proof-system-cautions-panel' },
      { label: 'Techcross TCL-4', href: '/product/techcross-tcl-4-ecsex2-marine-pressurized-control-enclosure' },
      { label: 'Request a quote', href: '/contact' },
    ],
  };
}

export const BWTS_GUIDES: EditorialGuide[] = [
  guide({
    slug: 'ballast-water-management-system-guide',
    title: 'Ballast Water Management System: A Practical Guide for Ship Crews',
    shortLabel: 'Ballast water management guide',
    metaTitle: 'Ballast Water Management System: Types, D-2 Rules, Parts',
    metaDescription: 'Understand BWMS types, D-1 and D-2 standards, and the records and spare parts to review with your ship’s responsible engineer.',
    primaryKeyword: 'ballast water management system guide',
    keywords: ['BWTS', 'BWMS', 'D-1 and D-2 ballast water standards'],
    excerpt: 'A practical overview of ballast water management, the main treatment approaches and the records used aboard ships.',
    content: `<p>Ships carry ballast water for stability and trim. A ballast water management system (BWMS), also called a BWTS, helps manage the transfer of aquatic organisms between ports.</p>
    <h2>Common treatment approaches</h2>
    <p>Many systems combine filtration with a treatment stage. The installed system’s approval documents and vessel plan govern its operation.</p>
    <table><thead><tr><th>Type</th><th>Treatment</th><th>Equipment indicators</th></tr></thead><tbody>
    <tr><td>UV</td><td>Ultraviolet light inactivates organisms</td><td>Lamps, sleeves, UV intensity and water clarity</td></tr>
    <tr><td>Electrochlorination</td><td>Electrolysis produces a disinfectant</td><td>Electrodes, rectifier, TRO readings and gas detection</td></tr>
    <tr><td>Chemical injection</td><td>An approved disinfectant is dosed</td><td>Chemical stock, dosing equipment and TRO readings</td></tr></tbody></table>
    <h2>D-1 and D-2 standards</h2>
    <p>D-1 concerns ballast water exchange. D-2 sets limits on organisms in discharged ballast water. The IMO implementation schedule phased in D-2 through September 2024 for covered ships. Check the vessel’s approved plan and applicable flag and port requirements. See ${sources}.</p>
    <table><thead><tr><th>D-2 organism or indicator</th><th>Limit of less than</th></tr></thead><tbody>
    <tr><td>Viable organisms 50 µm or larger</td><td>10 per m³</td></tr>
    <tr><td>Viable organisms 10 to under 50 µm</td><td>10 per mL</td></tr>
    <tr><td>Toxigenic Vibrio cholerae</td><td>1 cfu per 100 mL, or 1 cfu per gram wet weight of zooplankton</td></tr>
    <tr><td>Escherichia coli</td><td>250 cfu per 100 mL</td></tr>
    <tr><td>Intestinal enterococci</td><td>100 cfu per 100 mL</td></tr></tbody></table>
    <p>D-1 specifies at least 95% exchange by volume. Covered ships require an approved ballast water management plan and record book, with certification as applicable.</p>
    <h2>What changes in 2029?</h2>
    <p>IMO’s MEPC 85 summary reports adoption of a revised BWM Convention annex, expected to enter into force on 1 May 2029 subject to the treaty acceptance process. Consult the <a href="https://www.imo.org/en/mediacentre/meetingsummaries/pages/mepc-85-meeting-summary.aspx">IMO meeting summary</a> and flag guidance for updates.</p>
    <h2>Records and spare parts</h2>
    <p>Keep the records required by the vessel’s plan, including relevant maintenance and service information. Review alarms and calibration records with the responsible engineer, and keep critical spares based on the maker’s list. Follow the ship’s plan and flag guidance if the system fails. Browse ${category} or <a href="/contact">send a nameplate photo for a quote</a>.</p>`,
  }),
  guide({
    slug: 'bwts-spare-parts-checklist',
    title: 'BWTS Spare Parts Checklist for Ship Managers',
    shortLabel: 'BWTS spare parts checklist',
    metaTitle: 'BWTS Spare Parts List: UV and Electrochlorination',
    metaDescription: 'A checklist of BWTS spare parts for UV and electrochlorination systems, warning signs to watch and the details needed for a quote.',
    primaryKeyword: 'BWTS spare parts checklist',
    keywords: ['BWTS spare parts list', 'ballast water treatment maintenance'],
    excerpt: 'Use the maker’s spare list and the vessel’s service records to plan an enquiry for the installed BWTS.',
    content: `<p>Start with the manufacturer’s recommended spares for the exact system on board. Review service history, quantities and delivery lead times with the responsible engineer.</p>
    <h2>Parts to include in the enquiry</h2>
    <table><thead><tr><th>UV equipment</th><th>Possible warning sign</th></tr></thead><tbody>
    <tr><td>UV lamp</td><td>Low intensity or lamp failure</td></tr>
    <tr><td>Quartz sleeve and seals</td><td>Fouling, cracks or leaks</td></tr>
    <tr><td>UV intensity sensor</td><td>Unstable readings</td></tr>
    <tr><td>Wiper parts</td><td>Sticking or persistent fouling</td></tr>
    <tr><td>Lamp power supply</td><td>Start or trip alarm</td></tr></tbody></table>
    <table><thead><tr><th>Electrochlorination equipment</th><th>Possible warning sign</th></tr></thead><tbody>
    <tr><td>Electrodes or cell parts</td><td>Low oxidant output or scaling</td></tr>
    <tr><td>Rectifier components</td><td>Current or voltage alarm</td></tr>
    <tr><td>TRO sensor parts and reagents</td><td>Calibration failure or unusual readings</td></tr>
    <tr><td>Neutraliser dosing pump parts</td><td>Discharge TRO alarm</td></tr>
    <tr><td>Gas detector</td><td>Fault or calibration alarm</td></tr></tbody></table>
    <p>Other enquiries may include filter elements and seals, flow meters, pressure transmitters, valve actuators, PLC and I/O modules, and operator panels. Warning signs can have several causes. Refer to the responsible engineer and maker’s documentation.</p>
    <h2>Condition and compatibility</h2>
    <p>Confirm the required condition and documentation for each item. Consumables and components affecting treatment performance may have specific maker requirements. Have the responsible engineer confirm compatibility and approval implications.</p>
    <h2>Send a complete parts list</h2>
    <p>Include system maker, model, capacity, full part number, revision, quantity and destination port. Attach nameplate photos and any relevant service reference. Browse ${category} or use the <a href="/blog/how-to-identify-marine-automation-part-nameplate">nameplate identification guide</a>.</p>`,
  }),
  guide({
    slug: 'techcross-electro-cleen-bwms-spare-parts',
    title: 'Techcross Electro-Cleen Spare Parts: Know the Unit Before You Order',
    shortLabel: 'Techcross BWMS parts guide',
    metaTitle: 'Techcross Electro-Cleen BWMS Spare Parts Guide',
    metaDescription: 'Identify Techcross ECS spare part families and prepare a quote for PRU-01 cautions panels or TCL-4 enclosures.',
    primaryKeyword: 'Techcross BWTS spare parts',
    keywords: ['Electro-Cleen parts', 'Techcross PRU-01', 'Techcross TCL-4 ECS-Ex2'],
    excerpt: 'Match the equipment label to the installed Techcross system and confirm the exact part before ordering.',
    content: `<p>Techcross Electro-Cleen equipment includes several assemblies. The maker’s ${techcross} identifies units such as the electro chamber unit, neutralization unit, TRO sensor unit, control PC and flow meter unit.</p>
    <h2>Find the assembly name</h2>
    <table><thead><tr><th>Code</th><th>Unit</th><th>Role</th></tr></thead><tbody>
    <tr><td>ECU</td><td>Electro Chamber Unit</td><td>Electrolysis chamber</td></tr>
    <tr><td>PRU</td><td>Power Rectifier Unit</td><td>Supplies DC power</td></tr>
    <tr><td>TSU</td><td>TRO Sensor Unit</td><td>Measures total residual oxidant</td></tr>
    <tr><td>ANU</td><td>Auto Neutralization Unit</td><td>Neutralisation</td></tr>
    <tr><td>CPC</td><td>Control PC</td><td>System control and records</td></tr>
    <tr><td>FMU</td><td>Flow Meter Unit</td><td>Flow measurement</td></tr>
    <tr><td>CSU</td><td>Conductivity Sensor Unit</td><td>Conductivity measurement</td></tr>
    <tr><td>GDS</td><td>Gas Detection Sensor</td><td>Gas detection</td></tr>
    <tr><td>PDE</td><td>Power Distributor Equipment</td><td>Power distribution</td></tr></tbody></table>
    <p>Record the system model, the full component label and the drawing reference. Similar looking enclosures may belong to different assemblies. Ask your service engineer to confirm the part’s role using the installed equipment documentation.</p>
    <h2>Listings to review</h2>
    <p>Our ${pru} shows the cautions plate. Confirm the PRU designation and association with the power rectifier from the equipment nameplate. The ${tcl} has its own product page and part reference.</p>
    <h2>Before requesting a quote</h2>
    <p>Send the full code, revision, quantity and clear photos of the label and enclosure. For equipment with hazardous area markings, have a qualified person verify the applicable documentation and suitability. Browse ${category} or <a href="/contact">request a quote</a>. Corona Marine Parts is an independent supplier.</p>`,
  }),
];
