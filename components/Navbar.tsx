"use client";

import React, { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export const Navbar = () => {
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: t.nav.about, href: "/about" },
    { label: t.nav.whomWeHelped, href: "#whom-we-helped" },
    { label: t.nav.updates, href: "#updates" },
    { label: t.nav.contact, href: "#contact" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/95 backdrop-blur-sm",
        scrolled ? "py-4 shadow-sm" : "py-6"
      )}
    >
      <div className="container-custom flex justify-between items-center">
        <a href="/" className="text-2xl font-black tracking-tighter uppercase">
          FOSA
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium hover:text-[var(--fosa-blue)] transition-colors uppercase tracking-widest"
            >
              {link.label}
            </a>
          ))}
          <div className="flex items-center gap-2 ml-4 border-l pl-4 border-gray-200">
            <button
              onClick={() => setLanguage("pl")}
              className={cn(
                "text-sm font-bold transition-colors",
                language === "pl" ? "text-black underline decoration-2 underline-offset-4" : "text-gray-400 hover:text-gray-600"
              )}
            >
              PL
            </button>
            <button
              onClick={() => setLanguage("en")}
              className={cn(
                "text-sm font-bold transition-colors",
                language === "en" ? "text-black underline decoration-2 underline-offset-4" : "text-gray-400 hover:text-gray-600"
              )}
            >
              EN
            </button>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-gray-100 p-4 md:hidden flex flex-col gap-4 shadow-lg">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-lg font-medium py-2 border-b border-gray-50"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="flex gap-4 pt-2">
            <button
              onClick={() => { setLanguage("pl"); setIsOpen(false); }}
              className={cn(
                "text-sm font-bold",
                language === "pl" ? "text-black" : "text-gray-400"
              )}
            >
              PL
            </button>
            <button
              onClick={() => { setLanguage("en"); setIsOpen(false); }}
              className={cn(
                "text-sm font-bold",
                language === "en" ? "text-black" : "text-gray-400"
              )}
            >
              EN
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
