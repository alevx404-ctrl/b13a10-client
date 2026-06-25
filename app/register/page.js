"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import Link from "next/link";
import API from "@/utils/api";
import { toast } from "react-hot-toast";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";

export default function Register() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      // 1. Submit credentials directly to your backend endpoint
      const res = await API.post("/users/register", data);
      
      // 2. Automatically save session metadata on success
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user || res.data));
      
      toast.success("Account created successfully!");
      window.location.href = "/"; // Force page reload to refresh navbar context
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md w-full mx-auto mt-12 p-6 bg-white border border-slate-200 rounded-xl shadow-sm transition-colors duration-200">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Create your Account</h2>
        <p className="text-sm text-slate-500 mt-1">Join AeroTransit to book transit routes instantly.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Name Field */}
        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Full Name</label>
          <div className="relative flex items-center">
            <FaUser className="absolute left-3 text-slate-400 text-sm" />
            <input
              type="text"
              className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-900 focus:outline-none focus:border-blue-500 font-medium"
              placeholder="John Doe"
              {...register("name", { required: "Name is required" })}
            />
          </div>
          {errors.name && <p className="text-xs text-red-500 mt-1 font-medium">{errors.name.message}</p>}
        </div>

        {/* Email Field */}
        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Email Address</label>
          <div className="relative flex items-center">
            <FaEnvelope className="absolute left-3 text-slate-400 text-sm" />
            <input
              type="email"
              className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-900 focus:outline-none focus:border-blue-500 font-medium"
              placeholder="you@example.com"
              {...register("email", { required: "Email is required" })}
            />
          </div>
          {errors.email && <p className="text-xs text-red-500 mt-1 font-medium">{errors.email.message}</p>}
        </div>

        {/* Password Field */}
        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Password</label>
          <div className="relative flex items-center">
            <FaLock className="absolute left-3 text-slate-400 text-sm" />
            <input
              type="password"
              className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-900 focus:outline-none focus:border-blue-500 font-medium"
              placeholder="••••••••"
              {...register("password", { required: "Password is required", minLength: { value: 6, message: "Minimum 6 characters" } })}
            />
          </div>
          {errors.password && <p className="text-xs text-red-500 mt-1 font-medium">{errors.password.message}</p>}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg text-sm transition-colors shadow-sm cursor-pointer mt-2 disabled:opacity-50"
        >
          {loading ? "Creating Account..." : "Register"}
        </button>
      </form>

      <p className="text-center text-xs text-slate-500 mt-6 font-medium">
        Already have an account?{" "}
        <Link href="/login" className="text-blue-600 hover:underline font-bold">
          Login here
        </Link>
      </p>
    </div>
  );
}