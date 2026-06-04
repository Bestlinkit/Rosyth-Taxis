"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import Booking from "./components/Booking";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import ScrollRoad from "./components/ScrollRoad";
import CallWidget from "./components/CallWidget";
import Footer from "./components/Footer";

export default function Home() {
  // Setup Lenis Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <Navbar />
      <main className="relative flex flex-col min-h-screen bg-bg-dark">
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Booking />
        <Testimonials />
        <CTA />
        <ScrollRoad />
      </main>
      <CallWidget />
      <Footer />
    </>
  );
}
