"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { FaTicketAlt, FaBars, FaTimes, FaSignOutAlt, FaChevronDown } from "react-icons/fa";
import { authClient } from "@/lib/auth-client"; // 👈 Better Auth Integration

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession(); // 👈 Live Reactive Session Hook

  // Hybrid Custom System Auth States
  const [customUser, setCustomUser] = useState(null);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    // Check if traditional credentials exist alongside Better Auth
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setCustomUser(JSON.parse(storedUser));
      } catch (e) {
        setCustomUser(null);
      }
    }

    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [mobileMenuOpen]);

const handleLogout = async () => {
  setDropdownOpen(false);
  setMobileMenuOpen(false);
  
  try {
    // 1. Attempt remote or session sign out gracefully
    await authClient.signOut(); 
  } catch (error) {
    // 2. Log a clean, brief warning instead of passing the full error object with its trace
    console.warn("⚠️ Auth server unreachable. Logging out locally.");
  }
  
  // 3. Clear local custom system client storage tokens (Guaranteed execution path)
  localStorage.removeItem("user");
  localStorage.removeItem("token");
  
  // 4. Force state reset via window refresh context
  window.location.reload(); 
};

  const isActive = (path) => pathname === path;

  // Global Unified Variables derived from either source
  const isLoggedIn = session || customUser;
  const userName = session ? session.user.name : (customUser?.name || "User");
  const userImage = session ? session.user.image : customUser?.image;

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-slate-100 h-16 flex items-center justify-between px-6 md:px-12 shadow-xs">
        
        {/* Brand Logo - Unified Multi-Modal Identity */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="bg-blue-600 text-white p-2 rounded-xl shadow-xs group-hover:scale-105 transition-transform">
            <FaTicketAlt className="text-base" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-black text-lg tracking-tight text-slate-900">
              Aero<span className="text-blue-600">Transit</span>
            </span>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">
              Bus • Train • Flight • Launch
            </span>
          </div>
        </Link>

        {/* Desktop Menu Navigation Links with Active State Underlines */}
        <div className="hidden md:flex items-center gap-8 text-sm font-bold h-full">
          <Link 
            href="/" 
            className={`transition-colors flex items-center h-full relative ${
              isActive("/") ? "text-blue-600" : "text-slate-600 hover:text-blue-600"
            }`}
          >
            Home
            {isActive("/") && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />}
          </Link>
          
          <Link 
            href="/tickets" 
            className={`transition-colors flex items-center h-full relative ${
              isActive("/tickets") ? "text-blue-600" : "text-slate-600 hover:text-blue-600"
            }`}
          >
            All Tickets
            {isActive("/tickets") && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />}
          </Link>
          
          {isLoggedIn && (
            <Link 
              href="/dashboard" 
              className={`transition-colors flex items-center h-full relative ${
                pathname.startsWith("/dashboard") ? "text-blue-600" : "text-slate-600 hover:text-blue-600"
              }`}
            >
              Dashboard
              {pathname.startsWith("/dashboard") && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />}
            </Link>
          )}
        </div>

        {/* Desktop Auth State Block - Decluttered */}
        <div className="hidden md:flex items-center gap-4">
          {isPending ? (
            <div className="h-8 w-24 bg-slate-100 animate-pulse rounded-full border border-slate-100" />
          ) : isLoggedIn ? (
            <div className="relative" ref={dropdownRef}>
              <button 
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2.5 text-sm font-bold text-slate-800 hover:bg-slate-50 pl-2 pr-3 py-1.5 rounded-full border border-slate-100 transition-all cursor-pointer"
              >
                {/* Dynamically Loaded User Initial or Google Profile Image Fallback */}
                {userImage ? (
                  <img 
                    src={userImage} 
                    alt="Profile" 
                    className="w-7 h-7 rounded-full object-cover border border-slate-200"
                  />
                ) : (
                  <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center font-black uppercase text-xs shadow-xs">
                    {userName ? userName[0] : "U"}
                  </div>
                )}
                <span className="max-w-[130px] truncate">{userName}</span>
                <FaChevronDown className={`text-[10px] text-slate-400 transition-transform duration-300 ${dropdownOpen ? 'rotate-180 text-blue-600' : ''}`} />
              </button>

              {/* Decluttered Logout Dropdown */}
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-44 bg-white border border-slate-100 rounded-2xl shadow-xl py-1.5 text-sm text-slate-700 z-50">
                  <button 
                    onClick={handleLogout} 
                    className="w-full text-left px-4 py-2.5 hover:bg-red-50 text-red-500 font-semibold transition-colors flex items-center gap-2.5 cursor-pointer"
                  >
                    <FaSignOutAlt className="text-xs" /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-3 text-sm font-bold">
              <Link href="/login" className="text-slate-600 hover:text-blue-600 px-3 py-2 transition-colors">Login</Link>
              <Link href="/register" className="bg-blue-600 text-white px-5 py-2.5 rounded-xl hover:bg-blue-700 transition-all shadow-md">Register</Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Open Switch */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-slate-700 text-lg p-2 hover:bg-slate-50 rounded-xl transition-colors focus:outline-none cursor-pointer z-50"
        >
          {mobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {/* Hardware Accelerated Mobile Drawer Overlay Panel */}
      <div className={`fixed inset-0 z-40 transition-visibility duration-300 ${mobileMenuOpen ? "visible" : "invisible"}`}>
        <div 
          className={`absolute inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity duration-300 ${mobileMenuOpen ? "opacity-100" : "opacity-0"}`} 
          onClick={() => setMobileMenuOpen(false)}
        />
        
        <div className={`absolute right-0 top-0 bottom-0 w-[280px] max-w-[85vw] bg-white shadow-2xl p-6 pt-20 flex flex-col justify-between transition-transform duration-300 ease-out transform ${mobileMenuOpen ? "translate-x-0" : "translate-x-full"}`}>
          <div className="flex flex-col gap-4 font-bold text-base text-slate-800">
            <Link href="/" onClick={() => setMobileMenuOpen(false)} className={`py-2 px-3 rounded-xl transition-colors ${isActive("/") ? "bg-blue-50 text-blue-600" : "hover:bg-slate-50"}`}>Home</Link>
            <Link href="/tickets" onClick={() => setMobileMenuOpen(false)} className={`py-2 px-3 rounded-xl transition-colors ${isActive("/tickets") ? "bg-blue-50 text-blue-600" : "hover:bg-slate-50"}`}>All Tickets</Link>
            {isLoggedIn && <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)} className={`py-2 px-3 rounded-xl transition-colors ${pathname.startsWith("/dashboard") ? "bg-blue-50 text-blue-600" : "hover:bg-slate-50"}`}>Dashboard</Link>}
          </div>
          
          <div className="border-t border-slate-100 pt-6">
            {isPending ? (
              <div className="h-10 w-full bg-slate-50 animate-pulse rounded-xl" />
            ) : isLoggedIn ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3 px-2">
                  {userImage ? (
                    <img 
                      src={userImage} 
                      alt="Profile" 
                      className="w-9 h-9 rounded-full object-cover border border-slate-200"
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-black uppercase text-sm">
                      {userName ? userName[0] : "U"}
                    </div>
                  )}
                  <div className="truncate">
                    <p className="font-bold text-sm text-slate-800 truncate">{userName}</p>
                    <p className="text-xs text-slate-400 truncate">Account Active</p>
                  </div>
                </div>
                <div className="pt-2">
                  <button onClick={handleLogout} className="w-full text-left text-red-500 font-bold flex items-center gap-2.5 py-2.5 px-3 rounded-xl hover:bg-red-50 text-sm cursor-pointer">
                    <FaSignOutAlt className="text-xs" /> Logout
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-2.5">
                <Link href="/login" onClick={() => setMobileMenuOpen(false)} className="w-full text-center text-slate-700 font-bold border border-slate-200 rounded-xl py-3 text-sm hover:bg-slate-50 transition-colors">Login</Link>
                <Link href="/register" onClick={() => setMobileMenuOpen(false)} className="w-full text-center bg-blue-600 text-white font-bold rounded-xl py-3 text-sm shadow-md">Register</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}