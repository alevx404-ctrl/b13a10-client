"use client";

import React, { useState } from "react";
import ManageTickets from "./ManageTickets";
import ManageUsers from "./ManageUsers";
import AdvertiseTickets from "./AdvertiseTickets";
import {
  FaTicketAlt,
  FaUsers,
  FaBullhorn,
  FaSignOutAlt,
} from "react-icons/fa";

export default function AdminDashboard({ user, handleLogout }) {
  const [activeTab, setActiveTab] = useState("tickets");

  const renderActiveComponent = () => {
    switch (activeTab) {
      case "tickets":
        return <ManageTickets />;

      case "users":
        return <ManageUsers currentUserId={user?._id || user?.id} />;

      case "advertise":
        return <AdvertiseTickets />;

      default:
        return <ManageTickets />;
    }
  };

  const navItems = [
    {
      id: "tickets",
      label: "Manage Tickets",
      icon: <FaTicketAlt />,
    },
    {
      id: "users",
      label: "Manage Users",
      icon: <FaUsers />,
    },
    {
      id: "advertise",
      label: "Advertisements",
      icon: <FaBullhorn />,
    },
  ];

  const pageTitles = {
    tickets: "Ticket Management",
    users: "User Management",
    advertise: "Advertisement Management",
  };

  const pageDescriptions = {
    tickets: "Review, approve, or reject ticket listings submitted by vendors.",
    users: "Manage platform users, vendors, and administrator permissions.",
    advertise: "Control which approved tickets appear in promotional sections.",
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-100">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white border-r border-slate-200 flex flex-col p-5 shadow-sm">
        <div className="mb-8">
          <h1 className="text-2xl font-black text-blue-600">
            AeroTransit
          </h1>

          <p className="text-xs text-slate-500 mt-1 font-medium">
            Platform Administration
          </p>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                activeTab === item.id
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div className="border-t border-slate-200 pt-4 mt-4">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold text-red-600 hover:bg-red-50 transition-all cursor-pointer"
          >
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-6 md:p-8 overflow-y-auto">
        <header className="mb-8 bg-white rounded-xl p-5 shadow-sm border border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-3xl font-black text-slate-900">
                {pageTitles[activeTab]}
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                {pageDescriptions[activeTab]}
              </p>

              <p className="text-xs text-slate-400 mt-2">
                Logged in as: {user?.email}
              </p>
            </div>

            <span className="text-xs font-bold uppercase tracking-wider bg-blue-100 text-blue-700 px-4 py-2 rounded-full self-start">
              Administrator
            </span>
          </div>
        </header>

        <div>
          {renderActiveComponent()}
        </div>
      </main>
    </div>
  );
}