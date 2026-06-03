import Image from "next/image";


const partners = [
  { name: "Saint-Gobain", logo: "/images/partners/saintgobin.jpeg" },
  { name: "Asahi India Glass", logo: "/images/partners/ais.jpeg" },
  { name: "Sisecam", logo: "/images/partners/siscam.jpeg" },
  { name: "Goldplus", logo: "/images/partners/goldplus.jpeg" },
  { name: "Gopal Glass", logo: "/images/partners/gopalplus.jpeg" },
];


/* Duplicate for seamless infinite loop */
const items = [...partners, ...partners];

export default function PartnersSlider() {
  return (
    <section className="py-14 bg-white border-y border-[#bdd4de]/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8">
        <div className="flex items-center gap-3">
          <div className="h-px w-8 bg-[#0f2644]/30" />
          <span className="text-[#0f2644]/50 text-xs font-semibold tracking-widest uppercase">
            Trusted Partners & Suppliers
          </span>
          <div className="h-px flex-1 bg-[#bdd4de]/60" />
        </div>
      </div>

      {/* Slider track */}
      <div className="relative">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div
          className="flex gap-5"
          style={{
            width: "max-content",
            animation: "marquee 28s linear infinite",
          }}
        >
          {items.map((partner, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-between w-40 shrink-0 border border-[#bdd4de]/60 hover:border-[#7aafc4] rounded-sm bg-white hover:shadow-md hover:shadow-[#bdd4de]/30 transition-all duration-300 group cursor-default overflow-hidden"
            >
              {/* Logo area */}
              <div className="w-full h-24 bg-[#bdd4de]/15 group-hover:bg-[#bdd4de]/25 transition-colors flex items-center justify-center">
                <Image
                src={partner.logo}
                alt={partner.name}
                width={120}
                height={60}
                className="object-contain w-full h-full"/>
              </div>

              {/* Caption */}
              <div className="w-full px-3 py-3 border-t border-[#bdd4de]/40 text-center">
                <p className="text-xs font-bold text-[#0f2644] leading-tight truncate">
                  {partner.name}
                </p>
                <p className="text-[10px] text-[#0f2644]/45 mt-0.5 truncate">
                  {partner.sub}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
