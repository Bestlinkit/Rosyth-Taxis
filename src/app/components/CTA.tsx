"use client";

import { motion } from "framer-motion";
import { Phone, CalendarDays } from "lucide-react";

export default function CTA() {
  const scrollToBooking = () => {
    const element = document.getElementById("booking");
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
    <section id="cta" className="py-24 sm:py-32 bg-bg-dark border-t border-white/5 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-primary/5 rounded-full filter blur-[150px] -z-10" />

      <div className="max-w-5xl mx-auto px-6 text-center">
        <div className="bg-dark/50 border border-white/5 rounded-3xl p-10 sm:p-20 relative overflow-hidden flex flex-col items-center">
          
          {/* Accent decoration */}
          <div className="absolute top-0 inset-x-0 h-[3px] bg-primary" />

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl text-white mb-6"
          >
            Need a Taxi?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-white/60 text-base sm:text-lg md:text-xl font-light max-w-xl mb-10 leading-relaxed"
          >
            We're available 24 hours a day, 7 days a week. Book online or call us directly for an immediate dispatch.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full max-w-sm sm:max-w-none"
          >
            <button
              onClick={scrollToBooking}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-primary hover:bg-primary/90 text-bg-dark font-bold transition-all duration-300 shadow-xl shadow-primary/10 cursor-pointer text-base"
              id="cta-btn-book"
            >
              <CalendarDays size={18} />
              Book Online
            </button>
            <a
              href="tel:01383410088"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-white/10 hover:border-primary/50 hover:bg-white/5 font-bold transition-all duration-300 text-base text-white"
              id="cta-btn-call"
            >
              <Phone size={18} className="text-primary" />
              Call 01383 410088
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
