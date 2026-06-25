import React from "react";
import Link from "next/link";
import { FaTicketAlt, FaFacebook, FaCreditCard, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100 py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Column 1: Brand & Subtext Identity */}
        <div className="flex flex-col gap-3">
          <Link href="/" className="flex items-center gap-2.5 group w-fit">
            <div className="bg-blue-600 text-white p-1.5 rounded-lg shadow-2xs group-hover:scale-105 transition-transform">
              <FaTicketAlt className="text-sm" />
            </div>
            <span className="font-black text-base tracking-tight text-slate-900">
              Aero<span className="text-blue-600">Transit</span>
            </span>
          </Link>
          <p className="text-slate-500 text-xs md:text-sm leading-relaxed font-medium">
            Your premium, all-in-one smart booking transit platform across Bangladesh.
          </p>
        </div>

        {/* Column 2: Navigation Quick Links */}
        <div>
          <h4 className="text-slate-900 font-bold text-xs mb-4 uppercase tracking-widest">Quick Links</h4>
          <ul className="space-y-2.5 text-xs md:text-sm font-semibold text-slate-500">
            <li><Link href="/" className="hover:text-blue-600 transition-colors">Home</Link></li>
            <li><Link href="/tickets" className="hover:text-blue-600 transition-colors">All Tickets</Link></li>
            <li><a href="#" className="hover:text-blue-600 transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-blue-600 transition-colors">About Platform</a></li>
          </ul>
        </div>

        {/* Column 3: Contact Channels */}
        <div>
          <h4 className="text-slate-900 font-bold text-xs mb-4 uppercase tracking-widest">Contact Info</h4>
          <ul className="space-y-2.5 text-xs md:text-sm font-semibold text-slate-500">
            <li className="flex items-center gap-2 text-slate-500">
              <FaEnvelope className="text-slate-400 shrink-0" />
              <span className="truncate">support@aerotransit.com</span>
            </li>
            <li className="flex items-center gap-2 text-slate-500">
              <FaPhoneAlt className="text-slate-400 shrink-0" />
              <span>+880 1234 567890</span>
            </li>
            <li className="pt-1">
              <a href="#" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-bold">
                <FaFacebook className="text-sm" /> Facebook Page
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4: Gateway Details */}
        <div>
          <h4 className="text-slate-900 font-bold text-xs mb-4 uppercase tracking-widest">Payment Methods</h4>
          <p className="text-slate-500 text-xs md:text-sm mb-3.5 font-medium">Secured payments with instant real-time settlement processing.</p>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-100 rounded-lg px-2.5 py-1.5 text-slate-600 font-bold text-xs shadow-3xs">
              <FaCreditCard className="text-blue-600 text-sm" />
              <span>Stripe Gateway</span>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Legal Attribution Segment */}
      <div className="max-w-7xl mx-auto px-6 border-t border-slate-100 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400 font-semibold uppercase tracking-wider">
        <p>© 2026 AeroTransit. All rights reserved.</p>
      </div>
    </footer>
  );
}