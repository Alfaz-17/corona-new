export interface EditorialGuide {
  _id: string;
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  keywords: string[];
  excerpt: string;
  image: string;
  date: string;
  author: string;
  content: string;
  relatedLinks: Array<{ label: string; href: string }>;
}

export const EDITORIAL_GUIDES: EditorialGuide[] = [
  {
    _id: 'guide-identify-marine-automation-nameplate',
    slug: 'how-to-identify-marine-automation-part-nameplate',
    title: 'How to Identify a Marine Automation Part from Its Nameplate',
    metaTitle: 'Identify Marine Automation Part by Nameplate | Corona Marine',
    metaDescription:
      'Record the maker, model, part number, revision and serial number, then photograph the nameplate and both sides of the unit for fast ship spares quotes.',
    primaryKeyword: 'identify marine automation part nameplate',
    keywords: [
      'marine automation nameplate guide',
      'how to read marine part number',
      'marine spare part revision check',
      'Kongsberg part number identification',
      'request marine spare parts quote',
    ],
    excerpt:
      'Record the maker, model, part number, revision and serial number, then photograph the nameplate and both sides of the unit before requesting a quote.',
    image: '/products-hero.png',
    date: '2026-12-25T09:00:00.000Z',
    author: 'Corona Marine Technical Team',
    relatedLinks: [
      { label: 'Marine Automation Spare Parts', href: '/products/marine-automation' },
      { label: 'PLC & I/O Modules', href: '/products/plc-and-io-modules' },
      { label: 'Obsolete Spares Sourcing', href: '/obsolete-marine-automation-parts' },
      { label: 'Request a Quote (Attach Photo)', href: '/contact' },
    ],
    content: `
      <p><strong>Direct Answer:</strong> Record the maker, model, exact part number, hardware revision, and serial number, then photograph the nameplate and both connector sides of the unit. Sharing those details lets suppliers confirm physical, pinout, and firmware compatibility before shipping.</p>

      <h2>Six Steps Before Ordering Any Marine Automation Spare</h2>
      <ol>
        <li><strong>Switch off and isolate power</strong> before a qualified technician removes or opens any unit.</li>
        <li><strong>Photograph the nameplate in clear light</strong> so small digits, dashes, and revision letters remain legible.</li>
        <li><strong>Copy the part number exactly</strong>, including all prefixes, dashes, and suffix letters (for example, Kongsberg RCU502 <code>330924</code> vs RCU502i <code>421768</code>).</li>
        <li><strong>Note the hardware and firmware revision</strong>, because two boards with the same model name can differ by revision in older vessel racks.</li>
        <li><strong>Photograph rear connectors and DIP/rotary switch settings</strong> to verify terminal layout and address configuration before installing the spare.</li>
        <li><strong>Include the vessel system name and observed fault</strong> so our technical desk can double-check alternate or superseded references.</li>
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
            <td>Kongsberg, ABB, Siemens, Woodward</td>
          </tr>
          <tr>
            <td>Model Name</td>
            <td>Shows the module family</td>
            <td>RMP420, RCU502, RTB420</td>
          </tr>
          <tr>
            <td>Exact Part Number</td>
            <td>Primary hardware identifier used to match stock</td>
            <td>306712, 330924, 326843</td>
          </tr>
          <tr>
            <td>Revision / Suffix</td>
            <td>Prevents hardware/firmware mismatch in ship racks</td>
            <td>Rev D, A2, /02 suffix</td>
          </tr>
        </tbody>
      </table>

      <h2>Frequently Asked Questions</h2>
      <h3>What do you need to quote a marine spare part?</h3>
      <p>Send the maker name, model, exact part number, and a clear nameplate photograph via our <a href="/contact">quote form</a> or WhatsApp.</p>

      <h3>Are your parts supplied new or used?</h3>
      <p>We supply new, reconditioned, and used units depending on availability in Alang, Gujarat. Exact unit condition and applicable warranty terms are stated on your quotation.</p>

      <h3>Do you ship worldwide?</h3>
      <p>Yes — by international air courier or freight from Gujarat, India to vessel agents, ship managers, and repair yards globally.</p>
    `,
  },
];

export function getEditorialGuideBySlug(slugOrId: string): EditorialGuide | undefined {
  const target = decodeURIComponent(slugOrId || '').trim().toLowerCase();
  return EDITORIAL_GUIDES.find(
    (g) => g.slug.toLowerCase() === target || g._id.toLowerCase() === target
  );
}
