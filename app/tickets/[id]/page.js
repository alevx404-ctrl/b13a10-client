"use client";
import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import API from "@/utils/api";
import { toast } from "react-hot-toast";
import Swal from "sweetalert2";
import { FaArrowLeft, FaBus, FaTrain, FaPlane, FaShip, FaCheckCircle } from "react-icons/fa";

export default function TicketDetails() {
  const params = useParams();
  const ticketId = params.id; // Cleanly captures the structural dynamic folder ID route string
  const router = useRouter();
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!ticketId) return;
    const fetchTicketDetails = async () => {
      try {
        const res = await API.get(`/tickets/${ticketId}`);
        setTicket(res.data);
      } catch (err) {
        toast.error("Could not retrieve details for this route.");
      } finally {
        setLoading(false);
      }
    };
    fetchTicketDetails();
  }, [ticketId]);

  const handleBookingRequest = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("Please log in to submit a booking request.");
        router.push("/login");
        return;
      }

      const result = await Swal.fire({
        title: "Submit Booking Request?",
        text: `Would you like to request a seat on ${ticket.title}?`,
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "#2563EB",
        confirmButtonText: "Confirm Request"
      });

      if (!result.isConfirmed) return;

      await API.post("/bookings", { ticketId: ticket._id, bookingQuantity: 1 });
      toast.success("Reservation request sent to the vendor!");
      router.push("/dashboard"); 
    } catch (err) {
      toast.error(err.response?.data?.message || "Booking pipeline error.");
    }
  };

  const getTransportIcon = (type) => {
    switch(type?.toLowerCase()) {
      case "bus": return <FaBus />;
      case "train": return <FaTrain />;
      case "flight": return <FaPlane />;
      case "launch": return <FaShip />;
      default: return <FaBus />;
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!ticket) {
    return (
      <div className="max-w-md mx-auto text-center py-16">
        <p className="text-sm text-slate-500">Transit ticket document not found.</p>
        <button onClick={() => router.push("/tickets")} className="mt-4 text-blue-600 text-xs font-bold uppercase cursor-pointer">Back to Terminal</button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-6 py-6">
      {/* Back Button Wrapper */}
      <button 
        onClick={() => router.push("/tickets")}
        className="flex items-center gap-2 text-slate-500 hover:text-slate-800 text-sm font-semibold mb-6 transition-colors cursor-pointer"
      >
        <FaArrowLeft className="text-xs" /> Back to All Tickets
      </button>

      {/* Main Structural Detail Layout Layout Grid */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-2">
        
        {/* Left Side: Route Graphics Panel */}
        <div className="w-full h-64 md:h-full bg-slate-100 relative">
          <img 
            src={ticket.image || "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800"} 
            alt={ticket.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm border border-slate-200 p-2.5 rounded-xl text-slate-800 text-lg shadow-sm">
            {getTransportIcon(ticket.transportType)}
          </div>
        </div>

        {/* Right Side: Informative Metadata Fields */}
        <div className="p-6 md:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] bg-blue-50 border border-blue-200 text-blue-600 font-black uppercase px-2 py-0.5 rounded-md tracking-wider">
                {ticket.transportType} Route
              </span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight mb-4">{ticket.title}</h1>

            <div className="grid grid-cols-2 gap-4 mb-6 text-sm font-medium">
              <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl">
                <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5">Origin Station</span>
                <span className="text-slate-800">{ticket.from}</span>
              </div>
              <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl">
                <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5">Destination Terminal</span>
                <span className="text-slate-800">{ticket.to}</span>
              </div>
              <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl">
                <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5">Departure Schedule</span>
                <span className="text-slate-800 text-xs">
                  {ticket.departureDateTime ? new Date(ticket.departureDateTime).toLocaleString() : "TBD"}
                </span>
              </div>
              <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl">
                <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5">Seat Stock Availability</span>
                <span className="text-slate-800">{ticket.quantity} Left</span>
              </div>
            </div>

            {/* Perks Render List Block */}
            {ticket.perks && ticket.perks.length > 0 && (
              <div className="mb-6">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Included Amenities</span>
                <div className="grid grid-cols-2 gap-2">
                  {ticket.perks.map((perk, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                      <FaCheckCircle className="text-blue-500 text-sm shrink-0" />
                      <span>{perk}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Pricing Action Panel Layout */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-bold text-slate-400 block uppercase leading-none mb-0.5">Total Fare Price</span>
              <span className="text-2xl font-black text-blue-600">৳{ticket.price}</span>
            </div>
            <button 
              onClick={handleBookingRequest}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm py-3 px-6 rounded-xl shadow-md transition-colors cursor-pointer uppercase tracking-wider grow text-center"
            >
              Book Route Seat
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}