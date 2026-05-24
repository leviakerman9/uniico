import Link from "next/link";
import { ArrowRight, Phone, Mail, MessageSquare } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-24 bg-[#0f2644] relative overflow-hidden">
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(96,165,250,1) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,1) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="h-px w-8 bg-blue-400/60" />
          <span className="text-blue-400 text-xs font-semibold tracking-widest uppercase">
            Get in Touch
          </span>
          <div className="h-px w-8 bg-blue-400/60" />
        </div>

        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight mb-5 max-w-3xl mx-auto">
          Ready to Start Your
          <span className="block text-blue-300">Glass Project?</span>
        </h2>

        <p className="text-blue-100/50 text-lg leading-relaxed mb-12 max-w-xl mx-auto">
          Whether you need a single panel or 10,000 sqm of curtain wall glazing
          — our team is ready to quote, specify, and deliver.
        </p>

        {/* Action cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto mb-12">
          <a
            href="tel:+919876543210"
            className="flex flex-col items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-blue-400/30 rounded-sm p-6 transition-all group"
          >
            <div className="w-12 h-12 bg-blue-900/60 border border-blue-700/40 rounded-sm flex items-center justify-center group-hover:bg-blue-800/60 transition-colors">
              <Phone className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-white font-semibold text-sm">Call Us</p>
              <p className="text-blue-300/60 text-xs mt-0.5">+91 98765 43210</p>
            </div>
          </a>

          <a
            href="https://wa.me/919876543210?text=Hello%2C%20I%20need%20a%20glass%20quote."
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-3 bg-green-900/20 hover:bg-green-800/30 border border-green-700/30 hover:border-green-500/40 rounded-sm p-6 transition-all group"
          >
            <div className="w-12 h-12 bg-green-900/60 border border-green-700/40 rounded-sm flex items-center justify-center group-hover:bg-green-800/60 transition-colors">
              <MessageSquare className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-white font-semibold text-sm">WhatsApp</p>
              <p className="text-green-300/60 text-xs mt-0.5">Quick response</p>
            </div>
          </a>

          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=uniicoglassindia@gmail.com&su=Glass%20Enquiry%20-%20Uniico%20Glass"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-blue-400/30 rounded-sm p-6 transition-all group"
          >
            <div className="w-12 h-12 bg-blue-900/60 border border-blue-700/40 rounded-sm flex items-center justify-center group-hover:bg-blue-800/60 transition-colors">
              <Mail className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-white font-semibold text-sm">Email Sales</p>
              <p className="text-blue-300/60 text-xs mt-0.5">uniicoglassindia@gmail.com</p>
            </div>
          </a>
        </div>

        <Link
          href="/contact"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold px-10 py-4 rounded-sm transition-colors shadow-xl shadow-blue-900/40"
        >
          Send a Detailed Inquiry
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
