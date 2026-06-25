"use client";
import React, { useEffect, useState } from "react";
import API from "@/utils/api";
import { toast } from "react-hot-toast";
import { FaCheck, FaTimes, FaClock, FaPlaneDeparture, FaUser } from "react-icons/fa";

export default function VendorDashboard() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all pending and processed requests for the vendor
  const fetchVendorBookings = async () => {
    try {
      const res = await API.get("/bookings/vendor");
      setBookings(res.data);
    } catch (err) {
      toast.error("Failed to load vendor booking streams.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVendorBookings();
  }, []);

  // Handle the Accept/Reject button interactions
  const handleStatusUpdate = async (bookingId, newStatus) => {
    try {
      await API.patch(`/bookings/${bookingId}/status`, { status: newStatus });
      toast.success(`Request marked as ${newStatus}!`);
      
      // Update local state instantly so the UI transitions smoothly
      setBookings((prev) =>
        prev.map((b) => (b._id === bookingId ? { ...b, status: newStatus } : b))
      );
    } catch (err) {
      toast.error(err.response?.data?.message || "Status transmission failed.");
    }
  };

  if (loading) return <div className="text-center mt-20 font-medium">Loading Vendor Streams...</div>;

  return (
    <div className="max-w-6xl w-full mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Vendor Board</h1>
        <p className="text-slate-500 mt-1">Manage incoming reservation requests and approvals.</p>
      </div>

      {bookings.length === 0 ? (
        <div className="text-center py-12 border border-dashed border-slate-200 rounded-xl bg-slate-50">
          <p className="text-sm text-slate-400 font-medium">No booking inquiries found matching your assets.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {bookings.map((booking) => (
            <div key={booking._id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col justify-between">
              <div>
                {/* Header Section */}
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-2 text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md text-xs font-bold">
                    <FaPlaneDeparture /> {booking.ticketId?.title || "Transit Asset"}
                  </div>
                  <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-md ${
                    booking.status === "pending" ? "bg-amber-50 text-amber-600" :
                    booking.status === "accepted" ? "bg-blue-50 text-blue-600" : "bg-emerald-50 text-emerald-600"
                  }`}>
                    {booking.status}
                  </span>
                </div>

                {/* Details */}
                <div className="space-y-2 my-4 text-sm text-slate-600 font-medium">
                  <div className="flex items-center gap-2">
                    <FaUser className="text-slate-400" />
                    <span>Passenger: <strong className="text-slate-900">{booking.userId?.name || "Anonymous User"}</strong> ({booking.userId?.email})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaClock className="text-slate-400" />
                    <span>Seats Requested: <strong className="text-slate-900">{booking.bookingQuantity}</strong></span>
                  </div>
                  <div className="text-xs text-slate-400">Total Value Check: ${booking.totalPrice}</div>
                </div>
              </div>

              {/* Action Buttons Interface */}
              {booking.status === "pending" && (
                <div className="flex gap-2 border-t border-slate-100 pt-4 mt-2">
                  <button
                    onClick={() => handleStatusUpdate(booking._id, "accepted")}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 rounded-lg text-xs flex items-center justify-center gap-1 transition-all cursor-pointer"
                  >
                    <FaCheck /> Accept Request
                  </button>
                  <button
                    onClick={() => handleStatusUpdate(booking._id, "rejected")}
                    className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-2 rounded-lg text-xs flex items-center justify-center gap-1 transition-all cursor-pointer"
                  >
                    <FaTimes /> Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}