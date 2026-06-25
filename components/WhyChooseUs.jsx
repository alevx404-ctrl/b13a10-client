import React from "react";
import { FaShieldAlt, FaClock, FaHeadset } from "react-icons/fa";

export default function WhyChooseUs() {
  const features = [
    {
      icon: <FaShieldAlt className="text-blue-600 group-hover:scale-110 transition-transform duration-300" size={24} />,
      bgIcon: "bg-blue-50 border border-blue-100",
      title: "Verified Operators Only",
      description: "Every operator undergoes tight technical screening and verification by our route safety management team before hitting our boards."
    },
    {
      icon: <FaClock className="text-emerald-600 group-hover:scale-110 transition-transform duration-300" size={24} />,
      bgIcon: "bg-emerald-50 border border-emerald-100",
      title: "Instant Ticket Issuance",
      description: "Skip physical queues entirely. High-speed digital transaction receipts land directly into your device wallet instantly."
    },
    {
      icon: <FaHeadset className="text-indigo-600 group-hover:scale-110 transition-transform duration-300" size={24} />,
      bgIcon: "bg-indigo-50 border border-indigo-100",
      title: "24/7 Dispatch Support",
      description: "Enjoy round-the-clock live system tracking, handling instant booking re-routes or dynamic transit updates on demand."
    }
  ];

  return (
    <section className="bg-white border-y border-slate-100 py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Subtle Background Decorative Mesh */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none opacity-40 mix-blend-multiply">
        <div className="absolute top-12 left-10 w-72 h-72 bg-blue-100 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-12 right-10 w-72 h-72 bg-indigo-100 rounded-full filter blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-black uppercase tracking-widest text-blue-600 bg-blue-50/80 backdrop-blur-sm px-3 py-1 rounded-full border border-blue-100/50">
            Platform Values
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Why Travelers Choose Our Platform
          </h2>
          <p className="text-sm text-slate-500 font-medium leading-relaxed">
            We systematically strip out operational friction so you can orchestrate your journeys with absolute certainty.
          </p>
        </div>

        {/* Dynamic Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feat, index) => (
            <div 
              key={index} 
              className="group bg-slate-50/50 hover:bg-white border border-slate-100 hover:border-slate-200/80 rounded-2xl p-6 transition-all duration-300 shadow-sm hover:shadow-md flex flex-col items-center md:items-start text-center md:text-left space-y-4"
            >
              {/* Icon Ring */}
              <div className={`p-4 rounded-xl shadow-inner flex items-center justify-center ${feat.bgIcon}`}>
                {feat.icon}
              </div>

              {/* Text Context */}
              <div className="space-y-2">
                <h4 className="font-bold text-slate-900 text-base tracking-tight group-hover:text-blue-600 transition-colors duration-200">
                  {feat.title}
                </h4>
                <p className="text-xs text-slate-500 font-medium leading-relaxed max-w-sm">
                  {feat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}