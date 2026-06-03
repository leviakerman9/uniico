import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const products = [
  {
    title: "Toughened / Tempered Glass",
    description:
      "4–19mm heat-treated glass with 5× the strength of standard glass. Ideal for facades, doors, partitions, and safety-critical applications.",
    tags: ["Safety Glass", "IS 2553"],
    accent: "from-blue-600/20 to-blue-800/10",
    number: "01",
  },
  {
    title: "Laminated Safety Glass",
    description:
      "Two or more glass layers bonded with PVB interlayer. Stays intact on impact — preferred for skylights, overhead glazing, and crime resistance.",
    tags: ["Safety", "IS 6262"],
    accent: "from-slate-600/20 to-slate-800/10",
    number: "02",
  },
  {
    title: "Insulated Glass Units",
    description:
      "Double / triple glazed sealed units with argon fill for thermal and acoustic insulation. Suitable for commercial curtain walls.",
    tags: ["Energy Efficient", "IS 11197"],
    accent: "from-blue-700/20 to-blue-900/10",
    number: "03",
  },
  
  {
    title: "Frosted & Decorative Glass",
    description:
      "Acid-etched, sandblasted or printed glass for privacy screens, office partitions, and interior design applications.",
    tags: ["Interior", "Custom"],
    accent: "from-blue-500/15 to-transparent",
    number: "04",
  },
 
];

export default function ProductsSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-blue-600/60" />
              <span className="text-blue-600 text-xs font-semibold tracking-widest uppercase">
                Product Range
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0f2644] tracking-tight leading-tight">
              Engineering Glass
              <span className="block text-slate-500 font-medium">
                for Every Application
              </span>
            </h2>
          </div>
          <Link
            href="/products"
            className="flex items-center gap-2 text-blue-600 font-semibold text-sm hover:gap-3 transition-all group shrink-0"
          >
            View All Products
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-300">
          {products.map((product, i) => (
            <div
              key={product.title}
              className="bg-white p-8 hover:bg-slate-100 transition-colors group cursor-default"
            >
              <div className="flex items-start justify-between mb-6">
                <span className="text-5xl font-black text-slate-100 leading-none select-none">
                  {product.number}
                </span>
                <ArrowRight className="w-5 h-5 text-slate-200 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
              </div>
              <h3 className="text-lg font-bold text-[#0f2644] mb-3 leading-snug">
                {product.title}
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-5">
                {product.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100 px-2.5 py-1 rounded-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="text-slate-500 text-sm mb-4">
            Need a custom specification or thickness? We manufacture to order.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-[#0f2644] hover:bg-[#1a3a5c] text-white text-sm font-semibold px-8 py-3 rounded-sm transition-colors"
          >
            Discuss Your Requirements
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
