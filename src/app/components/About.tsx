"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, MapPin, Clock, Heart } from "lucide-react";

const carouselImages = [
  "/IMG/494466807_1583133962865074_8170165123864081904_n.jpg",
  "/IMG/494504296_1582557136256090_4360620239173147966_n.jpg",
  "/IMG/494973717_1583260069519130_4542835434848472041_n.jpg",
  "/IMG/636762601_1843669190144882_3698407905449899238_n.jpg",
  "/IMG/687034167_1909655280212939_6145243231250056758_n.jpg",
  "/IMG/476426001_1509545256890612_5247847395525724712_n.jpg",
  "/IMG/481182179_1521801455664992_6295361290382457496_n.jpg"
];

export default function About() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % carouselImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="about" className="py-24 sm:py-32 bg-bg-dark border-t border-white/5 relative overflow-hidden">
      {/* Background soft glow */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/5 rounded-full filter blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Auto-sliding Image Carousel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-square w-full rounded-2xl overflow-hidden border border-white/10 group bg-dark"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.7 }}
                className="absolute inset-0"
              >
                <Image
                  src={carouselImages[index]}
                  alt={`Rosyth Taxis local service ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-w-1024px) 100vw, 50vw"
                  priority
                />
              </motion.div>
            </AnimatePresence>

            {/* Preload next image in background for instant loading */}
            <div className="hidden">
              <Image
                src={carouselImages[(index + 1) % carouselImages.length]}
                alt="preload-next"
                width={10}
                height={10}
                priority={true}
              />
            </div>

            {/* Dark glass overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/60 via-transparent to-transparent z-10" />
            
            {/* Indicators */}
            <div className="absolute bottom-4 right-4 z-20 flex gap-1.5 bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10">
              {carouselImages.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    idx === index ? "bg-primary w-4" : "bg-white/30"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </motion.div>

          {/* Right Column: Copy */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-primary font-bold text-sm tracking-wider uppercase mb-3 block">
                Who We Are
              </span>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-white mb-6 leading-tight">
                A Local Service People Trust.
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-6 text-white/70 text-base sm:text-lg leading-relaxed font-light mb-8"
            >
              <p>
                We are Rosyth’s local taxi service, built on a simple promise: <strong className="text-white font-medium">to be there when you call.</strong> No corporate dashboards, no overcomplicated bookings, just friendly local drivers who know the area inside out.
              </p>
              <p>
                For years, residents, local businesses, and visitors have depended on us for daily commutes, school runs, nights out, and reliable early morning airport transfers.
              </p>
            </motion.div>

            {/* Core Trust Pillars */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-5"
            >
              <div className="flex gap-3.5 items-start">
                <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-primary mt-1">
                  <Clock size={18} />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm tracking-wide mb-1">24/7 Dispatch</h3>
                  <p className="text-white/60 text-xs sm:text-sm font-light">Day or night, we are just a call away.</p>
                </div>
              </div>

              <div className="flex gap-3.5 items-start">
                <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-primary mt-1">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm tracking-wide mb-1">Safety First</h3>
                  <p className="text-white/60 text-xs sm:text-sm font-light">Fully vetted drivers & CCTV monitored.</p>
                </div>
              </div>

              <div className="flex gap-3.5 items-start">
                <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-primary mt-1">
                  <MapPin size={18} />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm tracking-wide mb-1">Local Knowledge</h3>
                  <p className="text-white/60 text-xs sm:text-sm font-light">Fast pick-ups from local drivers.</p>
                </div>
              </div>

              <div className="flex gap-3.5 items-start">
                <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-primary mt-1">
                  <Heart size={18} />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm tracking-wide mb-1">Dependable Rates</h3>
                  <p className="text-white/60 text-xs sm:text-sm font-light">Fair, transparent local pricing.</p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
