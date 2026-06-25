import React from "react";
import Link from "next/link";
import { FaBus, FaTrain, FaPlane, FaShip, FaTag } from "react-icons/fa";

export default function TicketCard({ ticket }) {
  // Simple icon selector based on transport type
  const getIcon = (type) => {
    switch (type?.toLowerCase()) {
      case "train": return <FaTrain className="text-slate-500" />;
      case "bus": return <FaBus className="text-slate-500" />;
      case "plane": return <FaPlane className="text-slate-500" />;
      default: return <FaShip className="text-slate-500" />;
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col h-full">
      {/* Image Section */}
      <div className="h-48 w-full bg-slate-100 relative">
        <img 
          src={ticket.image || "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=500"} 
          alt={ticket.title}
          className="w-full h-full object-cover"
        />
        <span className="absolute top-3 right-3 bg-white/95 backdrop-blur text-slate-800 text-xs font-bold px-2.5 py-1 rounded-lg shadow-sm flex items-center gap-1">
          {getIcon(ticket.transportType)}
          {ticket.transportType}
        </span>
      </div>

      {/* Content Section */}
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="font-bold text-slate-900 text-lg line-clamp-1 mb-1">{ticket.title}</h3>
        <p className="text-xs text-slate-500 mb-4">{ticket.from} ➔ {ticket.to}</p>
        
        {/* Price & Quantity Info */}
        <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl mb-4 text-sm">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Price</span>
            <span className="font-extrabold text-slate-900">৳{ticket.price}</span>
          </div>
          <div className="text-right">
            <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Available</span>
            <span className="font-bold text-slate-700">{ticket.quantity} seats</span>
          </div>
        </div>

        {/* Perks Grid */}
        <div className="flex flex-wrap gap-1.5 mb-5 flex-grow">
          {ticket.perks?.map((perk, idx) => (
            <span key={idx} className="text-[11px] bg-slate-100 text-slate-600 font-medium px-2 py-0.5 rounded-md flex items-center gap-1">
              <FaTag size={9} className="text-slate-400" />
              {perk}
            </span>
          ))}
        </div>

        {/* Action Button */}
        <Link 
          href={`/tickets/${ticket._id}`}
          className="w-full text-center bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 rounded-xl text-sm transition-colors mt-auto block"
        >
          See Details
        </Link>
      </div>
    </div>
  );
}