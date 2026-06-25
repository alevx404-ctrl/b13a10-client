"use client";
import React, { useEffect, useState } from "react";
import API from "@/utils/api";
import { toast } from "react-hot-toast";

export default function RequestedBookings() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchIncomingRequests = async () => {
    try {
      // 🛡️ FIX 1: Point to the isolated vendor-only route
      const res = await API.get("/bookings/vendor");
      setRequests(res.data);
    } catch (err) {
      toast.error("Failed to query incoming structural booking flows.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIncomingRequests();
  }, []);

  const handleAction = async (id, statusUpdate) => {
    try {
      // 🛡️ FIX 2: Point to the target sub-resource /status route
      await API.patch(`/bookings/${id}/status`, { status: statusUpdate });
      toast.success(`Booking request marked as ${statusUpdate}`);
      
      // Instantly optimize the local table UI without waiting for a re-fetch network trip
      setRequests((prev) =>
        prev.map((r) => (r._id === id ? { ...r, status: statusUpdate } : r))
      );
    } catch (err) {
      toast.error("Failed to update status record.");
    }
  };

  if (loading) return <div className="text-center py-12 text-slate-400 animate-pulse">Syncing incoming reservations...</div>;

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-5">
      <h2 className="text-xl font-bold text-slate-900 tracking-tight mb-4">Requested Bookings</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
              <th className="py-3 px-4">User</th>
              <th className="py-3 px-4">Ticket</th>
              <th className="py-3 px-4">Qty</th>
              <th className="py-3 px-4">Total</th>
              <th className="py-3 px-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
            {requests.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center py-8 text-slate-400">
                  No pending client reservations.
                </td>
              </tr>
            ) : (
              requests.map((r) => (
                <tr key={r._id} className="hover:bg-slate-50/50">
                  <td className="py-3 px-4 text-xs font-mono">
                    {r.userId?.email || r.userEmail || "Customer"}
                  </td>
                  <td className="py-3 px-4 text-slate-900">
                    {r.ticketId?.title || "Archived Asset"}
                  </td>
                  <td className="py-3 px-4">{r.bookingQuantity}</td>
                  <td className="py-3 px-4 font-bold">৳{r.totalPrice}</td>
                  <td className="py-3 px-4 flex gap-2 justify-center items-center">
                    {r.status === "pending" ? (
                      <>
                        <button
                          onClick={() => handleAction(r._id, "accepted")}
                          className="bg-green-600 hover:bg-green-700 text-white text-xs px-2.5 py-1 rounded font-semibold cursor-pointer transition-all"
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => handleAction(r._id, "rejected")}
                          className="bg-red-500 hover:bg-red-600 text-white text-xs px-2.5 py-1 rounded font-semibold cursor-pointer transition-all"
                        >
                          Reject
                        </button>
                      </>
                    ) : (
                      <span className={`text-xs uppercase font-extrabold px-2 py-0.5 rounded ${
                        r.status === "accepted" ? "bg-blue-50 text-blue-600" : "bg-slate-100 text-slate-500"
                      }`}>
                        {r.status}
                      </span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}