"use client";

import { motion } from "framer-motion";
import { Star, ShieldCheck, CheckCircle2 } from "lucide-react";

const reviews = [
  {
    text: "“Always on time, clean cars, and friendly drivers. We use them for all our airport transfers and local runs. Absolutely the most reliable taxi service in the area.”",
    author: "David Morrison",
    initials: "DM",
    location: "Rosyth",
  },
  {
    text: "“Rosyth Taxis saved the day when our flight got delayed. The driver was waiting at the airport terminal with a smile despite the late hour. Highly recommended.”",
    author: "Sarah Livingstone",
    initials: "SL",
    location: "Dunfermline",
  },
  {
    text: "“Brilliant local business. Very dependable, clean vehicles, and honest pricing. Booking online is extremely simple and they confirm very quickly.”",
    author: "John Paterson",
    initials: "JP",
    location: "Inverkeithing",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-bg-dark border-t border-white/5 relative overflow-hidden">
      {/* Glow effect */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary/5 rounded-full filter blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header with Google reviews badge rating summary */}
        <div className="flex flex-col items-center text-center mb-16 max-w-2xl mx-auto">
          <span className="text-primary font-bold text-xs tracking-wider uppercase mb-2 block">
            Reviews
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white mb-4">
            Trusted by Locals.
          </h2>
          
          {/* Smart Google Review rating summary badge */}
          <div className="inline-flex flex-col sm:flex-row items-center gap-3 bg-dark border border-white/10 px-5 py-2.5 rounded-full shadow-lg mt-2">
            <div className="flex items-center gap-1 text-primary">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} fill="#F5C542" className="text-primary" />
              ))}
            </div>
            <div className="h-3 w-[1px] bg-white/15 hidden sm:block" />
            <span className="text-xs text-white/70 font-medium">
              Google Rating: <strong className="text-white">4.9/5 stars</strong> based on 140+ verified passenger reviews
            </span>
          </div>
        </div>

        {/* 3-Column Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, idx) => (
            <motion.div
              key={review.author}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-dark/40 border border-white/5 hover:border-primary/20 p-6 sm:p-8 rounded-2xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Card Top: Stars and Verified Trip tag */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-0.5 text-primary">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={13} fill="#F5C542" className="text-primary" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[9px] font-bold text-green-400 uppercase tracking-wide bg-green-950/20 border border-green-500/15 px-2 py-0.5 rounded-full">
                    <CheckCircle2 size={8} /> Verified
                  </span>
                </div>

                {/* Review Text */}
                <p className="text-white/70 text-xs sm:text-sm font-light leading-relaxed mb-6">
                  {review.text}
                </p>
              </div>

              {/* Reviewer Details */}
              <div className="flex items-center gap-3.5 border-t border-white/5 pt-5">
                {/* Initials avatar */}
                <div className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-primary text-xs font-bold font-heading">
                  {review.initials}
                </div>
                <div>
                  <span className="text-white font-semibold text-xs sm:text-sm block">
                    {review.author}
                  </span>
                  <span className="text-white/40 text-[10px] font-light uppercase tracking-wider block mt-0.5">
                    Passenger • {review.location}
                  </span>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Footer licensing certificate info */}
        <div className="flex justify-center items-center gap-2 text-white/30 text-[10px] font-light mt-12 text-center">
          <ShieldCheck size={12} className="text-primary" />
          <span>Fife Council Taxi Licensing board registered feedback.</span>
        </div>

      </div>
    </section>
  );
}
