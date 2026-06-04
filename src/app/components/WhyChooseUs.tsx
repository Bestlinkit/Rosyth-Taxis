"use client";

import { motion } from "framer-motion";
import { Clock, Navigation, UserCheck, Video, CreditCard, Zap } from "lucide-react";

const points = [
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "Operating day and night, 365 days a year. We're always here when you need to travel.",
  },
  {
    icon: Navigation,
    title: "GPS Tracked Vehicles",
    description: "Every taxi is tracked in real-time, allowing us to send the closest car for faster dispatch.",
  },
  {
    icon: UserCheck,
    title: "Professional Drivers",
    description: "Friendly, fully vetted, licensed, and highly experienced local drivers who know the best routes.",
  },
  {
    icon: Video,
    title: "CCTV Equipped",
    description: "Your safety is our priority. Our vehicles are equipped with CCTV systems for peace of mind.",
  },
  {
    icon: CreditCard,
    title: "Card & Cash Accepted",
    description: "Pay your way. All taxis accept cash, mobile payments, and all major credit or debit cards.",
  },
  {
    icon: Zap,
    title: "Fast Local Pickups",
    description: "Strategically stationed in Rosyth to ensure quick response times for local requests.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-24 sm:py-32 bg-bg-dark border-t border-white/5 relative overflow-hidden">
      {/* Glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full filter blur-[150px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold text-sm tracking-wider uppercase mb-3 block"
          >
            Why Choose Us
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-white mb-6"
          >
            Built on Reliability.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-white/60 text-base sm:text-lg font-light leading-relaxed"
          >
            We don't make flashy promises. We focus on providing a consistently safe, honest, and prompt service.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {points.map((point, idx) => {
            const Icon = point.icon;
            return (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="flex gap-5 p-6 rounded-2xl bg-dark/40 border border-white/5"
              >
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-primary h-fit">
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg text-white mb-2">
                    {point.title}
                  </h3>
                  <p className="text-white/60 text-sm font-light leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
