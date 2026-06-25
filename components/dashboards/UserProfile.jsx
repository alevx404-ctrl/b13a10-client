import React from "react";
import { FaUserShield, FaIdCard, FaEnvelope } from "react-icons/fa";

export default function UserProfile({ user }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 max-w-2xl">
      <h2 className="text-xl font-bold text-slate-900 tracking-tight mb-4 border-b border-slate-100 pb-2">Profile Information</h2>
      <div className="flex flex-col sm:flex-row items-center gap-6">
        <div className="w-20 h-20 bg-blue-50 border border-blue-200 text-blue-600 font-bold text-3xl rounded-full flex items-center justify-center uppercase shadow-sm">
          {user.name ? user.name[0] : "A"}
        </div>
        <div className="space-y-3 flex-grow w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-medium">
            <div className="bg-slate-50 border border-slate-100 p-3 rounded-lg">
              <span className="text-xs font-bold text-slate-400 uppercase block mb-0.5">Full Name</span>
              <span className="text-slate-800 flex items-center gap-2"><FaIdCard className="text-slate-400" /> {user.name}</span>
            </div>
            <div className="bg-slate-50 border border-slate-100 p-3 rounded-lg">
              <span className="text-xs font-bold text-slate-400 uppercase block mb-0.5">Email Address</span>
              <span className="text-slate-800 flex items-center gap-2"><FaEnvelope className="text-slate-400" /> {user.email}</span>
            </div>
            <div className="bg-slate-50 border border-slate-100 p-3 rounded-lg sm:col-span-2">
              <span className="text-xs font-bold text-slate-400 uppercase block mb-0.5">Access Role permissions</span>
              <span className="text-slate-800 flex items-center gap-2 capitalize"><FaUserShield className="text-blue-500" /> {user.role} Account</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}