"use client";
import React, { useEffect, useState } from "react";
import API from "@/utils/api";
import { toast } from "react-hot-toast";
import { FaCheckCircle, FaTimesCircle, FaClock } from "react-icons/fa";

export default function ManageTickets() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPendingTickets = async () => {
    try {
      // 1. Fetch data from your API
      // Try adding a status filter parameter directly in the network string 
      // just in case your backend hides pending items from the public feed.
      const res = await API.get("/tickets?status=pending&limit=100");
      const dataArray = Array.isArray(res.data) ? res.data : [];
      
      // 2. Exact Database Key Filtering Match
      // Captures both 'verificationStatus' and basic fallback string fields
      const pendingItems = dataArray.filter(
        (t) => t.verificationStatus === "pending" || t.status === "pending"
      );
      
      setTickets(pendingItems);
    } catch (err) {
      console.error(err);
      toast.error("Failed to read administrative pending listings.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingTickets();
  }, []);

  const handleUpdateStatus = async (ticketId, nextStatus) => {
    try {
      // Sends the update using both key styles to guarantee your controller catches it
      const response = await API.patch(`/tickets/${ticketId}`, {
        verificationStatus: nextStatus,
        status: nextStatus
      });

      if (response.status === 200 || response.status === 204) {
        toast.success(`Ticket routing has been ${nextStatus}!`);
        // Remove item from view instantly upon modification completion
        setTickets((prev) => prev.filter((t) => t._id !== ticketId));
      }
    } catch (error) {
      console.error(error);
      toast.error(`Failed to execute status transition to ${nextStatus}`);
    }
  };

  if (loading) return <div className="text-center py-12 text-slate-400 animate-pulse">Fetching verification queue...</div>;

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-5">
      <div className="mb-4">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">Pending Route Verifications</h2>
        <p className="text-xs text-slate-500 mt-0.5">Review and authorize new vehicle/transit listings submitted by platform vendors.</p>
      </div>

      {tickets.length === 0 ? (
        <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50">
          <FaClock className="mx-auto text-slate-300 text-3xl mb-3 animate-spin-slow" />
          <p className="text-sm font-bold text-slate-700">No pending tickets awaiting review right now.</p>
          <p className="text-xs text-slate-400 mt-0.5">If MongoDB contains pending files, verify your backend route allows admin access.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                <th className="py-3 px-4">Ticket Details</th>
                <th className="py-3 px-4">Operator</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {tickets.map((t) => (
                <tr key={t._id} className="hover:bg-slate-50/50">
                  <td className="py-3 px-4">
                    <div className="text-slate-900 font-bold">{t.title}</div>
                    <div className="text-[10px] text-slate-400">
                      {t.from} ➔ {t.to} • {t.transportType} • ৳{t.price}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-600">
                    <div>{t.vendorName}</div>
                    <div className="text-[10px] text-slate-400">{t.vendorEmail}</div>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-100 text-amber-700">
                      {t.verificationStatus || t.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <div className="inline-flex gap-2">
                      <button
                        onClick={() => handleUpdateStatus(t._id, "approved")}
                        className="text-xs bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-2.5 py-1.5 rounded-lg inline-flex items-center gap-1 transition-all cursor-pointer shadow-sm"
                      >
                        <FaCheckCircle size={11} />
                        Approve
                      </button>
                      <button
                        onClick={() => handleUpdateStatus(t._id, "rejected")}
                        className="text-xs bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold px-2.5 py-1.5 rounded-lg inline-flex items-center gap-1 transition-all cursor-pointer"
                      >
                        <FaTimesCircle size={11} />
                        Reject
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}