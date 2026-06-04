"use client";

import { motion } from "framer-motion";
import { Navigation, Plane, CalendarDays, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Navigation,
    title: "Local Journeys",
    description:
      "Quick, convenient taxi services within Rosyth, Dunfermline, and the surrounding towns. Perfect for shopping trips, doctor appointments, or daily commutes.",
  },
  {
    icon: Plane,
    title: "Airport Transfers",
    description:
      "Punctual, stress-free transfers to Edinburgh, Glasgow, and major UK airports. We track your flight to ensure we are always waiting for you when you land.",
  },
  {
    icon: CalendarDays,
    title: "Private Hire",
    description:
      "Pre-booked transport for events, weddings, business trips, or long-distance travel. Professional, reliable service customized entirely to your schedule.",
  },
];

export default function Services() {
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
    <section id="services" className="py-24 sm:py-32 bg-bg-dark border-t border-white/5 relative overflow-hidden">
      {/* Glow effect */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full filter blur-[150px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold text-sm tracking-wider uppercase mb-3 block"
          >
            What We Do
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-white mb-6"
          >
            Simple, Dependable Transport.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-white/60 text-base sm:text-lg font-light leading-relaxed"
          >
            We focus on getting you to your destination safely, comfortably, and on time. No gimmicks, just transport done right.
          </motion.p>
        </div>

        {/* Services Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group relative bg-dark border border-white/5 hover:border-primary/30 p-8 sm:p-10 rounded-2xl transition-all duration-300 flex flex-col justify-between"
              >
                {/* Accent Border Hover Effect */}
                <div className="absolute inset-x-0 top-0 h-[2px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-t-2xl" />

                <div>
                  <div className="inline-flex p-4 rounded-xl bg-white/5 border border-white/10 text-primary mb-8 group-hover:bg-primary group-hover:text-bg-dark transition-all duration-300">
                    <Icon size={24} />
                  </div>

                  <h3 className="font-heading font-bold text-xl sm:text-2xl text-white mb-4 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-white/60 text-sm sm:text-base font-light leading-relaxed mb-8">
                    {service.description}
                  </p>
                </div>

                <button
                  onClick={scrollToBooking}
                  className="inline-flex items-center gap-2 text-white font-medium text-sm group-hover:text-primary transition-all duration-200 cursor-pointer self-start focus:outline-none"
                >
                  Book this service
                  <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform duration-200" />
                </button>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
