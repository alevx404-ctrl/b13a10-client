"use client";
import React, { useEffect, useState } from "react";
import API from "@/utils/api";
import { toast } from "react-hot-toast";
import { FaShieldAlt, FaUserCheck, FaUserShield, FaUserTag } from "react-icons/fa";

export default function ManageUsers({ currentUserId }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const res = await API.get("/users");
      const dataArray = Array.isArray(res.data) ? res.data : [];
      setUsers(dataArray);
    } catch (err) { 
      toast.error("Failed to query user records lists."); 
    } finally { 
      setLoading(false); 
    }
  };

  useEffect(() => { 
    fetchUsers(); 
  }, []);

  // 🛡️ Dual-State Fraud Toggle Endpoint Route Map
  const toggleFraudStatus = async (userId, currentFraudState) => {
    try {
      await API.patch(`/users/${userId}/toggle-fraud`, { isFraud: !currentFraudState });
      
      if (currentFraudState) {
        toast.success("Account probation lifted successfully.");
      } else {
        toast.error("Account flagged for fraud. Core actions restricted.");
      }
      
      setUsers((prev) =>
        prev.map((u) => (u._id === userId ? { ...u, isFraud: !currentFraudState } : u))
      );
    } catch (err) {
      toast.error("Execution error on backend fraud pipeline logic.");
    }
  };

  if (loading) return <div className="text-center py-12 text-slate-400 animate-pulse font-medium">Syncing profile states...</div>;

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-5">
      <h2 className="text-xl font-bold text-slate-900 tracking-tight mb-4">Manage User Accounts</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
              <th className="py-3 px-4">Name</th>
              <th className="py-3 px-4">Email</th>
              <th className="py-3 px-4">Role</th>
              <th className="py-3 px-4">Security Status</th>
              <th className="py-3 px-4 text-center">Manage Permissions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
            {users
              .filter((u) => u._id !== currentUserId)
              .map((u) => (
                <tr key={u._id} className="hover:bg-slate-50/50">
                  <td className="py-3 px-4 text-slate-900 font-bold">{u.name}</td>
                  <td className="py-3 px-4 text-xs font-mono text-slate-500">{u.email}</td>
                  <td className="py-3 px-4">
                    <span className="bg-slate-100 text-slate-700 text-xs px-2 py-0.5 rounded capitalize font-bold">
                      {u.role || "user"}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded ${
                      u.isFraud ? "bg-red-100 text-red-700" : "bg-emerald-100 text-emerald-700"
                    }`}>
                      {u.isFraud ? "Flagged Fraud" : "Active Verified"}
                    </span>
                  </td>
                  
                  {/* Updated Action Columns */}
                  <td className="py-3 px-4 flex items-center justify-center gap-2">
                    {u._id !== currentUserId && (
                      <>
                        {/* 🛡️ Fraud Toggle Button */}
                        <button
                          onClick={() => toggleFraudStatus(u._id, u.isFraud)}
                          className={`text-xs px-2.5 py-1.5 rounded-lg font-bold cursor-pointer transition-all inline-flex items-center gap-1 ${
                            u.isFraud ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100" : "bg-red-50 text-red-600 hover:bg-red-100"
                          }`}
                        >
                          {u.isFraud ? <FaUserCheck size={11} /> : <FaShieldAlt size={11} />}
                          {u.isFraud ? "Unflag" : "Flag Fraud"}
                        </button>

                        {/* 🚚 Promote to Vendor Button */}
                        {u.role !== "vendor" && u.role !== "admin" && (
                          <button
                            onClick={async () => {
                              try {
                                await API.patch(`/users/${u._id}/role`, { role: "vendor" });
                                toast.success(`${u.name} is now an official Vendor!`);
                                fetchUsers(); // Refresh table data
                              } catch (err) { toast.error("Failed to promote user."); }
                            }}
                            className="bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs px-2.5 py-1.5 rounded-lg font-bold cursor-pointer transition-all flex items-center gap-1"
                          >
                            <FaUserTag size={11} /> Make Vendor
                          </button>
                        )}

                        {/* 👑 Promote to Admin Button */}
                        {u.role !== "admin" && (
                          <button
                            onClick={async () => {
                              try {
                                await API.patch(`/users/${u._id}/role`, { role: "admin" });
                                toast.success(`${u.name} has been elevated to Admin!`);
                                fetchUsers(); // Refresh table data
                              } catch (err) { toast.error("Failed to elevate user."); }
                            }}
                            className="bg-purple-50 text-purple-700 hover:bg-purple-100 text-xs px-2.5 py-1.5 rounded-lg font-bold cursor-pointer transition-all flex items-center gap-1"
                          >
                            <FaUserShield size={11} /> Make Admin
                          </button>
                        )}
                      </>
                    )}
                  </td>

                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}