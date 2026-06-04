"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Phone, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isOpen
          ? "bg-black border-b border-white/5 py-4"
          : scrolled
          ? "bg-bg-dark/90 backdrop-blur-md border-b border-white/5 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 group cursor-pointer focus:outline-none"
          id="nav-logo"
        >
          <div className="relative w-10 h-10 overflow-hidden rounded bg-primary/10 p-1 border border-primary/20 flex items-center justify-center">
            <Image
              src="/IMG/Logo/Logo.png"
              alt="Rosyth Taxis Logo"
              fill
              sizes="40px"
              className="object-contain p-1"
              priority
            />
          </div>
          <span className="font-heading font-semibold text-xl tracking-tight text-white group-hover:text-primary transition-colors">
            ROSYTH <span className="text-primary font-bold">TAXIS</span>
          </span>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollToSection("about")}
            className="text-sm font-medium text-white/80 hover:text-primary transition-colors cursor-pointer"
            id="nav-link-about"
          >
            About
          </button>
          <button
            onClick={() => scrollToSection("services")}
            className="text-sm font-medium text-white/80 hover:text-primary transition-colors cursor-pointer"
            id="nav-link-services"
          >
            Services
          </button>
          <button
            onClick={() => scrollToSection("why-choose-us")}
            className="text-sm font-medium text-white/80 hover:text-primary transition-colors cursor-pointer"
            id="nav-link-why-us"
          >
            Why Us
          </button>
          <button
            onClick={() => scrollToSection("testimonials")}
            className="text-sm font-medium text-white/80 hover:text-primary transition-colors cursor-pointer"
            id="nav-link-testimonials"
          >
            Reviews
          </button>
        </div>

        {/* CTA Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="tel:01383410088"
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 hover:border-primary/50 text-sm font-semibold text-white hover:text-primary transition-all duration-300"
            id="nav-btn-call"
          >
            <Phone size={14} className="text-primary" />
            01383 410088
          </a>
          <button
            onClick={() => scrollToSection("booking")}
            className="px-5 py-2.5 rounded-full bg-primary hover:bg-primary/90 text-bg-dark text-sm font-semibold transition-all duration-300 shadow-lg shadow-primary/10"
            id="nav-btn-book"
          >
            Book Online
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-3">
          <a
            href="tel:01383410088"
            className="p-2.5 rounded-full bg-white/5 border border-white/10 text-primary flex items-center justify-center"
            id="nav-mobile-call"
          >
            <Phone size={16} />
          </a>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2.5 rounded-full bg-white/5 border border-white/10 text-white flex items-center justify-center focus:outline-none"
            id="nav-mobile-toggle"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden fixed inset-0 top-[72px] z-40 bg-black border-t border-white/5 transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col p-6 gap-6 h-full justify-between pb-24">
          <div className="flex flex-col gap-5">
            <button
              onClick={() => scrollToSection("about")}
              className="text-left text-lg font-medium py-2 border-b border-white/5 text-white/80 hover:text-primary"
            >
              About Rosyth Taxis
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="text-left text-lg font-medium py-2 border-b border-white/5 text-white/80 hover:text-primary"
            >
              Our Services
            </button>
            <button
              onClick={() => scrollToSection("why-choose-us")}
              className="text-left text-lg font-medium py-2 border-b border-white/5 text-white/80 hover:text-primary"
            >
              Why Choose Us
            </button>
            <button
              onClick={() => scrollToSection("testimonials")}
              className="text-left text-lg font-medium py-2 border-b border-white/5 text-white/80 hover:text-primary"
            >
              Customer Reviews
            </button>
          </div>

          <div className="flex flex-col gap-3">
            <a
              href="tel:01383410088"
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl border border-white/10 text-white font-semibold"
            >
              <Phone size={16} className="text-primary" />
              Call 01383 410088
            </a>
            <button
              onClick={() => scrollToSection("booking")}
              className="w-full py-3.5 rounded-xl bg-primary text-bg-dark font-semibold text-center"
            >
              Book Online
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
