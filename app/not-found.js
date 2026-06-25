import Link from "next/link";
import { FaExclamationTriangle } from "react-icons/fa";

export default function NotFound() {
  return (
    <div className="max-w-md mx-auto text-center py-24 px-4">
      <div className="w-16 h-16 bg-amber-50 border border-amber-200 text-amber-500 rounded-full flex items-center justify-center text-2xl mx-auto mb-4 shadow-sm">
        <FaExclamationTriangle />
      </div>
      <h1 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">Route Blueprint Offline</h1>
      <p className="text-sm text-slate-500 mb-6">The destination tracking link you are querying does not map to an active endpoint matrix.</p>
      <Link href="/" className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold tracking-wider uppercase px-5 py-3 rounded-lg shadow-sm transition-colors">
        Return to Home Station
      </Link>
    </div>
  );
}