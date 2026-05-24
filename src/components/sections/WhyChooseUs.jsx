import { Shield, Cpu, Truck, HeadphonesIcon, FlaskConical, BadgeCheck } from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "Safety First",
    description:
      "Every glass product meets or exceeds BIS standards. Our toughened and laminated glasses are tested for impact resistance, thermal stability, and load performance.",
  },
  {
    icon: Cpu,
    title: "Advanced Machinery",
    description:
      "State-of-the-art tempering furnaces, automated cutting lines, and precision edge-processing equipment ensure consistent dimensional accuracy.",
  },
  {
    icon: FlaskConical,
    title: "In-house Testing Lab",
    description:
      "Dedicated quality lab with fragmentation testing, UV weathering, and thermal shock equipment — every batch verified before dispatch.",
  },
  {
    icon: Truck,
    title: "Pan-India Delivery",
    description:
      "Specialised glass transport fleet with vibration-dampening racks. On-time delivery to construction sites, fabricators, and showrooms across India.",
  },
  {
    icon: BadgeCheck,
    title: "ISO 9001:2015 Certified",
    description:
      "Our quality management system is audited and certified. Process controls from raw material inspection through to final dispatch.",
  },
  {
    icon: HeadphonesIcon,
    title: "Technical Support",
    description:
      "Dedicated technical team to assist with glass specification, structural calculations, and site coordination for architects and consultants.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-[#07192f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-px w-8 bg-blue-400/60" />
            <span className="text-blue-400 text-xs font-semibold tracking-widest uppercase">
              Why Uniico Glass
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-4">
            Built on Precision.
            <span className="block text-blue-400">Trusted by Industry.</span>
          </h2>
          <p className="text-blue-100/50 text-lg leading-relaxed">
            From specification to delivery, every step is engineered for
            reliability — because your projects demand nothing less.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-blue-900/30">
          {reasons.map(({ icon: Icon, title, description }, i) => (
            <div
              key={title}
              className="bg-[#07192f] p-8 border-b border-r-0 lg:border-r border-blue-900/30 hover:bg-blue-900/20 transition-colors group"
            >
              <div className="w-11 h-11 bg-blue-900/60 border border-blue-700/40 rounded-sm flex items-center justify-center mb-5 group-hover:bg-blue-800/60 transition-colors">
                <Icon className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-white font-bold text-lg mb-3">{title}</h3>
              <p className="text-blue-100/50 text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
