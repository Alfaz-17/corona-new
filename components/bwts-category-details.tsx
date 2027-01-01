import Link from "next/link"

const areas = [
  ["Control and monitoring", "Control panels, PLC and I/O modules, displays"],
  ["Electrochlorination", "Electrodes, rectifier units, junction boxes"],
  ["TRO monitoring and neutralisation", "TRO sensor parts, dosing pumps"],
  ["UV treatment", "UV lamps, quartz sleeves, UV sensors, wipers"],
  ["Filtration", "Filter elements, seals, backflush parts"],
  ["Flow and safety", "Flow meters, gas detectors, valves, transmitters"],
]

export function BwtsEnquiryButtons() {
  return (
    <div className="flex flex-wrap gap-3 pt-2">
      <Link href="/contact?part=BWTS" className="rounded-lg bg-primary px-5 py-3 text-sm font-bold text-white hover:bg-primary-light">
        Send nameplate photo
      </Link>
      <a href="https://wa.me/919376502550?text=Hello%20Corona%20Marine%20Parts%2C%20I%20need%20a%20BWTS%20spare%20part.%20I%20will%20share%20the%20nameplate%20photo." className="rounded-lg border border-primary px-5 py-3 text-sm font-bold text-primary hover:bg-primary/5">
        WhatsApp us
      </a>
    </div>
  )
}

export function BwtsCategoryDetails() {
  return (
    <section className="mt-12 space-y-8 text-sm text-muted-foreground">
      <div className="rounded-xl border border-border bg-white p-6 md:p-8">
        <h2 className="mb-3 text-xl font-extrabold text-primary">Ballast water management system parts we take enquiries for</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead><tr className="border-b border-border text-primary"><th className="py-3 pr-4">System area</th><th className="py-3">Typical parts</th></tr></thead>
            <tbody>{areas.map(([area, parts]) => (
              <tr key={area} className="border-b border-border"><th scope="row" className="py-3 pr-4 font-semibold text-primary">{area}</th><td className="py-3">{parts}</td></tr>
            ))}</tbody>
          </table>
        </div>
        <p className="mt-4">Availability changes with stock. Ask us to check your exact part number.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-border bg-white p-6">
          <h2 className="mb-3 text-lg font-extrabold text-primary">How to order the right part</h2>
          <ol className="list-decimal space-y-2 pl-5">
            <li>Note the system maker, model and capacity.</li>
            <li>Copy the part number with every suffix and revision.</li>
            <li>Share photos of the nameplate and connectors.</li>
            <li>Tell us the quantity, destination port and required date.</li>
          </ol>
          <BwtsEnquiryButtons />
        </div>
        <div className="rounded-xl border border-border bg-white p-6">
          <h2 className="mb-3 text-lg font-extrabold text-primary">Condition, testing and shipping</h2>
          <p>We confirm the condition and availability on the quote. Dispatch timing depends on stock and inspection. Read our <Link className="font-semibold text-primary underline" href="/warranty-and-testing">testing and return policy</Link> and <Link className="font-semibold text-primary underline" href="/shipping-and-export">shipping details</Link>.</p>
          <p className="mt-3">Corona Marine Parts is an independent supplier. Manufacturer names identify the parts requested.</p>
        </div>
      </div>
      <div>
        <h2 className="mb-3 text-lg font-extrabold text-primary">Related guides</h2>
        <Link className="font-semibold text-primary underline" href="/blog/marine-odme-15ppm-bilge-alarm-chlorine-monitor-guide">ODME and tanker water monitor guide</Link>
      </div>
    </section>
  )
}
