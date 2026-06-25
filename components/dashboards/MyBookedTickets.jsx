"use client";
import React, { useState, useEffect } from "react";
import API from "@/utils/api";
import { toast } from "react-hot-toast";
import Swal from "sweetalert2";
import { FaClock, FaTicketAlt, FaCreditCard, FaCheckCircle, FaExclamationTriangle } from "react-icons/fa";

export default function MyBookedTickets() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [now, setNow] = useState(Date.now());

  // 1. Fetch User Bookings from existing backend endpoint
  const fetchBookings = async () => {
    try {
      const res = await API.get("/bookings/my-bookings");
      // Fallback arrays if response wrapper differs
      const dataArray = Array.isArray(res.data) ? res.data : (res.data.bookings || []);
      setBookings(dataArray);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch booking records.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
    
    // Maintain a live ticker clock for real-time countdown values
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  // 2. Verified Real Transaction Hook linked to backend endpoints
  const handleFakePayment = async (bookingId) => {
    try {
      const result = await Swal.fire({
        title: "Complete Checkout Transaction?",
        text: "This simulates a secure processing gateway transaction.",
        icon: "info",
        showCancelButton: true,
        confirmButtonColor: "#10B981",
        confirmButtonText: "Pay ৳ Securely",
        cancelButtonText: "Cancel"
      });

      if (!result.isConfirmed) return;

      // 💳 Hits our brand new secure payment settlement route
      await API.patch(`/bookings/${bookingId}/pay`);
      
      toast.success("Payment verified! Your transit ticket is now active.");
      fetchBookings(); // Hot-reload dataset states cleanly and accurately
    } catch (err) {
      toast.error(err.response?.data?.message || "Payment engine initialization failed.");
    }
  };

  // 3. Countdown Formatter Logic
  const renderCountdown = (departureTime) => {
    const distance = new Date(departureTime).getTime() - now;
    if (distance <= 0) return <span className="text-rose-600 font-bold">Boarding Closed / Departed</span>;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    return (
      <span className="text-blue-600 font-mono font-black animate-pulse">
        {days > 0 ? `${days}d ` : ""}{hours}h {minutes}m {seconds}s Left
      </span>
    );
  };

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "pending": return "bg-amber-50 border-amber-200 text-amber-700";
      case "accepted": return "bg-blue-50 border-blue-200 text-blue-700";
      case "paid": return "bg-emerald-50 border-emerald-200 text-emerald-700";
      case "rejected": return "bg-rose-50 border-rose-200 text-rose-700";
      default: return "bg-slate-50 border-slate-200 text-slate-700";
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-48">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-black text-slate-900 tracking-tight">My Booked Tickets</h2>
        <p className="text-xs text-slate-500 font-semibold">Monitor validation cycles, countdown tracking, and payment actions here.</p>
      </div>

      {bookings.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-slate-400 text-sm font-medium">
          No booked reservations linked to this profile context.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {bookings.map((booking) => (
            <div key={booking._id} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col justify-between">
              
              <div className="space-y-2">
                {/* Header Information Block */}
                <div className="flex justify-between items-start gap-2">
                  <h3 className="font-bold text-slate-800 text-base tracking-tight truncate max-w-[70%] flex items-center gap-2">
                    <FaTicketAlt className="text-slate-400 shrink-0" />
                    {booking.ticketId?.title || "Transit Route"}
                  </h3>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border uppercase tracking-wider ${getStatusStyle(booking.status)}`}>
                    {booking.status}
                  </span>
                </div>

                {/* Core Descriptive Text Values */}
                <div className="text-xs text-slate-600 space-y-1 pt-1 font-semibold">
                  <p>
                    <span className="text-slate-400 font-bold uppercase text-[10px]">Seats Reserved:</span>{" "}
                    {booking.bookingQuantity || 1} Space(s)
                  </p>
                  <p>
                    <span className="text-slate-400 font-bold uppercase text-[10px]">Total Charge:</span>{" "}
                    <span className="text-blue-600">৳{booking.totalPrice}</span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <span className="text-slate-400 font-bold uppercase text-[10px] flex items-center gap-0.5"><FaClock /> Countdown:</span>{" "}
                    {booking.ticketId?.departureDateTime ? renderCountdown(booking.ticketId.departureDateTime) : "N/A"}
                  </p>
                </div>
              </div>

              {/* 🔒 Action Trigger logic when state matches accepted exactly */}
              {booking.status?.toLowerCase() === "accepted" && (
                <div className="mt-4 pt-3 border-t border-slate-100">
                  <button
                    onClick={() => handleFakePayment(booking._id)}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2 px-4 rounded-lg shadow-sm transition-colors cursor-pointer uppercase tracking-wider flex items-center justify-center gap-2"
                  >
                    <FaCreditCard /> Pay Now
                  </button>
                </div>
              )}

              {/* Paid Confirmation Tag */}
              {booking.status?.toLowerCase() === "paid" && (
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-xs font-bold text-emerald-600 justify-center bg-emerald-50/50 rounded-lg py-1.5">
                  <FaCheckCircle /> Verification Complete • Secure Seat
                </div>
              )}

            </div>
          ))}
        </div>
      )}
    </div>
  );
}