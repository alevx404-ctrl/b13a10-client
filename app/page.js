"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import API from "@/utils/api";

import TicketCard from "@/components/TicketCard";
import Hero from "@/components/Hero";
import WhyChooseUs from "@/components/WhyChooseUs"; // 🛠️ Imported Features Component
import PopularDestinations from "@/components/PopularDestinations"; // 🛠️ Imported Hubs Component

export default function HomePage() {
  const router = useRouter();
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getHomepageData = async () => {
      try {
        const res = await API.get("/tickets?limit=50");
        setTickets(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Error loading homepage feeds:", err);
      } finally {
        setLoading(false);
      }
    };
    getHomepageData();
  }, []);

  const handleHeroSearch = ({ from, to, type }) => {
    router.push(`/tickets?from=${from}&to=${to}&type=${type}`);
  };

  const advertisedTickets = tickets
    .filter((t) => t.isAdvertised || t.advertised)
    .slice(0, 6);

  const latestTickets = [...tickets]
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    .slice(0, 8);

  return (
    <div className="bg-slate-50 min-h-screen space-y-16 pb-16">
      {/* SECTION 1: MODULAR HERO BANNER COMPONENT */}
      <Hero onSearch={handleHeroSearch} />

      {/* SECTION 2: ADVERTISEMENT SECTION (Exactly 6 Cards) */}
      {advertisedTickets.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="mb-6">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md">
              Featured Offers
            </span>
            <h2 className="text-2xl font-black text-slate-900 mt-2">
              Premium Advertisements
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {advertisedTickets.map((ticket) => (
              <TicketCard key={ticket._id} ticket={ticket} />
            ))}
          </div>
        </section>
      )}

      {/* SECTION 3: LATEST TICKETS SECTION (6-8 Cards) */}
      <section className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-6 gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md">
              Just In
            </span>
            <h2 className="text-2xl font-black text-slate-900 mt-2">
              Recently Added Routes
            </h2>
          </div>
          {!loading && tickets.length > 0 && (
            <Link
              href="/tickets"
              className="text-sm font-bold text-slate-900 hover:text-indigo-600 inline-flex items-center gap-1 group transition-colors"
            >
              View All Tickets{" "}
              <span className="transform group-hover:translate-x-1 transition-transform">
                →
              </span>
            </Link>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-pulse">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white border h-80 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {latestTickets.map((ticket) => (
              <TicketCard key={ticket._id} ticket={ticket} />
            ))}
          </div>
        )}
      </section>

      {/* SECTION 4: EXTRA SECTION A — Brand Value Presentation */}
      <WhyChooseUs />

      {/* SECTION 5: EXTRA SECTION B — Regional Hubs */}
      <PopularDestinations />
    </div>
  );
}
