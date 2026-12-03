"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Users,
  Star,
  ArrowUpRight,
} from "lucide-react";
import { SilentboomLogo } from "@/components/common/SilentboomLogo";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("roto_admin@rotoenergy.com");
  const [password, setPassword] = useState("••••••••");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      router.push("/");
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4 sm:p-8 lg:p-12">
      <div className="w-full max-w-5xl bg-white rounded-3xl border border-slate-200/80 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
        {/* Left Column: Brand & Hero Illustration */}
        <div className="p-8 sm:p-12 lg:p-14 flex flex-col justify-between relative bg-gradient-to-b from-white to-blue-50/20 overflow-hidden">
          {/* Brand Logo with Real SilentBoom Image */}
          <div>
            <SilentboomLogo theme="light" size="md" />
          </div>

          {/* Hero Typography */}
          <div className="my-10 space-y-4">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.15]">
              Your business,
              <br />
              growing in
              <br />
              <span className="text-blue-600">one place.</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 font-medium max-w-sm leading-relaxed">
              Stay on top of every lead, every review, and every opportunity.
            </p>
          </div>

          {/* Graphic: Curved Path with Feature Nodes */}
          <div className="relative pt-8 pb-4 select-none">
            <svg viewBox="0 0 400 120" className="w-full h-auto overflow-visible">
              <defs>
                <linearGradient id="curveGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#2563EB" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#2563EB" stopOpacity="1" />
                </linearGradient>
              </defs>

              {/* Curved line */}
              <path
                d="M 20 90 Q 120 70 200 65 T 360 25"
                fill="none"
                stroke="url(#curveGradient)"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>

            {/* Nodes */}
            <div className="absolute inset-0 flex items-center justify-between px-2 sm:px-6 pointer-events-none">
              {/* Node 1: Users */}
              <div className="w-10 h-10 rounded-full bg-white border border-slate-200/90 shadow-md flex items-center justify-center text-slate-600 transform translate-y-6 sm:translate-y-8">
                <Users className="w-4 h-4 text-slate-600" />
              </div>

              {/* Node 2: Star */}
              <div className="w-10 h-10 rounded-full bg-white border border-slate-200/90 shadow-md flex items-center justify-center text-slate-600 transform translate-y-2 sm:translate-y-3">
                <Star className="w-4 h-4 text-slate-600" />
              </div>

              {/* Node 3: Mail */}
              <div className="w-10 h-10 rounded-full bg-white border border-slate-200/90 shadow-md flex items-center justify-center text-slate-600 transform -translate-y-1 sm:-translate-y-2">
                <Mail className="w-4 h-4 text-slate-600" />
              </div>

              {/* Node 4: Arrow Solid Blue */}
              <div className="w-10 h-10 rounded-full bg-blue-600 text-white shadow-lg flex items-center justify-center transform -translate-y-7 sm:-translate-y-9">
                <ArrowUpRight className="w-5 h-5 text-white stroke-[2.5]" />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Sign In Card */}
        <div className="p-8 sm:p-12 lg:p-14 bg-slate-50/50 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-slate-200/80">
          <div className="w-full max-w-sm mx-auto bg-white p-7 sm:p-8 rounded-3xl border border-slate-200/90 shadow-xs space-y-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                Welcome back
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Sign in to your Growth Hub workspace.
              </p>
            </div>

            <form onSubmit={handleSignIn} className="space-y-4">
              {/* Email */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full pl-10 pr-3.5 py-2.5 text-xs bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-2.5 text-xs bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="p-1.5 text-slate-400 hover:text-slate-600 absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between text-xs pt-0.5">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded-md border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-slate-600 font-medium">Remember me</span>
                </label>

                <button
                  type="button"
                  onClick={() => alert("Password reset link sent to your email.")}
                  className="font-semibold text-blue-600 hover:text-blue-700"
                >
                  Forgot password?
                </button>
              </div>

              {/* Sign In Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs hover:shadow-md transition-all flex items-center justify-center"
              >
                {loading ? "Signing in..." : "Sign in"}
              </button>
            </form>

            {/* Footer */}
            <p className="text-[11px] text-slate-400 text-center pt-2 border-t border-slate-100">
              New to Growth Hub? Use the{" "}
              <span className="font-semibold text-slate-700">invite link</span> sent by
              Silentboom.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
