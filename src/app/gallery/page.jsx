import { Cpu, Layers, Sparkles } from "lucide-react";
import CTASection from "@/components/sections/CTASection";
import Image from "next/image";

export const metadata = {
  title: "Gallery",
  description:
    "Explore Uniico Glass India's manufacturing facility and premium glass products. See our factory and finished glass products.",
};

const factoryImages = [
  { src: "/images/gallery/gal1.jpeg", caption: "Uniico Glass facility" },
  { src: "/images/gallery/gal2.jpeg", caption: "Uniico Glass facility" },
  { src: "/images/gallery/gal3.jpeg", caption: "Uniico Glass facility" },
  { src: "/images/gallery/gal4.jpeg", caption: "Uniico Glass facility" },
  { src: "/images/gallery/gal5.jpeg", caption: "Uniico Glass facility" },
  { src: "/images/gallery/gal6.jpeg", caption: "Uniico Glass facility" },
];


/* ── Glass Products (unchanged) ────────────────────────────── */
const glassProducts = [
  {
    name: "Toughened / Tempered Glass",
    standard: "IS 2553:2018",
    description:
      "Heat-treated for 5× the strength of standard glass. On breakage, shatters into safe pebbles. Available clear, tinted, and reflective coated.",
    thickness: "4mm – 19mm",
    gradient: "from-[#bdd4de]/40 to-white",
    icon: Sparkles,
    highlight: "Clear • Safety • Structural",
  },
  {
    name: "Laminated Safety Glass",
    standard: "IS 16231",
    description:
      "Two glass panes bonded with PVB interlayer. Holds together on impact — ideal for skylights, shopfronts, and overhead applications.",
    thickness: "4+4mm – 10+10mm",
    gradient: "from-[#a8c8d8]/40 to-[#bdd4de]/20",
    icon: Layers,
    highlight: "Safety • Acoustic • UV Block",
  },
  {
    name: "Insulated Glass Units (DGU)",
    standard: "IS 11197",
    description:
      "Double-glazed sealed units with argon fill for thermal insulation. Reduces heat gain, cuts energy costs, and prevents condensation on facades.",
    thickness: "6+12Ar+6 to 8+16Ar+8",
    gradient: "from-[#d4e8f0]/50 to-white",
    icon: Cpu,
    highlight: "Thermal • Energy • ECBC",
  },
  {
    name: "Frosted & Decorative Glass",
    standard: "Custom",
    description:
      "Acid-etched or sandblasted finish for diffused light and privacy. Custom patterns, logos, and gradients available for interior applications.",
    thickness: "4mm – 12mm",
    gradient: "from-white/80 to-[#bdd4de]/30",
    icon: Sparkles,
    highlight: "Privacy • Interior • Custom",
  },
];

export default function GalleryPage() {
  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="bg-[#07192f] pt-36 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-px w-8 bg-[#bdd4de]/60" />
            <span className="text-[#bdd4de] text-xs font-semibold tracking-widest uppercase">
              Facility & Products
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tight leading-tight mb-6 max-w-3xl">
            Inside Uniico Glass —
            <span className="block text-[#bdd4de]">Factory & Products</span>
          </h1>
          <p className="text-white/50 text-xl leading-relaxed max-w-2xl">
            A look inside our 60,000 sqft Gwalior facility — from raw glass on
            the cutting table to finished, certified panels ready for dispatch.
          </p>
        </div>
      </section>

      {/* ── Section 1: Our Company ────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Heading only */}
          <div className="mb-14">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-[#0f2644]/50" />
              <span className="text-[#0f2644] text-xs font-semibold tracking-widest uppercase opacity-70">
                Manufacturing Facility
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0f2644] leading-tight">
              Our Company
            </h2>
            <p className="text-[#0f2644]/60 mt-3 text-lg max-w-xl">
              Built for scale, precision, and safety — our Gwalior facility processes
              over 500,000 sqm of glass annually.
            </p>
          </div>

          {/* 6 blank image cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {factoryImages.map((img) => (
            <div key={img.src} className="group rounded-lg overflow-hidden border-2 border-[#0f2644]/10 hover:border-[#0f2644]/25 transition-colors bg-white/30">
    <div className="h-56 relative">
      <Image
        src={img.src}
        alt={img.caption}
        fill
        className="object-cover group-hover:scale-105 transition-transform duration-500"
      />
    </div>
    {/* Optional caption */}
    {/* <div className="px-4 py-3 bg-white/40">
      <p className="text-xs font-semibold text-[#0f2644]/70">{img.caption}</p>
    </div> */}
  </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Section 2: Glass Products (unchanged) ─────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Header */}
          <div className="mb-14">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-[#0f2644]/40" />
              <span className="text-[#0f2644] text-xs font-semibold tracking-widest uppercase opacity-60">
                Glass Products
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0f2644] leading-tight">
              What We Manufacture
            </h2>
            <p className="text-[#0f2644]/50 mt-3 text-lg max-w-xl">
              Each product type is manufactured, tested, and dispatched with full
              BIS marking and compliance documentation.
            </p>
          </div>

          {/* Product cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {glassProducts.map((product) => {
              const Icon = product.icon;
              return (
                <div
                  key={product.name}
                  className="group border border-[#bdd4de] hover:border-[#7aafc4] hover:shadow-lg hover:shadow-[#bdd4de]/40 rounded-sm overflow-hidden transition-all duration-300"
                >
                  {/* Glass visual */}
                  <div className={`relative h-44 bg-gradient-to-br ${product.gradient} flex items-center justify-center overflow-hidden`}>
                    {/* Glass texture lines */}
                    <div className="absolute inset-0 flex flex-col justify-around opacity-20">
                      {[...Array(6)].map((_, i) => (
                        <div key={i} className="h-px bg-gradient-to-r from-transparent via-[#7aafc4] to-transparent" />
                      ))}
                    </div>
                    <div className="absolute inset-0 flex justify-around opacity-10">
                      {[...Array(8)].map((_, i) => (
                        <div key={i} className="w-px bg-gradient-to-b from-transparent via-[#7aafc4] to-transparent" />
                      ))}
                    </div>
                    {/* Centre icon */}
                    <div className="relative z-10 w-16 h-16 bg-white/30 backdrop-blur-sm border border-white/40 rounded-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-7 h-7 text-[#0f2644]/70" />
                    </div>
                    {/* Standard badge */}
                    <span className="absolute top-4 right-4 text-[10px] font-bold tracking-wider uppercase bg-[#0f2644]/80 text-[#bdd4de] px-2.5 py-1 rounded-sm">
                      {product.standard}
                    </span>
                    {/* Thickness badge */}
                    <span className="absolute bottom-4 left-4 text-xs font-medium text-[#0f2644]/70 bg-white/60 backdrop-blur-sm px-2.5 py-1 rounded-sm border border-white/40">
                      {product.thickness}
                    </span>
                  </div>
                  {/* Card body */}
                  <div className="p-6 bg-white">
                    <h3 className="font-bold text-[#0f2644] text-lg mb-2">{product.name}</h3>
                    <p className="text-[#0f2644]/55 text-sm leading-relaxed mb-4">
                      {product.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {product.highlight.split(" • ").map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-medium bg-[#bdd4de]/40 text-[#0f2644] border border-[#bdd4de] px-2.5 py-1 rounded-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Factory Visit CTA ─────────────────────────────────── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-[#0f2644] rounded-sm p-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="text-white font-bold text-2xl mb-2">
                Want to See the Facility in Person?
              </h2>
              <p className="text-[#bdd4de]/60 text-sm max-w-md">
                We welcome factory visits from architects, project managers, and
                contractors. Schedule a tour and see our machinery and quality
                processes first-hand.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href="https://wa.me/919876543210?text=I%20would%20like%20to%20schedule%20a%20factory%20visit%20to%20Uniico%20Glass."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-500 text-white text-sm font-semibold px-6 py-3 rounded-sm transition-colors flex items-center gap-2"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Schedule a Visit
              </a>
              <a
                href="tel:+919876543210"
                className="border border-blue-600/40 text-blue-200 hover:bg-blue-800/40 text-sm font-semibold px-6 py-3 rounded-sm transition-colors"
              >
                Call Us
              </a>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
