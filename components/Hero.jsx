"use client";

import React, { useState, useEffect } from "react";
import { FaShieldAlt, FaCheckCircle, FaArrowDown } from "react-icons/fa";

const SLIDER_IMAGES = [
  "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1600&q=80",
  "https://i.ibb.co.com/twNdMvK2/The-golden-light-of-the-morning-sun-s-first-rays-illuminates-the-cruise-ship-Carnival-Magic-somewher.jpg",
  "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1600&q=80",
];

export default function Hero() {
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % SLIDER_IMAGES.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleScrollToContent = () => {
    // Smooth scroll down to the main ticket feeds section
    window.scrollTo({
      top: window.innerHeight * 0.75,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative min-h-[70vh] md:min-h-[80vh] overflow-hidden flex items-center justify-center px-4">
      {/* Background Slider */}
      {SLIDER_IMAGES.map((img, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === currentIdx ? "opacity-100 scale-100" : "opacity-0 scale-105"
          } transform transition-transform duration-[5000ms]`}
        >
          <img
            src={img}
            alt="Travel Banner"
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      {/* Modern Radial Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/60 to-slate-950/80" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl w-full text-center space-y-8">
        {/* Verification Pill */}
        <div className="flex justify-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur border border-white/20 text-white text-xs font-bold uppercase tracking-wider shadow-sm animate-pulse">
            <FaShieldAlt className="text-amber-400 text-sm" />
            Verified Transport Operators
          </span>
        </div>

        {/* Hero Typography */}
        <div className="space-y-4 max-w-3xl mx-auto">
          <h1 className="text-white font-black text-4xl md:text-6xl leading-tight tracking-tight drop-shadow-md">
            Travel Smarter Across <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">Bangladesh</span>
          </h1>

          <p className="text-slate-200 text-sm md:text-xl max-w-2xl mx-auto font-medium opacity-90 leading-relaxed">
            Compare routes, discover trusted local operators, and discover premium bus, train, and flight routes in seconds.
          </p>
        </div>

        {/* Dynamic CTA Button */}
        <div className="pt-4">
          <button
            onClick={handleScrollToContent}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold uppercase tracking-wider px-8 py-4 rounded-xl shadow-xl transition-all hover:translate-y-[-2px] active:translate-y-0 cursor-pointer group"
          >
            Explore Available Routes
            <FaArrowDown className="text-xs transition-transform group-hover:translate-y-1" />
          </button>
        </div>

        {/* Trust Badges */}
        <div className="pt-6 flex flex-wrap justify-center gap-4 text-white text-xs font-bold uppercase tracking-wider">
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 backdrop-blur-md px-4 py-2.5 rounded-xl shadow-xs">
            <FaCheckCircle className="text-emerald-400 text-base" />
            Verified Vendors
          </div>

          <div className="flex items-center gap-2 bg-white/5 border border-white/10 backdrop-blur-md px-4 py-2.5 rounded-xl shadow-xs">
            <FaCheckCircle className="text-emerald-400 text-base" />
            Secure Booking
          </div>

          <div className="flex items-center gap-2 bg-white/5 border border-white/10 backdrop-blur-md px-4 py-2.5 rounded-xl shadow-xs">
            <FaCheckCircle className="text-emerald-400 text-base" />
            Instant Confirmation
          </div>
        </div>
      </div>
    </section>
  );
}