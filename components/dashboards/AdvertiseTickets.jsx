"use client";
import React, { useEffect, useState } from "react";
import API from "@/utils/api";
import { toast } from "react-hot-toast";
import { FaBullhorn } from "react-icons/fa";

export default function AdvertiseTickets() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchApprovedTickets = async () => {
    try {
      const res = await API.get("/tickets?limit=100");
      const dataArray = Array.isArray(res.data) ? res.data : [];
      setTickets(dataArray.filter(t => t.verificationStatus === "approved"));
    } catch (err) {
      toast.error("Failed to download ticket listings.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { 
    fetchApprovedTickets(); 
  }, []);

  const handleToggleAdvertise = async (ticketId, isCurrentlyFeatured) => {
    const nextAdvertiseState = !isCurrentlyFeatured;
    
    // Check maximum of 6 active ads allowed using the correct DB boolean
    const currentAdCount = tickets.filter(t => t.isAdvertised === true).length;
    if (nextAdvertiseState && currentAdCount >= 6) {
      toast.error("Business Limit Encountered: Maximum 6 active ads allowed simultaneously.");
      return;
    }

    try {
      // Send both the string options and boolean options to satisfy the controller routing
      const response = await API.patch(`/tickets/${ticketId}/advertise`, { 
        status: nextAdvertiseState ? "featured" : "standard",
        exposure: nextAdvertiseState ? "featured" : "standard",
        isAdvertised: nextAdvertiseState,
        advertised: nextAdvertiseState
      });

      if (response.status === 200) {
        toast.success(nextAdvertiseState ? "Pinned to showcase!" : "Retracted cleanly.");
        
        setTickets((prevTickets) => 
          prevTickets.map((t) => 
            t._id === ticketId ? { ...t, isAdvertised: nextAdvertiseState, advertised: nextAdvertiseState } : t
          )
        );
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to update advertisement status on server");
    }
  };

  if (loading) return <div className="text-center py-12 text-slate-400 animate-pulse">Syncing promotion indexes...</div>;

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-5">
      <div className="mb-4">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">Premium Ticket Advertisements</h2>
        <p className="text-xs text-slate-500 mt-0.5">Toggle banner placement for verified transit operations (Maximum 6 slots).</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
              <th className="py-3 px-4">Ticket Description</th>
              <th className="py-3 px-4">Operator</th>
              <th className="py-3 px-4 text-center">Homepage Exposure</th>
              <th className="py-3 px-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
            {tickets.map((t) => {
              // Read status directly from the actual database boolean property
              const isFeatured = t.isAdvertised === true || t.advertised === true;

              return (
                <tr key={t._id} className="hover:bg-slate-50/50">
                  <td className="py-3 px-4">
                    <div className="text-slate-900 font-bold">{t.title}</div>
                    <div className="text-[10px] text-slate-400">{t.from} to {t.to} • ৳{t.price}</div>
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-600">{t.vendorName || "Transit System"}</td>
                  <td className="py-3 px-4 text-center">
                    <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded ${
                      isFeatured ? "bg-purple-100 text-purple-700 animate-pulse" : "bg-slate-100 text-slate-400"
                    }`}>
                      {isFeatured ? "Live Featured" : "Standard"}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => handleToggleAdvertise(t._id, isFeatured)}
                      className={`text-xs px-3 py-1.5 rounded-lg font-bold cursor-pointer inline-flex items-center gap-1.5 transition-all ${
                        isFeatured 
                          ? "bg-purple-600 text-white shadow-sm hover:bg-purple-700" 
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      <FaBullhorn size={11} />
                      {isFeatured ? "Demote Active" : "Promote View"}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}