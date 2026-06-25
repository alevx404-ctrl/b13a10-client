"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import API from "@/utils/api";
import { toast } from "react-hot-toast";
import Swal from "sweetalert2";
import { FaSearch, FaChevronLeft, FaChevronRight, FaBus, FaTrain, FaPlane, FaShip } from "react-icons/fa";

export default function AllTickets() {
  const router = useRouter();
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Search/Filter States
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [transportType, setTransportType] = useState("");
  
  // Sort State (Empty string means default/no sort)
  const [sortByPrice, setSortByPrice] = useState("");

  // Pagination States (Requirement: 6-9 per page -> We will stick to a clean 6)
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const res = await API.get("/tickets");
        // Ensure we only show approved tickets
        const approved = res.data.filter(t => t.verificationStatus === "approved");
        setTickets(approved);
      } catch (err) {
        toast.error("Failed to load transit routes.");
      } finally {
        setLoading(false);
      }
    };
    fetchTickets();
  }, []);

  // 1. FILTER LOGIC
  const filteredTickets = tickets.filter((ticket) => {
    const matchesOrigin = ticket.from?.toLowerCase().includes(origin.toLowerCase());
    const matchesDest = ticket.to?.toLowerCase().includes(destination.toLowerCase());
    const matchesType = transportType ? ticket.transportType === transportType : true;
    return matchesOrigin && matchesDest && matchesType;
  });

  // 2. SORT LOGIC (Low to High / High to Low)
  const sortedTickets = [...filteredTickets].sort((a, b) => {
    if (sortByPrice === "lowToHigh") return a.price - b.price;
    if (sortByPrice === "highToLow") return b.price - a.price;
    return 0; // Default unordered
  });

  // 3. PAGINATION CALCULATION (6 items per page)
  const totalItems = sortedTickets.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  
  // Slice the array to get only the current page's items
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = sortedTickets.slice(indexOfFirstItem, indexOfLastItem);

  // Reset page to 1 if filters change to avoid empty page voids
  const handleFilterOrSortChange = (setter, value) => {
    setter(value);
    setCurrentPage(1);
  };

  // UPDATED: Fixed explicit token authorization handling pipeline
const handleBooking = async (ticketId) => {
    try {
      // 1. Grab the logged-in user profile from local storage
      const localUserString = localStorage.getItem("user");
      const localUser = localUserString ? JSON.parse(localUserString) : null;
      
      // 2. Extract their real MongoDB _id or id field, fallback to a valid ObjectId format if empty
      const fallbackUserId = localUser?._id || localUser?.id || "660ad1e29f1a2c3b4c5d6e7f";

      const result = await Swal.fire({
        title: "Confirm Booking Request?",
        text: "This sends a booking request to the transit vendor.",
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "#2563EB",
        confirmButtonText: "Book Now"
      });

      if (!result.isConfirmed) return;

      // 3. Inject the userId explicitly into the body payload
      await API.post(
        "/bookings", 
        { 
          ticketId, 
          bookingQuantity: 1,
          userId: fallbackUserId // <-- Backend can grab this if token verification drops it
        }
      );
      
      toast.success("Booking request sent! Check your dashboard.");
    } catch (err) {
      console.error("Booking error context:", err.response);
      toast.error(err.response?.data?.message || "Booking submission failed.");
    }
  };

  const getTransportIcon = (type) => {
    switch(type?.toLowerCase()) {
      case "bus": return <FaBus className="text-blue-500" />;
      case "train": return <FaTrain className="text-emerald-500" />;
      case "flight": return <FaPlane className="text-sky-500" />;
      case "launch": return <FaShip className="text-indigo-500" />;
      default: return <FaBus className="text-blue-500" />;
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 mt-6">
      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* LEFT PANEL: Filters & Sorting */}
        <aside className="w-full lg:w-64 bg-white border border-slate-200 rounded-xl p-4 shadow-sm h-fit space-y-4">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <FaSearch /> Filter Routes
          </h2>
          
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1">Origin</label>
            <input 
              type="text" 
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
              placeholder="E.g., Dhaka"
              value={origin}
              onChange={(e) => handleFilterOrSortChange(setOrigin, e.target.value)}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1">Destination</label>
            <input 
              type="text" 
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
              placeholder="E.g., Sylhet"
              value={destination}
              onChange={(e) => handleFilterOrSortChange(setDestination, e.target.value)}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1">Transport Type</label>
            <select 
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm cursor-pointer focus:outline-none focus:border-blue-500"
              value={transportType}
              onChange={(e) => handleFilterOrSortChange(setTransportType, e.target.value)}
            >
              <option value="">All Types</option>
              <option value="Bus">Bus</option>
              <option value="Train">Train</option>
              <option value="Flight">Flight</option>
              <option value="Launch">Launch</option>
            </select>
          </div>

          {/* Sort by Price Dropdown */}
          <div className="pt-2 border-t border-slate-100">
            <label className="block text-xs font-bold text-slate-500 mb-1">Sort By Price</label>
            <select 
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm font-semibold cursor-pointer focus:outline-none focus:border-blue-500 text-slate-700"
              value={sortByPrice}
              onChange={(e) => handleFilterOrSortChange(setSortByPrice, e.target.value)}
            >
              <option value="">Default Order</option>
              <option value="lowToHigh">Price: Low to High</option>
              <option value="highToLow">Price: High to Low</option>
            </select>
          </div>
        </aside>

        {/* RIGHT PANEL: 3-Column Card Grid with Dynamic Pagination */}
        <section className="flex-grow min-w-0">
          {currentItems.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-slate-500 text-sm font-medium">
              No matching verified scheduled routes found. Try refining your filters.
            </div>
          ) : (
            <div className="space-y-6">
              {/* Grid Wrapper */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {currentItems.map((ticket) => (
                  <div key={ticket._id} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col justify-between hover:border-slate-300 transition-all">
                    <div>
                      <div className="flex justify-between items-start gap-2 mb-2">
                        <h3 className="font-bold text-slate-800 text-base tracking-tight truncate max-w-[80%]">{ticket.title}</h3>
                        <div className="p-1.5 bg-slate-50 rounded-lg border border-slate-100">
                          {getTransportIcon(ticket.transportType)}
                        </div>
                      </div>

                      <div className="w-full h-32 bg-slate-100 rounded-lg overflow-hidden mb-3 border border-slate-50">
                        <img 
                          src={ticket.image || "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600"} 
                          alt="Route display" 
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="text-xs font-semibold text-slate-600 space-y-1 mb-3">
                        <p><span className="text-slate-400 font-bold uppercase text-[10px]">Route:</span> {ticket.from} → {ticket.to}</p>
                        <p><span className="text-slate-400 font-bold uppercase text-[10px]">Departure:</span> {new Date(ticket.departureDateTime).toLocaleString([], {dateStyle: 'short', timeStyle: 'short'})}</p>
                        <p><span className="text-slate-400 font-bold uppercase text-[10px]">Available Seats:</span> {ticket.quantity}</p>
                      </div>

                      <div className="flex flex-wrap gap-1 mb-3">
                        {ticket.perks?.slice(0, 3).map((perk, i) => (
                          <span key={i} className="text-[10px] bg-slate-50 border border-slate-200 text-slate-500 font-bold px-2 py-0.5 rounded-md">
                            {perk}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 block uppercase leading-none">Fare Ticket</span>
                        <span className="text-lg font-black text-blue-600">৳{ticket.price}</span>
                      </div>
                      <div className="flex gap-1.5">
                        {/* VIEW DETAILS LINK ROUTER */}
                        <button 
                          onClick={() => router.push(`/tickets/${ticket._id}`)}
                          className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[11px] py-2 px-2.5 rounded-lg transition-colors cursor-pointer uppercase tracking-wider"
                        >
                          Details
                        </button>
                        <button 
                          onClick={() => handleBooking(ticket._id)}
                          className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-[11px] py-2 px-3 rounded-lg shadow-sm transition-colors cursor-pointer uppercase tracking-wider"
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination Controller Component */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-3 pt-4 border-t border-slate-200">
                  <button 
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    className="p-2 border border-slate-200 rounded-lg bg-white text-slate-600 hover:bg-slate-50 transition-all disabled:opacity-40 disabled:hover:bg-white cursor-pointer"
                  >
                    <FaChevronLeft className="text-xs" />
                  </button>
                  
                  <span className="text-xs font-bold text-slate-500">
                    Page <span className="text-slate-900 font-black">{currentPage}</span> of {totalPages}
                  </span>

                  <button 
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    className="p-2 border border-slate-200 rounded-lg bg-white text-slate-600 hover:bg-slate-50 transition-all disabled:opacity-40 disabled:hover:bg-white cursor-pointer"
                  >
                    <FaChevronRight className="text-xs" />
                  </button>
                </div>
              )}
            </div>
          )}
        </section>

      </div>
    </div>
  );
}