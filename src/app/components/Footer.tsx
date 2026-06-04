"use client";

import { Phone, MapPin, Facebook, Twitter, ShieldCheck } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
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
    <footer id="footer" className="bg-dark/40 border-t border-white/5 pt-16 pb-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 mb-12">
          
          {/* Brand Col */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <span className="font-heading font-semibold text-xl tracking-tight text-white">
              ROSYTH <span className="text-primary font-bold">TAXIS</span>
            </span>
            <p className="text-white/50 text-sm font-light leading-relaxed max-w-sm">
              Providing dependable, safe, and professional 24-hour taxi services and airport transfers across Rosyth, Dunfermline, and Fife.
            </p>
            <div className="flex items-center gap-3 text-white/40 mt-2">
              <a href="#" className="p-2.5 rounded-full bg-white/5 hover:bg-primary/10 hover:text-primary transition-all duration-300" aria-label="Facebook Page">
                <Facebook size={16} />
              </a>
              <a href="#" className="p-2.5 rounded-full bg-white/5 hover:bg-primary/10 hover:text-primary transition-all duration-300" aria-label="Twitter Profile">
                <Twitter size={16} />
              </a>
            </div>
          </div>

          {/* Contact Col */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <h3 className="font-heading font-semibold text-white text-sm uppercase tracking-wider">
              Contact & Hours
            </h3>
            <ul className="flex flex-col gap-3.5">
              <li>
                <a href="tel:01383410088" className="flex items-center gap-3 text-white/70 hover:text-primary transition-colors text-sm font-medium">
                  <Phone size={14} className="text-primary" />
                  01383 410088
                </a>
              </li>
              <li>
                <a href="tel:01383411414" className="flex items-center gap-3 text-white/70 hover:text-primary transition-colors text-sm font-medium">
                  <Phone size={14} className="text-primary" />
                  01383 411414
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/70 text-sm">
                <MapPin size={14} className="text-primary mt-0.5 flex-shrink-0" />
                <span>Rosyth, Fife, KY11 8QN</span>
              </li>
            </ul>
          </div>

          {/* Quick Links Col */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <h3 className="font-heading font-semibold text-white text-sm uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2.5">
              <li>
                <button onClick={() => scrollToSection("about")} className="text-white/60 hover:text-primary transition-colors text-sm text-left focus:outline-none cursor-pointer">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("services")} className="text-white/60 hover:text-primary transition-colors text-sm text-left focus:outline-none cursor-pointer">
                  Our Services
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("why-choose-us")} className="text-white/60 hover:text-primary transition-colors text-sm text-left focus:outline-none cursor-pointer">
                  Why Choose Us
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("booking")} className="text-white/60 hover:text-primary transition-colors text-sm text-left focus:outline-none cursor-pointer">
                  Book a Taxi
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-light text-white/40">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <p>© {currentYear} Rosyth Taxis. All rights reserved.</p>
            <span className="hidden sm:inline text-white/10">|</span>
            <p>
              Develop by{" "}
              <a
                href="https://bestlinkdigitaltech.online"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors underline decoration-white/10 hover:decoration-primary/40"
              >
                Bestlink Digital Tech
              </a>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck size={14} className="text-primary" />
            <span>Licensed Taxi Operator • Fife Council</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
