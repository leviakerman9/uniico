import Link from "next/link";
import { ArrowRight, MapPin, Calendar, Users, Target, Eye } from "lucide-react";
import CTASection from "@/components/sections/CTASection";

export const metadata = {
  title: "About Us",
  description:
    "Learn about Uniico Glass India Pvt Ltd — a premier glass manufacturer in Gwalior, Madhya Pradesh with 20+ years of industry experience delivering precision glass solutions.",
};

const milestones = [
  { year: "2005", event: "Founded in Gwalior, MP. Started with basic glass cutting and processing." },
  { year: "2008", event: "Installed first tempering furnace. Began manufacturing toughened glass." },
  { year: "2012", event: "Achieved ISO 9001:2008 certification. Expanded to 30,000 sqft facility." },
  { year: "2015", event: "Launched laminated glass production line. Added structural glazing capability." },
  { year: "2018", event: "Upgraded to ISO 9001:2015. Received BIS license for toughened glass (IS 2553)." },
  { year: "2021", event: "Expanded to 60,000 sqft. Installed second tempering furnace." },
  { year: "2024", event: "Crossed 1,200+ projects delivered. Pan-India supply network established." },
];

const leadership = [
  {
    name: "Harendra Rajawat",
    title: "Managing",
    bio: "35 years in glass and construction industry. Founded Uniico Glass with a vision to bring international quality standards to Central India.",
  },
  {
    name: "Prathmesh sir",
    title: "Director",
    bio: "20+ years of manufacturing expertise. Oversees production quality, machinery upgrades, and ISO compliance.",
  },
  {
    name: "xyz",
    title: "Head of Technical Sales",
    bio: "Architect by training, 15 years in architectural glass specification. Leads technical consulting for large project clients.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#07192f] pt-36 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-px w-8 bg-blue-400/60" />
            <span className="text-blue-400 text-xs font-semibold tracking-widest uppercase">
              About the Company
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tight leading-tight mb-6 max-w-3xl">
            Two Decades of Glass
            <span className="block text-blue-400">Manufacturing Excellence</span>
          </h1>
          <p className="text-blue-100/50 text-xl leading-relaxed max-w-2xl">
            Established in 2005 in Gwalior, Madhya Pradesh, Uniico Glass India
            Pvt Ltd has grown from a regional glass processor to one of Central
            India&apos;s most trusted glass manufacturers.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            <div>
              <h2 className="text-3xl font-bold text-[#0f2644] mb-6">Our Story</h2>
              <div className="space-y-4 text-slate-500 leading-relaxed text-[15px]">
                <p>
                  Uniico Glass was founded in 2005 by xyz  with a clear
                  vision: to bring precision glass manufacturing standards to
                  Central India and reduce the dependency of local builders and
                  architects on distant suppliers from Gujarat or Maharashtra.
                </p>
                <p>
                  Starting with basic glass cutting and processing in a 10,000
                  sqft facility in Gwalior&apos;s industrial area, the company
                  grew steadily — investing in tempering furnaces, edge processing
                  equipment, and quality testing labs as the business scaled.
                </p>
                <p>
                  Today, with a 60,000 sqft manufacturing campus, two tempering
                  furnaces, an in-house lamination plant, and a dedicated testing
                  lab — Uniico Glass supplies architects, contractors, glazing
                  companies, and infrastructure projects across Madhya Pradesh,
                  Rajasthan, Uttar Pradesh, and beyond.
                </p>
                <p>
                  Our ISO 9001:2015 certification and BIS license reflect our
                  commitment to documented, audited quality — not just
                  aspirational claims.
                </p>
              </div>
            </div>

            {/* Vision Mission */}
            <div className="space-y-6">
              <div className="bg-[#07192f] rounded-sm p-8">
                <div className="flex items-center gap-3 mb-4">
                  <Target className="w-5 h-5 text-blue-400" />
                  <h3 className="text-white font-bold text-lg">Our Mission</h3>
                </div>
                <p className="text-blue-100/60 leading-relaxed text-sm">
                  To manufacture and deliver precision-engineered glass products
                  that meet the highest safety and quality standards, enabling
                  architects and builders to design and construct confidently.
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-sm p-8">
                <div className="flex items-center gap-3 mb-4">
                  <Eye className="w-5 h-5 text-blue-600" />
                  <h3 className="text-[#0f2644] font-bold text-lg">Our Vision</h3>
                </div>
                <p className="text-slate-500 leading-relaxed text-sm">
                  To be the most trusted glass manufacturer in Central India —
                  known for technical competence, reliability of supply, and an
                  unwavering commitment to glass safety.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "60,000", label: "sqft Manufacturing" },
                  { value: "120+", label: "Employees" },
                  { value: "2", label: "Tempering Furnaces" },
                  { value: "8", label: "States Served" },
                ].map(({ value, label }) => (
                  <div
                    key={label}
                    className="border border-slate-200 rounded-sm p-5 text-center hover:border-blue-200 transition-colors"
                  >
                    <div className="text-2xl font-black text-[#0f2644] mb-1">{value}</div>
                    <div className="text-xs text-slate-500">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="h-px w-8 bg-blue-600/60" />
              <span className="text-blue-600 text-xs font-semibold tracking-widest uppercase">
                Company Timeline
              </span>
              <div className="h-px w-8 bg-blue-600/60" />
            </div>
            <h2 className="text-3xl font-bold text-[#0f2644]">Milestones</h2>
          </div>

          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-16 sm:left-1/2 top-0 bottom-0 w-px bg-blue-100" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <div
                  key={m.year}
                  className={`flex gap-8 items-start ${i % 2 === 0 ? "" : "sm:flex-row-reverse"}`}
                >
                  <div className="w-14 text-right sm:w-auto sm:flex-1 shrink-0">
                    <span className={`text-sm font-bold text-blue-600 ${i % 2 !== 0 ? "sm:text-left" : "sm:text-right"} block`}>
                      {m.year}
                    </span>
                  </div>
                  <div className="relative z-10 w-4 h-4 mt-0.5 bg-blue-600 rounded-full shrink-0 border-2 border-white shadow-sm shadow-blue-200" />
                  <div className="flex-1">
                    <div className="bg-white border border-slate-100 rounded-sm p-4 shadow-sm">
                      <p className="text-sm text-slate-600 leading-relaxed">{m.event}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="h-px w-8 bg-blue-600/60" />
              <span className="text-blue-600 text-xs font-semibold tracking-widest uppercase">
                Leadership Team
              </span>
              <div className="h-px w-8 bg-blue-600/60" />
            </div>
            <h2 className="text-3xl font-bold text-[#0f2644]">The People Behind Uniico</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leadership.map((person) => (
              <div
                key={person.name}
                className="border border-slate-200 rounded-sm p-8 hover:border-blue-200 hover:shadow-md hover:shadow-blue-50 transition-all"
              >
                <div className="w-16 h-16 bg-[#0f2644] rounded-sm flex items-center justify-center mb-5">
                  <span className="text-blue-300 font-black text-xl">
                    {person.name.charAt(0)}
                  </span>
                </div>
                <h3 className="font-bold text-[#0f2644] text-lg mb-1">{person.name}</h3>
                <p className="text-blue-600 text-sm font-medium mb-4">{person.title}</p>
                <p className="text-slate-500 text-sm leading-relaxed">{person.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-16 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-start gap-4">
              <MapPin className="w-6 h-6 text-blue-400 shrink-0 mt-1" />
              <div>
                <h3 className="text-white font-bold text-lg mb-2">Manufacturing Facility</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Plot No. 45, Phase II Industrial Area<br />
                  Gwalior — 474 001, Madhya Pradesh, India<br />
                  <span className="text-blue-400/70">CIN: U26109MP2005PTC012345</span>
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <a
                href="https://maps.google.com/?q=Gwalior+Industrial+Area"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-6 py-3 rounded-sm transition-colors flex items-center gap-2"
              >
                Get Directions
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/contact"
                className="border border-blue-600/40 text-blue-200 hover:bg-blue-900/40 text-sm font-semibold px-6 py-3 rounded-sm transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
