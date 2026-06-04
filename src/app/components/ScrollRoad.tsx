"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useVelocity, useSpring } from "framer-motion";

export default function ScrollRoad() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll position relative to this container entering and leaving the viewport
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  
  // Map scroll progress (0 to 1) to horizontal taxi position (-15% to 115%)
  const taxiX = useTransform(scrollYProgress, [0, 1], ["-15%", "115%"]);
  
  // Map scroll progress to wheel rotation angle
  const wheelRotate = useTransform(scrollYProgress, [0, 1], [0, 1800]);
  
  // Track velocity of scroll progress to animate car tilt/pitch
  const scrollVelocity = useVelocity(scrollYProgress);
  const carTilt = useTransform(scrollVelocity, [-1.5, 1.5], [-8, 8]);
  const smoothTilt = useSpring(carTilt, { stiffness: 150, damping: 15 });
  
  // Parallax backdrop elements
  const bridgeX = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const hillsX = useTransform(scrollYProgress, [0, 1], ["15%", "-15%"]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-36 bg-dark/20 border-t border-b border-white/5 overflow-hidden flex items-end select-none pointer-events-none"
      aria-hidden="true"
    >
      {/* Background Parallax Hills Silhouette */}
      <motion.div
        style={{ x: hillsX }}
        className="absolute bottom-8 left-0 right-0 h-10 opacity-[0.03] flex items-end justify-around"
      >
        <div className="w-48 h-6 bg-white rounded-t-full filter blur-[1px]" />
        <div className="w-72 h-10 bg-white rounded-t-full filter blur-[1px]" />
        <div className="w-56 h-8 bg-white rounded-t-full filter blur-[1px]" />
      </motion.div>

      {/* Background Parallax Bridge Silhouette */}
      <motion.svg
        style={{ x: bridgeX }}
        className="absolute bottom-6 right-1/4 w-96 h-16 opacity-[0.05] text-white"
        viewBox="0 0 400 64"
        fill="currentColor"
      >
        <path d="M 0 64 L 50 20 L 100 64 L 150 20 L 200 64 L 250 20 L 300 64 L 350 20 L 400 64 Z" />
        <line x1="0" y1="62" x2="400" y2="62" stroke="currentColor" strokeWidth="2" />
        <line x1="50" y1="20" x2="100" y2="62" stroke="currentColor" strokeWidth="1" />
        <line x1="150" y1="20" x2="200" y2="62" stroke="currentColor" strokeWidth="1" />
        <line x1="250" y1="20" x2="300" y2="62" stroke="currentColor" strokeWidth="1" />
        <line x1="350" y1="20" x2="400" y2="62" stroke="currentColor" strokeWidth="1" />
      </motion.svg>

      {/* The Road Surface */}
      <div className="absolute bottom-0 left-0 right-0 h-10 bg-black/60 border-t border-white/10 flex items-center">
        {/* Dashed Road Lanes */}
        <div 
          className="w-full h-[2px] bg-repeat-x opacity-20"
          style={{
            backgroundImage: "linear-gradient(to right, #ffffff 50%, transparent 50%)",
            backgroundSize: "28px 2px",
          }}
        />
      </div>

      {/* The Animated Taxi Car */}
      <motion.div
        style={{ x: taxiX }}
        className="absolute bottom-[8px] w-28 h-14 flex flex-col justify-end"
      >
        {/* Pitch tilt based on scroll acceleration/velocity */}
        <motion.div
          style={{ rotate: smoothTilt, transformOrigin: "center bottom" }}
          className="relative w-full h-full flex flex-col justify-end"
        >
          {/* Headlight Beam Glow (facing forward, to the left) */}
          <div 
            className="absolute bottom-[2px] right-[88%] w-24 h-10 -scale-x-100 origin-bottom-right"
            style={{
              background: "linear-gradient(250deg, rgba(245, 197, 66, 0.25) 0%, rgba(245, 197, 66, 0) 70%)",
              clipPath: "polygon(0 30%, 100% 0, 100% 100%, 0 70%)",
            }}
          />

          {/* Engine vibration shake */}
          <motion.div
            animate={{ y: [0, -0.8, 0, -0.4, 0] }}
            transition={{
              repeat: Infinity,
              duration: 0.12,
              ease: "easeInOut",
            }}
            className="relative w-full h-full flex flex-col justify-end"
          >
            {/* Taxi Sign */}
            <div className="absolute top-[4px] left-[42%] px-1.5 py-[1px] bg-primary text-black font-sans font-bold text-[7px] rounded-[1px] shadow-sm uppercase tracking-wider border-[0.5px] border-black/10 z-20">
              Taxi
            </div>

            {/* Car Body Vector (Side-view Taxi) */}
            <svg className="w-full h-[36px] text-primary z-10" viewBox="0 0 120 40" fill="currentColor">
              {/* Main yellow body */}
              <path
                d="M 15 30 L 10 24 Q 8 20 15 20 L 30 18 Q 38 8 45 8 L 78 8 Q 85 8 90 18 L 108 20 Q 115 20 115 25 L 112 30 Z"
                className="text-primary"
              />
              {/* Front and back bumper black trim */}
              <rect x="6" y="27" width="8" height="3" rx="1.5" fill="#111111" />
              <rect x="110" y="27" width="8" height="3" rx="1.5" fill="#111111" />
              {/* Windows */}
              <path d="M 33 18 L 45 10 L 60 10 L 60 18 Z" fill="#111111" />
              <path d="M 64 18 L 64 10 L 76 10 L 85 18 Z" fill="#111111" />
              {/* Lights */}
              <circle cx="9" cy="22" r="2.5" fill="#FFFBEB" className="opacity-95" />
              <circle cx="113" cy="22" r="2" fill="#EF4444" />
              {/* Handle details */}
              <rect x="55" y="20" width="5" height="1.5" fill="#111111" />
              <rect x="68" y="20" width="5" height="1.5" fill="#111111" />
            </svg>

            {/* Wheels */}
            <div className="absolute bottom-[-6px] inset-x-0 flex justify-between px-[20px] z-20">
              {/* Left Wheel */}
              <motion.svg
                style={{ rotate: wheelRotate }}
                className="w-[22px] h-[22px]"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <circle cx="12" cy="12" r="11" fill="#111111" stroke="#333" strokeWidth="1.5" />
                <circle cx="12" cy="12" r="4" fill="#888" />
                <line x1="12" y1="2" x2="12" y2="22" stroke="#444" strokeWidth="1.5" />
                <line x1="2" y1="12" x2="22" y2="12" stroke="#444" strokeWidth="1.5" />
                <line x1="5" y1="5" x2="19" y2="19" stroke="#444" strokeWidth="1.5" />
                <line x1="5" y1="19" x2="19" y2="5" stroke="#444" strokeWidth="1.5" />
              </motion.svg>

              {/* Right Wheel */}
              <motion.svg
                style={{ rotate: wheelRotate }}
                className="w-[22px] h-[22px]"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <circle cx="12" cy="12" r="11" fill="#111111" stroke="#333" strokeWidth="1.5" />
                <circle cx="12" cy="12" r="4" fill="#888" />
                <line x1="12" y1="2" x2="12" y2="22" stroke="#444" strokeWidth="1.5" />
                <line x1="2" y1="12" x2="22" y2="12" stroke="#444" strokeWidth="1.5" />
                <line x1="5" y1="5" x2="19" y2="19" stroke="#444" strokeWidth="1.5" />
                <line x1="5" y1="19" x2="19" y2="5" stroke="#444" strokeWidth="1.5" />
              </motion.svg>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
