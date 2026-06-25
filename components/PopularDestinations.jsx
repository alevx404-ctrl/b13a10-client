"use client";
import React from "react";
import { FaMapMarkerAlt, FaChevronRight } from "react-icons/fa";

export default function PopularDestinations() {
  const hubs = [
    {
      name: "Dhaka",
      routes: "140+ Routes Active",
      image: "https://i.ibb.co.com/LDdgQLx3/Dhaka.jpg",
      tag: "Capital Hub"
    },
    {
      name: "Chittagong",
      routes: "85+ Routes Active",
      image: "https://i.ibb.co.com/Tx7H6F7n/651122059457459849.jpg",
      tag: "Commercial"
    },
    {
      name: "Sylhet",
      routes: "42+ Routes Active",
      image: "https://i.ibb.co.com/kVcfJzbS/Jaflong-sylhet.jpg",
      tag: "Tea Estates"
    },
    {
      name: "Cox's Bazar",
      routes: "60+ Routes Active",
      image: "https://i.ibb.co.com/1fmCKrnN/cox-s-bazar-sea-beach.jpg",
      tag: "Beach Tourism"
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 py-8">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-8 gap-3">
        <div>
          <span className="text-xs font-black uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
            Network Reach
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-2.5">
            Popular Destinations
          </h2>
          <p className="text-sm text-slate-500 font-medium mt-1">
            The most highly frequented regional terminals and hubs across our transit network.
          </p>
        </div>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {hubs.map((hub, index) => (
          <div
            key={index}
            className="group relative h-72 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 cursor-pointer"
          >
            {/* Background Image Container */}
            <img
              src={hub.image}
              alt={hub.name}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              loading="lazy"
            />

            {/* Premium Multi-layer Gradient Mask */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

            {/* Top Tag Badges */}
            <div className="absolute top-4 left-4 z-10">
              <span className="text-[10px] font-bold uppercase tracking-wider text-white bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10">
                {hub.tag}
              </span>
            </div>

            {/* Bottom Content Area */}
            <div className="absolute bottom-0 left-0 right-0 p-5 z-10 text-white flex justify-between items-end">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <FaMapMarkerAlt className="text-blue-400 text-sm" />
                  <h3 className="font-extrabold text-lg tracking-tight">
                    {hub.name}
                  </h3>
                </div>
                <p className="text-xs text-slate-300 font-medium">
                  {hub.routes}
                </p>
              </div>

              {/* Interactive Action Arrow */}
              <div className="bg-white/10 hover:bg-white text-white hover:text-slate-900 p-2.5 rounded-xl backdrop-blur-md transition-all duration-300 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 shadow-sm">
                <FaChevronRight size={12} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}