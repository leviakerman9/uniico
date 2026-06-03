const steps = [
  {
    step: "01",
    title: "Raw Material Sourcing",
    description:
      "Float glass procured from certified upstream manufacturers — Saint-Gobain, Asahi, and Guardian — with full mill certificates.",
  },
  {
    step: "02",
    title: "Precision Cutting",
    description:
      "CNC-controlled automated cutting tables ensure dimensional accuracy to ±0.5mm across standard and custom sizes.",
  },
  {
    step: "03",
    title: "Edge Processing",
    description:
      "Double-edging machines for polished, bevelled, and seamed edges. Drilled holes and cutouts machined to drawing.",
  },
  {
    step: "04",
    title: "Heat Treatment",
    description:
      "Convection tempering furnaces process glass at 620–650°C followed by controlled quenching for uniform surface compression.",
  },
  {
    step: "05",
    title: "Quality Inspection",
    description:
      "Fragmentation count test (IS 2553), bow and warp measurement, visual clarity check — every sheet before dispatch.",
  },
  {
    step: "06",
    title: "Packaging & Dispatch",
    description:
      "A-frame wooden crates with foam interleaving. Dedicated glass transport vehicles with hydraulic loading.",
  },
];

export default function ProcessSection() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-px w-8 bg-blue-600/60" />
            <span className="text-blue-600 text-xs font-semibold tracking-widest uppercase">
              Manufacturing Process
            </span>
            <div className="h-px w-8 bg-blue-600/60" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0f2644] tracking-tight leading-tight mb-4">
            From Raw Glass to
            <span className="block text-slate-500 font-medium">Finished Product</span>
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            A controlled, documented production flow that ensures every sheet
            that leaves our facility meets the highest quality standards.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line — desktop */}
          <div className="hidden lg:block absolute top-7 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-0">
            {steps.map((step, i) => (
              <div
                key={step.step}
                className="relative flex flex-col items-center lg:items-start text-center lg:text-left p-6"
              >
                {/* Number circle */}
                <div className="relative z-10 w-14 h-14 bg-white border-2 border-blue-200 rounded-full flex items-center justify-center mb-5 shadow-md shadow-blue-100">
                  <span className="text-blue-700 font-black text-sm">
                    {step.step}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-[#0f2644] mb-2 leading-snug">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA strip */}
        <div className="mt-16 bg-[#0f2644] rounded-sm p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-white font-bold text-xl mb-2">
              Want to see our facility?
            </h3>
            <p className="text-blue-200/60 text-sm">
              We welcome site visits from architects, consultants, and contractors.
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
            <a
              href="https://wa.me/917400530209?text=I%20would%20like%20to%20schedule%20a%20factory%20visit."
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
              href="tel:+917400530206"
              className="border border-blue-600/40 text-blue-200 hover:bg-blue-800/40 text-sm font-semibold px-6 py-3 rounded-sm transition-colors"
            >
              Call Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
