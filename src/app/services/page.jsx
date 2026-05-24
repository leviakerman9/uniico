import Link from "next/link";
import { ArrowRight, Check, Phone, Ruler, Truck, Wrench, FileText, Microscope, HeadphonesIcon } from "lucide-react";
import CTASection from "@/components/sections/CTASection";

export const metadata = {
  title: "Services",
  description:
    "Glass processing, structural glazing consultation, site measurement, installation support, and pan-India delivery services by Uniico Glass India Pvt Ltd.",
};

const services = [
  {
    icon: Ruler,
    title: "Glass Processing & Cutting",
    description:
      "CNC-controlled automated cutting tables for dimensional accuracy to ±0.5mm. Edge processing (polished, bevelled, seamed, ogee), hole drilling, notching, and corner rounding to drawing.",
    features: [
      "Maximum sheet: 3000 × 6000 mm",
      "Tolerances: ±0.5mm linear, ±1mm diagonal",
      "Polished, seamed, and bevelled edges",
      "Hole drilling from Ø6mm to Ø50mm",
      "CNC cutouts and L-shapes",
      "Express 24-hour processing on stock sizes",
    ],
    cta: "Request Processing",
  },
  {
    icon: Wrench,
    title: "Structural Glazing Consultancy",
    description:
      "Technical consultation for architects and structural engineers on glass selection, thickness design, and system compatibility. We provide load calculations, wind pressure data, and U-value analysis reports.",
    features: [
      "Glass type and thickness recommendation",
      "Wind load and dead load calculations",
      "U-value and solar factor analysis",
      "System compatibility review (SSG, spider, DGU)",
      "Specification writing assistance",
      "Compliance mapping to NBC 2016",
    ],
    cta: "Consult Our Engineers",
  },
  {
    icon: FileText,
    title: "Project Documentation",
    description:
      "Complete compliance documentation package — mill certificates, test reports, BIS license copies, IS standard compliance statements, and installation guidelines for site engineers.",
    features: [
      "Mill certificates (origin and composition)",
      "Fragmentation test reports (IS 2553)",
      "BIS license and marking documentation",
      "NABL-accredited test report support",
      "As-built measurement drawings",
      "QC sign-off per dispatch batch",
    ],
    cta: "Request Documentation",
  },
  {
    icon: Ruler,
    title: "Site Measurement & Survey",
    description:
      "Our technical team visits your site in Gwalior and nearby regions to carry out precise measurements, check for structural condition, and plan glazing sequences for large projects.",
    features: [
      "Site visit within 48 hours (Gwalior region)",
      "Laser measurement for complex shapes",
      "Opening condition assessment",
      "Glazing sequence planning",
      "Shop drawing review",
      "Pre-installation checklist",
    ],
    cta: "Book Site Visit",
  },
  {
    icon: Truck,
    title: "Pan-India Delivery",
    description:
      "Dedicated glass transport fleet with vibration-dampening A-frame racks. Scheduled deliveries to construction sites, fabricator workshops, and showrooms across India. GPS-tracked vehicles.",
    features: [
      "Dedicated glass transport vehicles",
      "A-frame racks with foam interleaving",
      "GPS-tracked shipments",
      "Delivery confirmation on arrival",
      "Weekend delivery options",
      "Statewide coverage: MP, UP, Rajasthan, Delhi",
    ],
    cta: "Check Delivery",
  },
  {
    icon: HeadphonesIcon,
    title: "After-Sales Technical Support",
    description:
      "Our technical helpdesk assists glazing contractors, architects, and builders throughout the project lifecycle — from specification to handover. Available 6 days a week.",
    features: [
      "Dedicated technical helpline",
      "Glazing system troubleshooting",
      "Sealant and system compatibility",
      "Replacement glass supply",
      "Contractor training sessions",
      "Email technical support",
    ],
    cta: "Call Technical Helpline",
  },
];

const processFlow = [
  { step: "01", title: "Enquiry", desc: "Share your requirements via call, WhatsApp, or email." },
  { step: "02", title: "Quotation", desc: "Receive detailed quotation within 4 business hours." },
  { step: "03", title: "Order Confirmation", desc: "Confirm order with 50% advance and finalized drawings." },
  { step: "04", title: "Production", desc: "Manufacturing with quality checks at every stage." },
  { step: "05", title: "Inspection", desc: "Pre-dispatch inspection. Test reports issued." },
  { step: "06", title: "Delivery", desc: "Packed and dispatched with GPS-tracked transport." },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#07192f] pt-36 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-px w-8 bg-blue-400/60" />
            <span className="text-blue-400 text-xs font-semibold tracking-widest uppercase">
              Our Services
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tight leading-tight mb-6 max-w-3xl">
            End-to-End Glass
            <span className="block text-blue-400">Solutions & Support</span>
          </h1>
          <p className="text-blue-100/50 text-xl leading-relaxed max-w-2xl">
            From initial glass specification through to delivery and after-sales
            support — Uniico Glass is your single-partner for all glass project
            needs.
          </p>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map(({ icon: Icon, title, description, features, cta }, i) => (
              <div
                key={title}
                className="border border-slate-200 rounded-sm hover:border-blue-200 hover:shadow-lg hover:shadow-blue-50 transition-all group"
              >
                <div className="p-8">
                  <div className="w-12 h-12 bg-[#0f2644] rounded-sm flex items-center justify-center mb-6 group-hover:bg-blue-800 transition-colors">
                    <Icon className="w-5 h-5 text-blue-400" />
                  </div>
                  <h2 className="text-xl font-bold text-[#0f2644] mb-3">{title}</h2>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6">{description}</p>
                  <ul className="space-y-2 mb-6">
                    {features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-slate-500">
                        <Check className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="px-8 pb-8">
                  <a
                    href={`https://wa.me/919876543210?text=I%20need%20help%20with%3A%20${encodeURIComponent(title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-blue-600 font-semibold text-sm hover:gap-3 transition-all group/link"
                  >
                    {cta}
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process flow */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-[#0f2644] mb-3">How We Work</h2>
            <p className="text-slate-500">A simple, transparent process from first enquiry to delivery.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {processFlow.map(({ step, title, desc }) => (
              <div key={step} className="text-center">
                <div className="w-12 h-12 bg-[#0f2644] rounded-sm flex items-center justify-center mx-auto mb-4">
                  <span className="text-blue-300 font-black text-xs">{step}</span>
                </div>
                <h3 className="text-sm font-bold text-[#0f2644] mb-1">{title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact strip */}
      <section className="py-16 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="text-2xl font-bold text-[#0f2644] mb-2">
                Have a Project in Mind?
              </h2>
              <p className="text-slate-500 text-sm max-w-md">
                Our technical team responds to all enquiries within 4 business hours.
                Share your BOQ or drawings and get a detailed quote.
              </p>
            </div>
            <div className="flex gap-3 shrink-0">
              <Link
                href="/contact"
                className="bg-[#0f2644] hover:bg-[#1a3a5c] text-white text-sm font-semibold px-8 py-3 rounded-sm transition-colors flex items-center gap-2"
              >
                Send Enquiry
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="tel:+919876543210"
                className="border border-slate-300 text-slate-600 hover:border-blue-300 hover:text-blue-700 text-sm font-semibold px-6 py-3 rounded-sm transition-colors flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                +91 98765 43210
              </a>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
