import Link from "next/link";
import { ArrowRight, MapPin, Building2, Calendar } from "lucide-react";
import CTASection from "@/components/sections/CTASection";

export const metadata = {
  title: "Projects",
  description:
    "Completed glass projects by Uniico Glass India — commercial buildings, hospitals, hotels, educational institutions, and infrastructure across Central India.",
};

const categories = ["All", "Commercial", "Hospitality", "Healthcare", "Institutional", "Infrastructure"];

const projects = [
  {
    title: "Skyline Corporate Tower",
    location: "Bhopal, MP",
    category: "Commercial",
    type: "Structural Glazing Facade",
    area: "4,200 sqm",
    year: "2023",
    glass: "6mm Reflective Toughened + Structural Silicone Glazing",
    description:
      "Full curtain wall glazing for a 22-floor commercial tower. Supplied and coordinated 4,200 sqm of reflective toughened glass panels in Greyer finish with SSG system documentation.",
    highlight: true,
  },
  {
    title: "MP High Court Annexe",
    location: "Gwalior, MP",
    category: "Institutional",
    type: "Facade & Interior Glazing",
    area: "1,800 sqm",
    year: "2023",
    glass: "8mm Clear Toughened + 6.6mm Laminated Glass",
    description:
      "Facade glazing, interior partitions, and courtroom visual screens. Supplied IS 2553 certified toughened glass with full documentation for government compliance.",
    highlight: false,
  },
  {
    title: "Radisson Blu Hotel, Agra",
    location: "Agra, UP",
    category: "Hospitality",
    type: "IGU & Structural Glazing",
    area: "3,100 sqm",
    year: "2022",
    glass: "6+12Ar+6 Double Glazed Units (Low-E)",
    description:
      "Insulated glass units for the entire hotel envelope to meet ECBC energy compliance. Supplied with U-value certificates and argon fill verification.",
    highlight: false,
  },
  {
    title: "AIIMS Bhopal Expansion",
    location: "Bhopal, MP",
    category: "Healthcare",
    type: "Safety Glass Throughout",
    area: "2,400 sqm",
    year: "2022",
    glass: "6.6mm Laminated + 8mm Toughened (BIS marked)",
    description:
      "Safety glass specification for OPD, ICU, and corridor partitions. Full BIS marking and IS 2553 documentation provided for statutory compliance.",
    highlight: true,
  },
  {
    title: "IIM Indore Academic Block",
    location: "Indore, MP",
    category: "Institutional",
    type: "Structural & IGU Glazing",
    area: "5,600 sqm",
    year: "2021",
    glass: "Spider point-fixed 10mm toughened + 8+12+8 IGU",
    description:
      "Academic building glazing including point-fixed atrium facade, office block curtain wall IGUs, and double-height glass entrance lobby.",
    highlight: true,
  },
  {
    title: "Jhansi Railway Station Modernisation",
    location: "Jhansi, UP",
    category: "Infrastructure",
    type: "Station Canopy & Facade",
    area: "2,900 sqm",
    year: "2021",
    glass: "10mm Clear Toughened + 6.4mm Laminated Skylights",
    description:
      "Glass canopies, wind screens, and station entrance facades as part of RRDA modernisation program. Impact-resistant and wind-load compliant specification.",
    highlight: false,
  },
  {
    title: "Marriott Courtyard, Gwalior",
    location: "Gwalior, MP",
    category: "Hospitality",
    type: "Complete Hotel Glazing",
    area: "1,600 sqm",
    year: "2020",
    glass: "8+12Ar+8 IGU + 6mm Reflective Toughened",
    description:
      "Complete glazing package including thermal DGU for rooms, reflective facade for amenity floors, and frameless glass balustrades for pool deck.",
    highlight: false,
  },
  {
    title: "Gwalior Smart City Commercial Hub",
    location: "Gwalior, MP",
    category: "Commercial",
    type: "Mixed-use Development",
    area: "3,800 sqm",
    year: "2020",
    glass: "6mm Solar Control + Laminated Glass Skylight",
    description:
      "Smart city project featuring solar control glass facades, glass skylights over retail atrium, and toughened safety glass throughout retail levels.",
    highlight: false,
  },
  {
    title: "Scindia School Science Complex",
    location: "Gwalior, MP",
    category: "Institutional",
    type: "Educational Facility Glazing",
    area: "900 sqm",
    year: "2024",
    glass: "6mm Toughened + Frosted Privacy Screens",
    description:
      "Science laboratories, library atriums, and staff office partitions. Frosted glass screens, toughened safety glass, and structural glazing for the new building.",
    highlight: false,
  },
];

export default function ProjectsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#07192f] pt-36 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-px w-8 bg-blue-400/60" />
            <span className="text-blue-400 text-xs font-semibold tracking-widest uppercase">
              Our Projects
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tight leading-tight mb-6 max-w-3xl">
            1,200+ Projects.
            <span className="block text-blue-400">Counted, Not Claimed.</span>
          </h1>
          <p className="text-blue-100/50 text-xl leading-relaxed max-w-2xl mb-8">
            From government infrastructure to five-star hospitality — our glass
            is part of structures built to last. Here are a few projects we are
            proud to have been part of.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "1,200+", label: "Projects Delivered" },
              { value: "50+", label: "Cities Served" },
              { value: "500,000+", label: "sqm of Glass Installed" },
              { value: "8", label: "States Covered" },
            ].map(({ value, label }) => (
              <div key={label} className="border border-blue-900/40 rounded-sm p-5">
                <div className="text-3xl font-black text-blue-300 mb-1">{value}</div>
                <div className="text-xs text-blue-100/50">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Highlight projects */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-10">
              <div className="h-px w-8 bg-blue-600/60" />
              <span className="text-blue-600 text-xs font-semibold tracking-widest uppercase">
                Landmark Projects
              </span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {projects.filter((p) => p.highlight).map((project) => (
                <div
                  key={project.title}
                  className="bg-[#07192f] rounded-sm p-8 hover:bg-[#0a1f38] transition-colors group"
                >
                  <div className="flex items-start justify-between mb-6">
                    <span className="text-xs font-semibold text-blue-400 bg-blue-900/50 border border-blue-800/50 px-2.5 py-1 rounded-sm">
                      {project.category}
                    </span>
                    <span className="text-xs text-blue-100/40 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {project.year}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-white mb-2">{project.title}</h2>
                  <div className="flex items-center gap-1 text-blue-300/50 text-xs mb-1">
                    <MapPin className="w-3 h-3" />
                    {project.location}
                  </div>
                  <div className="flex items-center gap-1 text-blue-300/50 text-xs mb-5">
                    <Building2 className="w-3 h-3" />
                    {project.type} &bull; {project.area}
                  </div>
                  <p className="text-blue-100/50 text-sm leading-relaxed mb-5">
                    {project.description}
                  </p>
                  <div className="bg-blue-900/30 border border-blue-800/30 rounded-sm px-4 py-3">
                    <p className="text-xs text-blue-300/70">
                      <span className="font-semibold text-blue-300">Glass Used: </span>
                      {project.glass}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* All projects list */}
          <div>
            <div className="flex items-center gap-2 mb-8">
              <div className="h-px w-8 bg-blue-600/60" />
              <span className="text-blue-600 text-xs font-semibold tracking-widest uppercase">
                More Projects
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-100">
              {projects.filter((p) => !p.highlight).map((project) => (
                <div
                  key={project.title}
                  className="bg-white p-6 hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-medium text-blue-700 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-sm">
                      {project.category}
                    </span>
                    <span className="text-xs text-slate-400">{project.year}</span>
                  </div>
                  <h3 className="font-bold text-[#0f2644] text-base mb-1">{project.title}</h3>
                  <div className="flex items-center gap-1 text-slate-400 text-xs mb-1">
                    <MapPin className="w-3 h-3" />
                    {project.location}
                  </div>
                  <p className="text-xs text-slate-500 mt-1 mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="text-xs text-slate-400 border-t border-slate-100 pt-3 flex justify-between">
                    <span>{project.area}</span>
                    <span className="text-blue-600/70">{project.type}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sectors served */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl font-bold text-[#0f2644] mb-10">Sectors We Serve</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Commercial Office Buildings",
              "Five-Star Hotels",
              "Government Buildings",
              "Healthcare Facilities",
              "Educational Institutions",
              "Railway & Airport Infrastructure",
              "IT Parks",
              "Retail & Shopping Malls",
              "Residential High-Rise",
              "Industrial Facilities",
            ].map((sector) => (
              <span
                key={sector}
                className="text-sm text-slate-600 border border-slate-200 px-4 py-2 rounded-sm hover:border-blue-200 hover:text-blue-700 transition-colors"
              >
                {sector}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
