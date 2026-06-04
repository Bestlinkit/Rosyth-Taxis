"use client";

import { useState, useEffect, useRef } from "react";
import { Phone, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function CallWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const widgetRef = useRef<HTMLDivElement>(null);

  // Close widget if clicked outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (widgetRef.current && !widgetRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      ref={widgetRef}
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3"
      id="call-widget-container"
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="bg-dark/95 backdrop-blur-md border border-white/10 rounded-2xl p-5 shadow-2xl w-64 flex flex-col gap-3.5"
          >
            <div className="flex justify-between items-center border-b border-white/5 pb-2">
              <span className="text-white font-heading font-semibold text-xs tracking-wider uppercase">
                Call Rosyth Taxis
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/40 hover:text-white transition-colors cursor-pointer"
                aria-label="Close call options"
              >
                <X size={14} />
              </button>
            </div>

            <div className="flex flex-col gap-2.5">
              <a
                href="tel:01383410088"
                className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 hover:border-primary/40 hover:bg-white/10 text-white transition-all group"
              >
                <div className="flex flex-col">
                  <span className="text-[10px] text-white/40 font-light uppercase tracking-wider">Line 1</span>
                  <span className="text-sm font-bold group-hover:text-primary transition-colors">01383 410088</span>
                </div>
                <Phone size={14} className="text-primary group-hover:scale-110 transition-transform" />
              </a>

              <a
                href="tel:01383411414"
                className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 hover:border-primary/40 hover:bg-white/10 text-white transition-all group"
              >
                <div className="flex flex-col">
                  <span className="text-[10px] text-white/40 font-light uppercase tracking-wider">Line 2</span>
                  <span className="text-sm font-bold group-hover:text-primary transition-colors">01383 411414</span>
                </div>
                <Phone size={14} className="text-primary group-hover:scale-110 transition-transform" />
              </a>
            </div>

            <p className="text-[10px] text-white/30 font-light text-center">
              Available 24 hours a day, 7 days a week.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-primary text-bg-dark hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary/20 cursor-pointer focus:outline-none z-10"
        aria-label="Call options menu"
        id="call-widget-trigger"
      >
        {/* Pulsing rings when closed */}
        {!isOpen && (
          <>
            <span className="absolute inset-0 rounded-full bg-primary/40 animate-ping opacity-75" />
            <span className="absolute -inset-1 rounded-full border border-primary/20 animate-pulse" />
          </>
        )}
        
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close-icon"
              initial={{ rotate: -45, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 45, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <X size={20} />
            </motion.div>
          ) : (
            <motion.div
              key="phone-icon"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <Phone size={20} />
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </div>
  );
}
