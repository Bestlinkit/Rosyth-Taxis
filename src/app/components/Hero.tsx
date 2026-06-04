"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Phone, Calendar, CheckCircle } from "lucide-react";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;

    const attemptPlay = () => {
      video.play().catch((err) => {
        console.log("Play attempt failed:", err);
      });
    };

    attemptPlay();

    // Try playing on user interaction to bypass aggressive autoplay blocks
    const handleInteraction = () => {
      attemptPlay();
      window.removeEventListener("touchstart", handleInteraction);
      window.removeEventListener("click", handleInteraction);
    };

    window.addEventListener("touchstart", handleInteraction);
    window.addEventListener("click", handleInteraction);

    return () => {
      window.removeEventListener("touchstart", handleInteraction);
      window.removeEventListener("click", handleInteraction);
    };
  }, []);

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
    <header
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-bg-dark text-white pt-20"
    >
      {/* Cinematic Video Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          src="/IMG/hero-bg/convert_to_a_smooth_hero_secti.mp4"
          className="absolute top-1/2 left-1/2 min-w-full min-h-full -translate-x-1/2 -translate-y-1/2 object-cover scale-[1.03] pointer-events-none"
        />
        {/* Dark overlay with slight vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/75 to-bg-dark/50" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold uppercase tracking-wider text-primary mb-6"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          Always Available • 24/7 Service
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-heading font-bold text-4xl sm:text-5xl md:text-7xl leading-tight sm:leading-none tracking-tight max-w-4xl text-white mb-6"
        >
          Reliable Taxis.<br className="hidden sm:inline" /> Anytime You Need One.
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-base sm:text-lg md:text-xl text-white/70 max-w-2xl font-light mb-10 leading-relaxed"
        >
          Serving Rosyth, Dunfermline, Edinburgh and surrounding areas with dependable 24-hour taxi and airport transfer services.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full max-w-md sm:max-w-none mb-16"
        >
          <button
            onClick={scrollToBooking}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-primary hover:bg-primary/90 text-bg-dark font-bold transition-all duration-300 shadow-xl shadow-primary/20 cursor-pointer"
            id="hero-btn-book"
          >
            <Calendar size={18} />
            Book a Taxi
          </button>
          <a
            href="tel:01383410088"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-white/15 hover:border-primary/50 hover:bg-white/5 font-bold transition-all duration-300"
            id="hero-btn-call"
          >
            <Phone size={18} className="text-primary" />
            Call 01383 410088
          </a>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-12 w-full border-t border-white/10 pt-10 text-white/80"
        >
          <div className="flex items-center justify-center gap-3">
            <CheckCircle size={20} className="text-primary flex-shrink-0" />
            <span className="text-sm font-medium tracking-wide">24/7 Professional Service</span>
          </div>
          <div className="flex items-center justify-center gap-3">
            <CheckCircle size={20} className="text-primary flex-shrink-0" />
            <span className="text-sm font-medium tracking-wide">100% GPS Tracked Vehicles</span>
          </div>
          <div className="flex items-center justify-center gap-3">
            <CheckCircle size={20} className="text-primary flex-shrink-0" />
            <span className="text-sm font-medium tracking-wide">Card & Cash Accepted</span>
          </div>
        </motion.div>
      </div>
    </header>
  );
}
