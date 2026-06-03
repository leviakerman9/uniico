"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHome = pathname === "/";

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled || !isHome
          ? "bg-[#0f2644] shadow-lg shadow-black/20"
          : "bg-transparent"
      )}
    >
      {/* Top bar — home page only, hides on scroll */}
      <div
        className={cn(
          "border-b border-white/10 transition-all duration-300 overflow-hidden",
          !isHome || scrolled ? "h-0 opacity-0" : "h-9 opacity-100"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-between">
          <p className="text-xs text-[#0f2644] hidden sm:block">
            ISO 9001:2015 Certified Manufacturer — Gwalior, Madhya Pradesh
          </p>
          <div className="flex items-center gap-4 text-xs text-[#0f2644]">
            <a
              href="tel:+919876543210"
              className="flex items-center gap-1  hover:text-blue-700 transition-colors"
            >
              <Phone className="w-3 h-3" />
              +91 74005 30209
            </a>
            <span className="text-white/20">|</span>
            <a
              href="mailto:uniicoglassindia@gmail.com"
              className="hover:text-blue-700 transition-colors hidden sm:inline"
            >
              uniicoglassindia@gmail.com
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 shrink-0 group">
          <div className="w-10 h-10 bg-blue-500/20 border-2 rounded-xl border-blue-400/30 flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
            <Image
              src="/images/logoun.svg"
              alt="Uniico Glass"
              width={40}
              height={40}
              className="object-cover"
              priority
            />
          </div>
          <div>
            <div className={cn(
              "font-bold text-sm leading-tight tracking-wide transition-colors duration-300",
              scrolled || !isHome ? "text-white" : "text-[#0f2644]"
            )}>
              UNIICO GLASS
            </div>
            <div className={cn(
              "text-[10px] tracking-widest uppercase leading-tight transition-colors duration-300",
              scrolled || !isHome ? "text-white" : "text-[#0f2644]/70"
            )}>
              India Pvt Ltd
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "px-4 py-2 text-sm font-medium rounded-sm transition-all duration-200",
                pathname === link.href
                  ? scrolled || !isHome
                    ? "text-blue-300 bg-blue-500/10"
                    : "text-[#0f2644] bg-[#0f2644]/10"
                  : scrolled || !isHome
                    ? "text-blue-100/80 hover:text-white hover:bg-white/5"
                    : "text-[#0f2644]/80 hover:text-[#0f2644] hover:bg-[#0f2644]/5"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <Button
            asChild
            size="sm"
            className="bg-blue-600 text-white border-0 rounded-s-sm font-medium tracking-wide hover:bg-blue-500 hover:text-white"
          >
            <a href="tel:+917400530209" className="flex items-center">
              <Phone className="w-3.5 h-3.5 mr-1.5 shrink-0" />
              Call Now
            </a>
          </Button>
          <Button
            asChild
            size="sm"
            variant="outline"
            className="tracking-wide border-0 bg-blue-600 text-white hover:bg-blue-500 hover:text-white rounded-s-sm font-medium"
          >
            <Link href="/contact">contact us</Link>
          </Button>
        </div>

        {/* Mobile menu */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger className="lg:hidden text-white p-2 hover:bg-white/10 rounded transition-colors">
            <Menu className="w-5 h-5" />
          </SheetTrigger>
          <SheetContent
            side="right"
            className="bg-[#0a1f38] border-l border-blue-900/50 w-72 p-0"
          >
            <SheetHeader className="px-6 py-5 border-b border-blue-900/50">
              <SheetTitle className="text-white text-left text-base font-bold tracking-wide">
                UNIICO GLASS INDIA
              </SheetTitle>
              <p className="text-blue-300/60 text-xs tracking-widest uppercase text-left">
                Pvt Ltd
              </p>
            </SheetHeader>
            <nav className="flex flex-col py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "px-6 py-3 text-sm font-medium transition-colors border-l-2",
                    pathname === link.href
                      ? "text-blue-300 bg-blue-500/10 border-blue-400"
                      : "text-blue-100/70 hover:text-white hover:bg-white/5 border-transparent"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="px-6 pt-2 pb-6 flex flex-col gap-3 border-t border-blue-900/50 mt-2">
              <Button
                asChild
                className="bg-blue-600 hover:bg-blue-500 text-white rounded-sm w-full font-medium"
              >
                <a href="tel:+919876543210">
                  <Phone className="w-4 h-4 mr-2" />
                  +91 98765 43210
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-blue-400/40 text-blue-100 hover:bg-blue-500/10 rounded-sm w-full"
              >
                <Link href="/contact" onClick={() => setMobileOpen(false)}>
                  Get a Quote
                </Link>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
