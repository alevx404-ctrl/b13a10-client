"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client"; // 👈 Connect your Better Auth client

export default function ProtectedRoute({ children, allowedRoles = [] }) {
  const router = useRouter();
  const [verified, setVerified] = useState(false);

  // 1. Live stream the Better Auth cookie state
  const { data: session, isPending: sessionLoading } = authClient.useSession();

  useEffect(() => {
    // ⏳ Wait until Better Auth finishes parsing session tokens from cookies
    if (sessionLoading) return;

    const token = localStorage.getItem("token");
    const localUser = JSON.parse(localStorage.getItem("user") || "{}");

    // 2. Identify active user session context from whichever engine is authenticated
    const activeUser = session?.user || localUser;
    const isAuthenticated = !!session || !!token;

    if (!isAuthenticated) {
      router.push("/login");
      return;
    }

    // Role-based verification guard filter check
    const currentRole = activeUser?.role || "user";
    if (allowedRoles.length > 0 && !allowedRoles.includes(currentRole)) {
      router.push("/"); // Direct bad permission structures back to homepage
      return;
    }

    setVerified(true);
  }, [router, session, sessionLoading, allowedRoles]);

  // Render pulsing loader while validation pipeline resolves
  if (sessionLoading || !verified) {
    return (
      <div className="text-center py-24 text-slate-400 text-sm font-medium animate-pulse">
        Verifying credential authorizations...
      </div>
    );
  }

  return children;
}