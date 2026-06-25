import React, { useEffect, useState } from "react";
import API from "@/utils/api";
import { toast } from "react-hot-toast";
import Swal from "sweetalert2";

export default function MyAddedTickets() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchVendorItems = async () => {
    try {
      // Assuming your backend supports filtering by role contextual authorization parameters
      const res = await API.get("/tickets");
      // Fallback local filtering for safety in case list isn't isolated by backend session yet
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      const filtered = res.data.filter(t => t.vendorEmail === user.email);
      setTickets(filtered);
    } catch (err) {
      toast.error("Failed to synchronize inventory maps.");
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchVendorItems(); }, []);

  const handleDelete = async (id) => {
    const confirmation = await Swal.fire({
      title: "Delete Ticket?",
      text: "This removal is irreversible.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#EF4444"
    });
    if (!confirmation.isConfirmed) return;

    try {
      await API.delete(`/tickets/${id}`);
      toast.success("Document purged successfully.");
      fetchVendorItems();
    } catch (err) { toast.error("Purge failure encountered."); }
  };

  if (loading) return <div className="text-center py-12 text-slate-400 animate-pulse">Syncing stock arrays...</div>;

  return (
    <div>
      <h2 className="text-xl font-bold text-slate-900 tracking-tight mb-4">My Added Tickets</h2>
      {tickets.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-slate-500 text-sm">No ticket documents cataloged.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tickets.map((t) => (
            <div key={t._id} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start gap-2 mb-1">
                  <h3 className="font-bold text-slate-900 tracking-tight text-base truncate">{t.title}</h3>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border uppercase ${
                    t.verificationStatus === "approved" ? "bg-green-50 border-green-200 text-green-600" :
                    t.verificationStatus === "rejected" ? "bg-red-50 border-red-200 text-red-600" : "bg-amber-50 border-amber-200 text-amber-600"
                  }`}>{t.verificationStatus || "pending"}</span>
                </div>
                <p className="text-xs text-slate-400 mb-2">{t.from} → {t.to}</p>
                <div className="bg-slate-50 rounded-lg p-2 border border-slate-100 text-xs text-slate-600 font-medium space-y-1">
                  <div>Fare: <span className="font-bold text-slate-900">৳{t.price}</span></div>
                  <div>Inventory: <span className="font-bold text-slate-900">{t.quantity} Left</span></div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4 pt-2 border-t border-slate-100">
                <button 
                  disabled={t.verificationStatus === "rejected"}
                  onClick={() => toast.success("Modifying template configurations...")}
                  className="bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-700 text-xs font-bold py-1.5 rounded transition-all cursor-pointer"
                >
                  Update
                </button>
                <button 
                  disabled={t.verificationStatus === "rejected"}
                  onClick={() => handleDelete(t._id)}
                  className="bg-red-50 hover:bg-red-100 text-red-600 disabled:opacity-40 text-xs font-bold py-1.5 rounded transition-all cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}