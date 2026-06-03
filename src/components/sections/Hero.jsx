"use client";

import Link from "next/link";
import { ArrowRight, Phone, ChevronDown, Shield, Award, Factory, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const trustBadges = [
  { icon: Shield, label: "ISO 9001:2015" },
  { icon: Award, label: "BIS Certified" },
  { icon: Factory, label: "20+ Years Experience" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col bg-[#D1E5EF] overflow-hidden">
      {/* Background geometric pattern */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Subtle grid overlay — dark on light bg */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(15,38,68,1) 1px, transparent 1px), linear-gradient(90deg, rgba(15,38,68,1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Diagonal light accent */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-white/20 via-transparent to-transparent" />

        {/* Bottom fade into white sections */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#bdd4de] to-transparent" />

        {/* Soft glow orbs */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#7aafc4]/25 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-1/5 w-80 h-80 bg-[#5a96b0]/20 rounded-full blur-3xl" />

        {/* Glass panel visual — right side */}
        <div className="absolute right-0 top-0 h-full w-2/5 hidden xl:block">
          <div className="absolute right-16 top-24 w-72 h-[520px] border border-[#0f2644]/30 bg-[#7aafc4]/20 rounded-sm backdrop-blur-sm shadow-xl shadow-[#0f2644]/10">
            <div className="absolute inset-0 rounded-sm overflow-hidden">
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(90deg, transparent 25%, rgba(15,38,68,0.07) 50%, transparent 75%)",
                  backgroundSize: "200% auto",
                  animation: "shimmer 3s linear infinite",
                }}
              />
            </div>
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#0f2644]/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#0f2644]/25 to-transparent" />
            <div className="absolute left-8 top-8 right-8 bottom-8 border border-[#0f2644]/20 rounded-sm" />
          </div>
          <div className="absolute right-0 top-32 w-52 h-80 border border-[#0f2644]/20 bg-[#7aafc4]/12 rounded-sm">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#0f2644]/30 to-transparent" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex items-center max-w-7xl mx-auto w-full px-4 sm:px-6 pt-32 pb-20">
        <div className="max-w-2xl">
          {/* Tag */}
          <div className="flex items-center gap-2 mb-8 animate-fade-in">
            <div className="h-px w-8 bg-[#0f2644]/50" />
            <span className="text-[#0f2644] text-xs font-semibold tracking-widest uppercase opacity-70">
              Industrial Glass Manufacturing
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-[#0f2644] leading-[1.05] tracking-tight mb-6 animate-fade-in-up">
            Precision Glass
            <span className="block text-[#0f2644]"> for Every</span>
            <span className="block text-[#0f2644]">
              Structure.
            </span>
          </h1>

          <p className="text-lg text-[#0f2644]/65 leading-relaxed mb-10 max-w-xl animate-fade-in-up delay-200">
            Uniico Glass India is a BIS-certified glass manufacturer based in
            Gwalior, delivering toughened, laminated, structural, and
            architectural glass solutions to architects, builders, and
            contractors across India.
          </p>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-3 mb-10 animate-fade-in-up delay-300">
            {trustBadges.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-1.5 bg-white/50 border border-[#0f2644]/20 px-3 py-1.5 rounded-sm text-xs text-[#0f2644]/80 backdrop-blur-sm"
              >
                <Icon className="w-3.5 h-3.5 text-blue-700" />
                {label}
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 animate-fade-in-up delay-400">
            <Button
              asChild
              size="lg"
              className="bg-[#0f2644] hover:bg-[#1a3a5c] text-white rounded-sm font-semibold tracking-wide px-8 h-12 shadow-lg shadow-[#0f2644]/30"
            >
              <Link href="/contact" className="flex item-center">
                Request a Quote
                <ArrowRight className="ml-2 w-4 h-4 shrink-0" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-[#0f2644]/40 text-[#0f2644] bg-white/30 hover:bg-white/50 hover:border-[#0f2644]/60 rounded-sm font-semibold h-12 px-8 backdrop-blur-sm"
            >
              <Link href="/products">View Products</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="ghost"
              className="text-[#0f2644]/80 hover:text-[#0f2644] hover:bg-white/30 rounded-sm h-12 px-6"
            >
              <a
                href="https://maps.app.goo.gl/RqjRRkAPMHZ4dZFJ8"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center"
              >
                <MapPin className="w-4 h-4 mr-2 shrink-0" />
                Get Directions
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="ghost"
              className="text-[#0f2644]/80 hover:text-[#0f2644] hover:bg-white/30 rounded-sm h-12 px-6"
            >
              <a href="tel:+919876543210" className="flex items-center">
                <Phone className="w-4 h-4 mr-2" />
                +91 98765 43210
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div className="relative z-10 border-t border-[#0f2644]/15 bg-[#0f2644]/10 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x divide-[#0f2644]/15">
            {[
              { value: "20+", label: "Years in Industry" },
              { value: "1,200+", label: "Projects Delivered" },
              { value: "500+", label: "Happy Clients" },
              { value: "15+", label: "Product Variants" },
            ].map(({ value, label }) => (
              <div key={label} className="text-center md:px-8">
                <div className="text-3xl font-bold text-[#0f2644] mb-1">
                  {value}
                </div>
                <div className="text-xs text-[#0f2644]/50 tracking-wide">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#0f2644]/40 animate-bounce hidden md:flex flex-col items-center gap-1">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-4 h-4" />
      </div>
    </section>
  );
}
