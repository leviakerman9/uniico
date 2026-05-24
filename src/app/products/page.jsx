import Link from "next/link";
import { ArrowRight, Check, Phone } from "lucide-react";
import CTASection from "@/components/sections/CTASection";

export const metadata = {
  title: "Products",
  description:
    "Uniico Glass product range: toughened glass, laminated safety glass, insulated glass units, reflective glass, structural glazing, frosted glass — BIS certified, made in Gwalior.",
};

const products = [
  {
    id: "toughened",
    title: "Toughened / Tempered Glass",
    subtitle: "Heat-treated safety glass",
    standard: "IS 2553:2018",
    description:
      "Toughened glass is produced by heating annealed glass to approximately 640°C and then rapidly cooling it. This process places the outer surfaces of the glass in compression and the interior in tension, making it four to five times stronger than ordinary glass of the same thickness. On breakage, it shatters into small, relatively harmless pebbles rather than sharp shards.",
    specs: [
      "Thickness: 4mm, 5mm, 6mm, 8mm, 10mm, 12mm, 15mm, 19mm",
      "Maximum size: 3000 × 6000 mm",
      "Minimum size: 150 × 200 mm",
      "Fragmentation: IS 2553 compliant (minimum 40 particles per 50×50mm)",
      "Bow: ≤ 0.3% overall / 0.1% edge",
      "Finish: Clear, tinted, reflective coated",
    ],
    applications: [
      "Doors and partitions",
      "Facades and curtain walls",
      "Shower enclosures",
      "Balustrades and handrails",
      "Skylights and canopies",
      "Furniture and table tops",
    ],
    accent: "bg-blue-900",
  },
  {
    id: "laminated",
    title: "Laminated Safety Glass",
    subtitle: "PVB interlayer bonded glass",
    standard: "IS 6262 / IS 16231",
    description:
      "Laminated glass consists of two or more glass panes permanently bonded together with a PVB (polyvinyl butyral) interlayer under heat and pressure in an autoclave. On impact, the glass may crack but remains bonded to the interlayer, preventing dangerous fallout of glass fragments. This makes it ideal for overhead and safety-critical applications.",
    specs: [
      "Thickness combinations: 4+4, 5+5, 6+6, 8+8, 10+10, and custom",
      "Interlayer: 0.38mm, 0.76mm, 1.14mm, 1.52mm PVB",
      "Maximum size: 2440 × 4880 mm",
      "UV transmission: <1% (blocks 99.9% UV)",
      "Sound reduction: 4+4mm achieves Rw ~36dB",
      "Toughened + Laminated combinations available",
    ],
    applications: [
      "Skylights and overhead glazing",
      "Sloped roofs and atriums",
      "Shopfronts and security glazing",
      "Acoustic partitions",
      "Vehicle glazing",
      "Museum and art display cases",
    ],
    accent: "bg-[#0a1f38]",
  },
  {
    id: "igu",
    title: "Insulated Glass Units (IGU)",
    subtitle: "Double / triple glazed sealed units",
    standard: "IS 11197",
    description:
      "Insulated glass units consist of two or more glass panes separated by a hermetically sealed air or gas-filled spacer. The sealed cavity filled with argon gas provides excellent thermal insulation, reducing heat transmission and condensation. Essential for energy-efficient buildings and green building ratings.",
    specs: [
      "Configuration: Double and triple glazed",
      "Spacer: 6mm, 9mm, 12mm, 16mm aluminium / warm-edge",
      "Gas fill: Air or argon (Ar 90% purity)",
      "U-value: From 1.1 W/m²K (double) to 0.6 W/m²K (triple with Low-E)",
      "Maximum size: 2400 × 4000 mm",
      "Desiccant: Molecular sieve, fully sealed",
    ],
    applications: [
      "Commercial curtain walls",
      "Office buildings",
      "Hotels and hospitality",
      "Green building projects (IGBC / LEED)",
      "Cold storage facilities",
      "Clean rooms",
    ],
    accent: "bg-[#0a1f38]",
  },
  
  {
    id: "frosted",
    title: "Frosted & Decorative Glass",
    subtitle: "Acid-etched and sandblasted finishes",
    standard: "Custom",
    description:
      "Frosted glass is produced by sandblasting or acid-etching the surface of clear float glass to create a translucent finish that diffuses light while providing privacy. Custom patterns, logos, and graduated finishes can be applied for architectural and interior applications.",
    specs: [
      "Process: Acid etching or sandblasting",
      "Finish: Matt, satin, or combined",
      "Custom patterns and gradients available",
      "Base glass: 4mm–12mm float or toughened",
      "Digital print option for branding",
      "One-sided or double-sided treatment",
    ],
    applications: [
      "Office partitions",
      "Conference rooms",
      "Bathroom privacy screens",
      "Doors and windows",
      "Signage and branding",
      "Retail interiors",
    ],
    accent: "bg-blue-900",
  },
];

export default function ProductsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#07192f] pt-36 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-px w-8 bg-blue-400/60" />
            <span className="text-blue-400 text-xs font-semibold tracking-widest uppercase">
              Product Catalogue
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tight leading-tight mb-6 max-w-3xl">
            Glass Products for
            <span className="block text-blue-400">Every Specification</span>
          </h1>
          <p className="text-blue-100/50 text-xl leading-relaxed max-w-2xl mb-8">
            From standard toughened glass to complex frosted units —
            manufactured to BIS standards in our Gwalior facility.
          </p>

          {/* Jump links */}
          <div className="flex flex-wrap gap-3">
            {products.map((p) => (
              <a
                key={p.id}
                href={`#${p.id}`}
                className="text-xs font-medium text-blue-300/70 hover:text-blue-300 border border-blue-800/50 hover:border-blue-600/50 px-3 py-1.5 rounded-sm transition-colors"
              >
                {p.title.split(" / ")[0]}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="space-y-0 divide-y divide-slate-100">
            {products.map((product, i) => (
              <div
                key={product.id}
                id={product.id}
                className={`py-20 scroll-mt-24 ${i % 2 === 1 ? "bg-slate-50 -mx-4 sm:-mx-6 px-4 sm:px-6" : ""}`}
              >
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-start ${i % 2 === 1 ? "lg:grid-flow-dense" : ""}`}>
                  {/* Info */}
                  <div className={i % 2 === 1 ? "lg:col-start-2" : ""}>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-xs font-bold text-blue-600 bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-sm">
                        {product.standard}
                      </span>
                      <span className="text-xs text-slate-400">{product.subtitle}</span>
                    </div>
                    <h2 className="text-3xl font-bold text-[#0f2644] mb-4">
                      {product.title}
                    </h2>
                    <p className="text-slate-500 leading-relaxed mb-8">{product.description}</p>

                    {/* Applications */}
                    <div className="mb-6">
                      <h3 className="text-xs font-bold text-[#0f2644] tracking-wider uppercase mb-3">
                        Applications
                      </h3>
                      <div className="grid grid-cols-2 gap-2">
                        {product.applications.map((app) => (
                          <div key={app} className="flex items-center gap-2 text-sm text-slate-500">
                            <Check className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                            {app}
                          </div>
                        ))}
                      </div>
                    </div>

                    <a
                      href={`https://wa.me/919876543210?text=I%20need%20a%20quote%20for%20${encodeURIComponent(product.title)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#0f2644] hover:bg-[#1a3a5c] text-white text-sm font-semibold px-6 py-3 rounded-sm transition-colors"
                    >
                      contact for {product.title.split(" ")[0]}
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>

                  {/* Specs card */}
                  <div className={`${i % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}`}>
                    <div className={`${product.accent} rounded-sm p-8`}>
                      <h3 className="text-white/90 text-xs font-bold tracking-wider uppercase mb-6 pb-3 border-b border-white/10">
                        Technical Specifications
                      </h3>
                      <ul className="space-y-3">
                        {product.specs.map((spec) => (
                          <li key={spec} className="flex items-start gap-3 text-sm text-white/60">
                            <div className="w-1.5 h-1.5 bg-blue-400/60 rounded-full shrink-0 mt-1.5" />
                            {spec}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom inquiry strip */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl font-bold text-[#0f2644] mb-3">
            Need a Custom Specification?
          </h2>
          <p className="text-slate-500 mb-8 max-w-xl mx-auto text-sm">
            We manufacture to custom dimensions, thicknesses, and processing
            combinations. Share your drawings or BOQ and we&apos;ll quote within
            24 hours.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#0f2644] hover:bg-[#1a3a5c] text-white font-semibold px-8 py-3 rounded-sm transition-colors text-sm"
            >
              Send Inquiry
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:+919876543210"
              className="inline-flex items-center gap-2 border border-slate-300 text-slate-600 hover:border-blue-300 hover:text-blue-700 font-semibold px-8 py-3 rounded-sm transition-colors text-sm"
            >
              <Phone className="w-4 h-4" />
              Call Technical Team
            </a>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
