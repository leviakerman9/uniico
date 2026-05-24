import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "Uniico Glass delivered 4,000 sqm of structural glazing panels for our high-rise project in Bhopal with zero defects and ahead of schedule. Their technical team was exceptional during the specification phase.",
    name: "Rajesh Sharma",
    title: "Project Director",
    company: "Skyline Constructions Pvt Ltd",
    location: "Bhopal, MP",
  },
  {
    quote:
      "As an architect, I specify glass for critical applications. Uniico consistently provides the compliance documentation, test reports, and technical support that my structural consultants require. Reliable.",
    name: "Priya Mehta",
    title: "Principal Architect",
    company: "Studio Meridian",
    location: "Indore, MP",
  },
  {
    quote:
      "We have been sourcing toughened glass from Uniico for five years. Quality is consistent, pricing is competitive, and their on-site delivery coordination saves us significant logistical headaches.",
    name: "Amit Verma",
    title: "Procurement Manager",
    company: "National Infra Developers",
    location: "Delhi",
  },
  {
    quote:
      "The laminated glass panels for our airport terminal project met all the special specification requirements including post-breakage performance. Uniico handled it with professionalism.",
    name: "Suresh Nair",
    title: "Site Engineer",
    company: "MPT Infrastructure",
    location: "Gwalior, MP",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-px w-8 bg-blue-400/60" />
            <span className="text-blue-400 text-xs font-semibold tracking-widest uppercase">
              Client Testimonials
            </span>
            <div className="h-px w-8 bg-blue-400/60" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-4">
            What Our Clients Say
          </h2>
          <p className="text-slate-400 text-lg">
            Trusted by architects, builders, and contractors for over two decades.
          </p>
        </div>

        {/* Testimonial grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-slate-800/50 border border-slate-700/50 rounded-sm p-8 hover:bg-slate-800/80 hover:border-blue-800/50 transition-all"
            >
              <Quote className="w-8 h-8 text-blue-700/50 mb-5" />
              <p className="text-slate-300 text-sm leading-relaxed mb-6 italic">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-4 pt-4 border-t border-slate-700/50">
                <div className="w-10 h-10 bg-blue-900/60 border border-blue-700/40 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-blue-300 font-bold text-sm">
                    {t.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-slate-400 text-xs">{t.title}, {t.company}</p>
                  <p className="text-blue-400/60 text-xs">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
