import React, { useState } from "react";
import { useForm } from "react-hook-form";
import API from "@/utils/api";
import { toast } from "react-hot-toast";

export default function AddTicket({ user, setActiveTab }) {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      // Parse perks comma patterns to string arrays
      const payload = {
        ...data,
        price: Number(data.price),
        quantity: Number(data.quantity),
        perks: data.perksRaw ? data.perksRaw.split(",").map(p => p.trim()) : [],
        vendorName: user.name,
        vendorEmail: user.email
      };

      await API.post("/tickets", payload);
      toast.success("Ticket saved to verification queue!");
      reset();
      setActiveTab("my-tickets"); // Bounce back to inventory list
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create ticket document.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 max-w-2xl">
      <h2 className="text-xl font-bold text-slate-900 tracking-tight mb-4 border-b border-slate-100 pb-2">Add New Transit Ticket</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-medium">
        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Ticket Title</label>
          <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2" placeholder="E.g., SilkCity Express Train" {...register("title", { required: true })} />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Transport Type</label>
          <select className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 cursor-pointer" {...register("transportType", { required: true })}>
            <option value="Bus">Bus</option><option value="Train">Train</option><option value="Flight">Flight</option><option value="Launch">Launch</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase mb-1">From Location</label>
          <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2" placeholder="Dhaka" {...register("from", { required: true })} />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase mb-1">To Location</label>
          <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2" placeholder="Sylhet" {...register("to", { required: true })} />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Fare Price (Unit)</label>
          <input type="number" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2" placeholder="1200" {...register("price", { required: true })} />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Stock Quantity</label>
          <input type="number" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2" placeholder="45" {...register("quantity", { required: true })} />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Departure Date & Time</label>
          <input type="datetime-local" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2" {...register("departureDateTime", { required: true })} />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Image CDN Link</label>
          <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2" placeholder="https://..." {...register("image")} />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Perks (Comma separated)</label>
          <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2" placeholder="AC, Wifi, Pillow, Water" {...register("perksRaw")} />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Vendor Name</label>
          <input type="text" className="w-full bg-slate-100 border border-slate-200 text-slate-500 rounded-lg px-3 py-2" value={user.name || ""} readOnly />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Vendor Email</label>
          <input type="text" className="w-full bg-slate-100 border border-slate-200 text-slate-500 rounded-lg px-3 py-2" value={user.email || ""} readOnly />
        </div>
        <button type="submit" disabled={loading} className="sm:col-span-2 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg transition-colors cursor-pointer mt-2">
          {loading ? "Saving Template..." : "Add Ticket"}
        </button>
      </form>
    </div>
  );
}