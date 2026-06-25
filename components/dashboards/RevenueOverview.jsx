import React, { useEffect, useState } from "react";
import API from "@/utils/api";

export default function RevenueOverview() {
  const [stats, setStats] = useState({ totalTicketsAdded: 0, totalTicketsSold: 0, totalRevenue: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/vendors/revenue")
      .then(res => setStats(res.data))
      .catch(() => console.error("Stats aggregation offline."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center py-12 text-slate-400 animate-pulse">Calculating metric arrays...</div>;

  return (
    <div>
      <h2 className="text-xl font-bold text-slate-900 tracking-tight mb-4">Revenue Overview</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm">
          <span className="text-xs font-bold text-slate-400 uppercase block">Total Templates Added</span>
          <span className="text-3xl font-bold text-slate-900 tracking-tight mt-1 block">{stats.totalTicketsAdded}</span>
        </div>
        <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm">
          <span className="text-xs font-bold text-slate-400 uppercase block">Total Tickets Sold</span>
          <span className="text-3xl font-bold text-slate-900 tracking-tight mt-1 block">{stats.totalTicketsSold}</span>
        </div>
        <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm border-l-amber-500 border-l-4">
          <span className="text-xs font-bold text-slate-400 uppercase block">Aggregated Gross Revenue</span>
          <span className="text-3xl font-bold text-blue-600 tracking-tight mt-1 block">৳{stats.totalRevenue}</span>
        </div>
      </div>
    </div>
  );
}