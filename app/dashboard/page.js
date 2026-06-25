"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

// 🔑 Import Better Auth Client Helper
import { authClient } from "@/lib/auth-client";

// 🛡️ Import Protected Route Wrapper
import ProtectedRoute from "@/components/ProtectedRoute";

// 👑 Import Admin View
import AdminDashboard from "@/components/dashboards/AdminDashboard";

// Icons 
import { 
  FaUser, FaTicketAlt, FaHistory, FaPlusSquare, 
  FaTags, FaInbox, FaChartBar, FaTasks, FaUsers, FaBullhorn,
  FaShieldAlt, FaSignOutAlt 
} from "react-icons/fa";

// Sub-views
import UserProfile from "@/components/dashboards/UserProfile";
import MyBookedTickets from "@/components/dashboards/MyBookedTickets";
import TransactionHistory from "@/components/dashboards/TransactionHistory";
import AddTicket from "@/components/dashboards/AddTicket";
import MyAddedTickets from "@/components/dashboards/MyAddedTickets";
import RequestedBookings from "@/components/dashboards/RequestedBookings";
import RevenueOverview from "@/components/dashboards/RevenueOverview";
import ManageTickets from "@/components/dashboards/ManageTickets";
import ManageUsers from "@/components/dashboards/ManageUsers";
import AdvertiseTickets from "@/components/dashboards/AdvertiseTickets";

function DashboardConsole() {
  const router = useRouter();
  const [customUser, setCustomUser] = useState(null);
  const [localLoading, setLocalLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("profile");

  // 1. Live stream the Better Auth session token if it exists
  const { data: session, isPending: sessionLoading } = authClient.useSession();

  // 🔐 2. Read legacy user session directly from browser local storage on mount
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        setCustomUser(JSON.parse(storedUser));
      }
    } catch (err) {
      console.error("Failed to parse user session:", err);
    } finally {
      setLocalLoading(false);
    }
  }, []);

  // Combined User Matrix (Better Auth takes precedent, falls back to legacy)
  const user = session?.user || customUser;
  const loading = sessionLoading || localLoading;

  // 🚪 Clear credentials across BOTH engines and boot back to login screen
  const handleLogout = async () => {
    try {
      await authClient.signOut();
    } catch (err) {
      console.error("Better Auth signout error:", err);
    }
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    router.push("/login");
  };

  // ⏳ Strict guard clause for initial async credentials loading state
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-900 text-white">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-sm font-semibold tracking-wide text-slate-400">Verifying secure console credentials...</p>
        </div>
      </div>
    );
  }

  // 👮 1. THE ADMIN TRAFFIC COP (Bypasses regular sidebar layouts if user matches admin)
  if (user?.role === "admin") {
    return <AdminDashboard user={user} handleLogout={handleLogout} />;
  }

  // 🛡️ SYSTEM FRAUD LOCKDOWN SECURITY GATE
  if (user?.isFraud) {
    return (
      <div className="min-h-[80vh] bg-slate-50 flex items-center justify-center p-4 text-center">
        <div className="bg-white border border-red-200 rounded-2xl shadow-xl max-w-md w-full p-8 flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center text-red-600 mb-4 animate-bounce">
            <FaShieldAlt size={32} />
          </div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">Account Restricted</h1>
          <p className="text-sm text-slate-500 mt-2 leading-relaxed">
            Your profile has been flagged for system irregularities or fraud parameters by administration security. 
            All core transaction actions, publishing pipelines, and catalog features are disabled.
          </p>
          <div className="mt-6 pt-5 border-t border-slate-100 w-full">
            <p className="text-xs text-slate-400 font-mono mb-4">Reference ID: {user._id || user.id}</p>
            <button
              onClick={handleLogout}
              className="w-full bg-red-600 hover:bg-red-700 text-white text-sm font-bold py-2.5 px-4 rounded-xl cursor-pointer transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              <FaSignOutAlt /> Log Out Safely
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentRole = user?.role || "user";

  // Structural tab mapping configurations for sidebar interfaces
  const menuItems = {
    user: [
      { id: "profile", label: "Profile", icon: <FaUser /> },
      { id: "booked", label: "My Booked Tickets", icon: <FaTicketAlt /> },
      { id: "history", label: "Transaction History", icon: <FaHistory /> },
    ],
    vendor: [
      { id: "profile", label: "Vendor Profile", icon: <FaUser /> },
      { id: "add-ticket", label: "Add Ticket", icon: <FaPlusSquare /> },
      { id: "my-tickets", label: "My Added Tickets", icon: <FaTags /> },
      { id: "requests", label: "Requested Bookings", icon: <FaInbox /> },
      { id: "revenue", label: "Revenue Overview", icon: <FaChartBar /> },
    ],
  };

  const renderContentPanel = () => {
    switch (activeTab) {
      case "profile": return <UserProfile user={user} />;
      case "booked": return <MyBookedTickets />;
      case "history": return <TransactionHistory />;
      case "add-ticket": return <AddTicket user={user} setActiveTab={setActiveTab} />;
      case "my-tickets": return <MyAddedTickets />;
      case "requests": return <RequestedBookings />;
      case "revenue": return <RevenueOverview />;
      default: return <UserProfile user={user} />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 mt-6 flex flex-col md:flex-row gap-6">
      
      {/* Unified Responsive Navigation Sidebar Grid */}
      <aside className="w-full md:w-64 bg-white border border-slate-200 rounded-xl p-4 shadow-sm h-fit space-y-1">
        <div className="px-3 py-2 mb-2 border-b border-slate-100">
          <h1 className="text-lg font-black tracking-wider text-blue-600">AeroTransit</h1>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-1">Workspace</p>
          <p className="text-sm font-bold text-slate-800 capitalize mt-0.5">{currentRole} Portal</p>
        </div>
        
        {menuItems[currentRole]?.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold tracking-tight transition-all cursor-pointer ${
              activeTab === item.id
                ? "bg-blue-600 text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}

        <div className="pt-2 mt-2 border-t border-slate-100">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold text-red-500 hover:bg-red-50 transition-all cursor-pointer"
          >
            <FaSignOutAlt />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Dynamic Display View Window */}
      <section className="flex-grow min-w-0">
        {renderContentPanel()}
      </section>

    </div>
  );
}

// 🔒 Wrap everything securely with your custom ProtectedRoute wrapper component
export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardConsole />
    </ProtectedRoute>
  );
}