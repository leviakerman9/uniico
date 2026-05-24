import { Shield, Award, FileCheck, CheckCircle2 } from "lucide-react";

const certifications = [
  {
    icon: Shield,
    code: "ISO 9001:2015",
    title: "Quality Management System",
    issuer: "Bureau Veritas",
    description:
      "Certified quality management system covering all production, testing, and dispatch processes.",
  },
  {
    icon: Award,
    code: "BIS CM/L",
    title: "Bureau of Indian Standards",
    issuer: "Government of India",
    description:
      "BIS license for toughened safety glass as per IS 2553:2018 and laminated glass as per IS 6262.",
  },
  {
    icon: FileCheck,
    code: "IS 2553",
    title: "Toughened Glass Standard",
    issuer: "BIS",
    description:
      "All tempered glass manufactured, tested, and marked per IS 2553 (Part 1) safety glass standards.",
  },
  {
    icon: CheckCircle2,
    code: "IS 16231",
    title: "Laminated Glass Standard",
    issuer: "BIS",
    description:
      "Laminated glass produced per IS 16231 — covering interlayer thickness, peel and penetration resistance.",
  },
];

const memberships = [
  "Glass Federation of India",
  "Gwalior Industries Association",
  "CREDAI (Associate Member)",
  "Indian Green Building Council",
];

export default function CertificationsSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left — text */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-blue-600/60" />
              <span className="text-blue-600 text-xs font-semibold tracking-widest uppercase">
                Certifications & Standards
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0f2644] tracking-tight leading-tight mb-5">
              Quality You Can
              <span className="block text-slate-400 font-medium">Verify.</span>
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed mb-8">
              Our certifications aren&apos;t just plaques on a wall. They
              represent audited, documented processes that guarantee every sheet
              of glass leaving our factory is safe, dimensionally accurate, and
              compliant with national standards.
            </p>

            {/* Memberships */}
            <div className="bg-slate-50 border border-slate-100 rounded-sm p-6">
              <h3 className="text-sm font-bold text-[#0f2644] tracking-wider uppercase mb-4">
                Industry Memberships
              </h3>
              <ul className="space-y-2.5">
                {memberships.map((m) => (
                  <li key={m} className="flex items-center gap-2 text-sm text-slate-600">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0" />
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right — cert cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {certifications.map(({ icon: Icon, code, title, issuer, description }) => (
              <div
                key={code}
                className="bg-white border border-slate-200 rounded-sm p-6 hover:border-blue-200 hover:shadow-md hover:shadow-blue-50 transition-all group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 bg-blue-50 border border-blue-100 rounded-sm flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                    <Icon className="w-5 h-5 text-blue-600" />
                  </div>
                  <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-sm border border-blue-100">
                    {code}
                  </span>
                </div>
                <h3 className="font-bold text-[#0f2644] text-sm mb-1">{title}</h3>
                <p className="text-xs text-blue-500/70 mb-3 font-medium">{issuer}</p>
                <p className="text-xs text-slate-500 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
