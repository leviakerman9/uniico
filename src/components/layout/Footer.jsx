import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  ExternalLink,
  ArrowRight,
  Shield,
  Factory,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";

const products = [
  "Toughened / Tempered Glass",
  "Laminated Safety Glass",
  "Insulated Glass Units (IGU)",
  "Frosted & Decorative Glass",
];

const services = [
  "Glass Processing & Cutting",
  "Structural Glazing",
  "Architectural Consultancy",
  "Site Measurement & Survey",
  "Installation Support",
  "Quality Inspection",
];

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  const currentYear = 2025;

  return (
    <footer className="bg-[#071524] text-blue-100/80 border-t border-blue-900/40">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-blue-500/20 border border-blue-400/30 rounded flex items-center justify-center">
                <span className="text-blue-300 font-bold text-sm">UG</span>
              </div>
              <div>
                <div className="text-white font-bold text-sm tracking-wide">
                  UNIICO GLASS
                </div>
                <div className="text-blue-400/60 text-[10px] tracking-widest uppercase">
                  India Pvt Ltd
                </div>
              </div>
            </div>
            <p className="text-sm text-blue-100/60 leading-relaxed mb-6">
              A premier glass manufacturing and processing company headquartered
              in Gwalior, MP. Delivering precision-engineered glass solutions to
              architects, builders, and contractors across India since 2005.
            </p>

            {/* Certifications */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs text-blue-300/70">
                <Shield className="w-3.5 h-3.5 text-blue-400" />
                ISO 9001:2015 Certified
              </div>
              <div className="flex items-center gap-2 text-xs text-blue-300/70">
                <Factory className="w-3.5 h-3.5 text-blue-400" />
                BIS Marked Products
              </div>
              <div className="flex items-center gap-2 text-xs text-blue-300/70">
                <Shield className="w-3.5 h-3.5 text-blue-400" />
                IS 2553 / IS 16231 Compliant
              </div>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-5 pb-2 border-b border-blue-800/50">
              Our Products
            </h3>
            <ul className="space-y-2.5">
              {products.map((product) => (
                <li key={product}>
                  <Link
                    href="/products"
                    className="flex items-center gap-2 text-sm text-blue-100/60 hover:text-blue-300 transition-colors group"
                  >
                    <ArrowRight className="w-3 h-3 text-blue-500/50 group-hover:text-blue-400 transition-colors" />
                    {product}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services & Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-5 pb-2 border-b border-blue-800/50">
              Services
            </h3>
            <ul className="space-y-2.5 mb-8">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    href="/services"
                    className="flex items-center gap-2 text-sm text-blue-100/60 hover:text-blue-300 transition-colors group"
                  >
                    <ArrowRight className="w-3 h-3 text-blue-500/50 group-hover:text-blue-400 transition-colors" />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-4 pb-2 border-b border-blue-800/50">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 gap-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-blue-100/60 hover:text-blue-300 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-5 pb-2 border-b border-blue-800/50">
              Contact Us
            </h3>
            <div className="space-y-4">
              <div className="flex gap-3">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <div className="text-sm text-blue-100/60 leading-relaxed">
                  119 / A, MPIDC, Malanpur, Gwalior
                  <br />
                  Madhya Pradesh, India
                  <br />
                  Pincode:477117
                </div>
              </div>
              <a
                href="tel:+917400530206"
                className="flex items-center gap-3 text-sm text-blue-100/60 hover:text-blue-300 transition-colors"
              >
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                +91 74005 30206
              </a>
              <a
                href="tel:+917512345678"
                className="flex items-center gap-3 text-sm text-blue-100/60 hover:text-blue-300 transition-colors"
              >
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                0751 234 5678 (Landline)
              </a>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=uniicoglassindia@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-blue-100/60 hover:text-blue-300 transition-colors"
              >
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                uniicoglassindia@gmail.com
              </a>
              <a
                href="mailto:sales@uniicoglass.com"
                className="flex items-center gap-3 text-sm text-blue-100/60 hover:text-blue-300 transition-colors"
              >
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                sales@uniicoglass.com
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/917400530209?text=Hello%2C%20I%20am%20interested%20in%20your%20glass%20products."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 mt-2 bg-green-600/20 hover:bg-green-600/30 border border-green-600/30 text-green-400 text-sm px-4 py-2.5 rounded transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Chat on WhatsApp
                <ExternalLink className="w-3 h-3 ml-auto opacity-60" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-blue-900/40" />

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-blue-100/40">
        <p>
          &copy; {currentYear} Uniico Glass India Pvt Ltd. All rights reserved.
        </p>
        <p className="text-center">
          Registered in India &bull; CIN: U26109MP2005PTC012345 &bull; GST: 23AAACU1234H1Z5
        </p>
      </div>
    </footer>
  );
}
