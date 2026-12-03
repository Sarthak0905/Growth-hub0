"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { AppLayout } from "@/components/layout/AppLayout";
import {
  Users,
  Star,
  MessageSquare,
  Zap,
  Calendar,
  ChevronDown,
  ArrowUpRight,
  TrendingUp,
} from "lucide-react";
import { LeadItem, ReviewItem } from "@/lib/types";

export default function DashboardPage() {
  const [leads, setLeads] = useState<LeadItem[]>([]);
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [dateRange, setDateRange] = useState("Last 30 days");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [leadsRes, reviewsRes] = await Promise.all([
          fetch("/api/leads?limit=10"),
          fetch("/api/reviews?limit=10"),
        ]);
        const leadsData = await leadsRes.json();
        const reviewsData = await reviewsRes.json();
        if (leadsData.leads) setLeads(leadsData.leads);
        if (reviewsData.reviews) setReviews(reviewsData.reviews);
      } catch (err) {
        console.error("Failed to load dashboard data:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // Trend chart points
  const trendPoints = [
    { label: "Oct 22", val: 4, x: 30, y: 155 },
    { label: "Oct 25", val: 6, x: 90, y: 140 },
    { label: "Oct 28", val: 5, x: 150, y: 148 },
    { label: "Oct 31", val: 8, x: 210, y: 125 },
    { label: "Nov 3", val: 11, x: 270, y: 100 },
    { label: "Nov 6", val: 9, x: 330, y: 115 },
    { label: "Nov 9", val: 12, x: 390, y: 92 },
    { label: "Nov 12", val: 10, x: 450, y: 108 },
    { label: "Nov 15", val: 14, x: 510, y: 75 },
    { label: "Nov 18", val: 18, x: 570, y: 40 },
  ];

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
              Welcome back,
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Growth Hub
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Manage your leads, reviews and grow your business — all in one place.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200/90 rounded-xl shadow-xs hover:bg-slate-50 transition-colors">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              <span>{dateRange}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </div>
        </div>

        {/* 4 Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Total Leads */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500">Total Leads</p>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-2xl font-extrabold text-slate-900">48</span>
                  <span className="inline-flex items-center text-[11px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md">
                    ↑ +33%
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Average Rating */}
          <div className="bg-[#F0FDF4]/60 p-5 rounded-2xl border border-emerald-100 shadow-xs flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100/70 border border-emerald-200/60 flex items-center justify-center text-emerald-600">
                <Star className="w-5 h-5 fill-emerald-600" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-600">Average Rating</p>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-2xl font-extrabold text-slate-900">4.6</span>
                  <span className="inline-flex items-center text-[11px] font-bold text-emerald-600 bg-white/80 px-1.5 py-0.5 rounded-md border border-emerald-200/60">
                    ↑ +0.3
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Total Reviews */}
          <div className="bg-[#FAF5FF]/60 p-5 rounded-2xl border border-purple-100 shadow-xs flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-100/70 border border-purple-200/60 flex items-center justify-center text-purple-600">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-600">Total Reviews</p>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-2xl font-extrabold text-slate-900">124</span>
                  <span className="inline-flex items-center text-[11px] font-bold text-emerald-600 bg-white/80 px-1.5 py-0.5 rounded-md border border-purple-200/60">
                    ↑ +28%
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 4: Response within 15 min */}
          <div className="bg-[#FEFCE8]/70 p-5 rounded-2xl border border-amber-100 shadow-xs flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-100/70 border border-amber-200/60 flex items-center justify-center text-amber-600">
                <Zap className="w-5 h-5 fill-amber-500" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-600">Response within 15 min</p>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-2xl font-extrabold text-slate-900">72%</span>
                  <span className="inline-flex items-center text-[11px] font-bold text-emerald-600 bg-white/80 px-1.5 py-0.5 rounded-md border border-amber-200/60">
                    ↑ +12%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Section: Leads Trend & Reviews Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Leads Trend Chart */}
          <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-slate-900">Leads Trend</h2>
              <span className="text-xs text-slate-400 font-medium">Daily Inflow</span>
            </div>

            {/* Responsive SVG Chart */}
            <div className="relative w-full h-56 pt-2 select-none">
              <svg viewBox="0 0 600 200" className="w-full h-full overflow-visible">
                <defs>
                  <linearGradient id="leadTrendGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563EB" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#2563EB" stopOpacity="0.00" />
                  </linearGradient>
                </defs>

                {/* Grid horizontal lines */}
                {[0, 5, 10, 15, 20].map((val, idx) => {
                  const y = 175 - idx * 35;
                  return (
                    <g key={val}>
                      <line
                        x1="30"
                        y1={y}
                        x2="590"
                        y2={y}
                        stroke="#F1F5F9"
                        strokeDasharray="3 3"
                        strokeWidth="1"
                      />
                      <text
                        x="15"
                        y={y + 4}
                        fill="#94A3B8"
                        fontSize="10"
                        textAnchor="end"
                        fontWeight="500"
                      >
                        {val}
                      </text>
                    </g>
                  );
                })}

                {/* Area under curve */}
                <path
                  d="M 30 155 Q 60 145 90 140 T 150 148 T 210 125 T 270 100 T 330 115 T 390 92 T 450 108 T 510 75 T 570 40 L 570 175 L 30 175 Z"
                  fill="url(#leadTrendGradient)"
                />

                {/* Spline curve line */}
                <path
                  d="M 30 155 Q 60 145 90 140 T 150 148 T 210 125 T 270 100 T 330 115 T 390 92 T 450 108 T 510 75 T 570 40"
                  fill="none"
                  stroke="#2563EB"
                  strokeWidth="2.75"
                  strokeLinecap="round"
                />

                {/* Data points */}
                {trendPoints.map((pt, i) => (
                  <g key={i} className="cursor-pointer group">
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="4"
                      fill="#2563EB"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                    <text
                      x={pt.x}
                      y="194"
                      fill="#94A3B8"
                      fontSize="9.5"
                      textAnchor="middle"
                      fontWeight="500"
                    >
                      {pt.label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>

          {/* Reviews Overview */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900 mb-4">Reviews Overview</h2>
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl font-extrabold text-slate-900">4.6</span>
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="text-xs text-slate-400 ml-1">Average Rating</span>
                </div>
                <div className="text-right">
                  <span className="text-xl font-bold text-slate-900">124</span>
                  <p className="text-[11px] text-slate-400">Total Reviews</p>
                </div>
              </div>

              {/* Progress bars */}
              <div className="mt-5 space-y-2.5">
                {[
                  { stars: 5, pct: 68 },
                  { stars: 4, pct: 20 },
                  { stars: 3, pct: 7 },
                  { stars: 2, pct: 3 },
                  { stars: 1, pct: 2 },
                ].map((item) => (
                  <div key={item.stars} className="flex items-center gap-3 text-xs">
                    <div className="flex items-center gap-1 w-7 text-slate-600 font-semibold">
                      <span>{item.stars}</span>
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    </div>
                    <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-600 rounded-full transition-all duration-500"
                        style={{ width: `${item.pct}%` }}
                      />
                    </div>
                    <span className="w-8 text-right text-slate-500 text-[11px] font-medium">
                      {item.pct}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500">Positive sentiment</span>
              <span className="font-bold text-emerald-600">88% Satisfaction</span>
            </div>
          </div>
        </div>

        {/* Bottom Section: Recent Leads & Recent Reviews */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Leads */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-slate-900">Recent Leads</h2>
              <Link
                href="/leads"
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1"
              >
                View all →
              </Link>
            </div>

            <div className="space-y-3.5">
              {[
                {
                  name: "Rohan Mehta",
                  source: "Website Form",
                  time: "5 minutes ago",
                  badge: "New",
                  badgeStyle: "bg-blue-50 text-blue-600 border border-blue-100",
                  initial: "R",
                  avatarBg: "bg-blue-100 text-blue-600",
                },
                {
                  name: "Priya Sharma",
                  source: "Google Profile",
                  time: "28 minutes ago",
                  badge: "In Progress",
                  badgeStyle: "bg-amber-50 text-amber-600 border border-amber-100",
                  initial: "P",
                  avatarBg: "bg-purple-100 text-purple-600",
                },
                {
                  name: "Amit Verma",
                  source: "WhatsApp",
                  time: "1 hour ago",
                  badge: "New",
                  badgeStyle: "bg-blue-50 text-blue-600 border border-blue-100",
                  initial: "A",
                  avatarBg: "bg-emerald-100 text-emerald-600",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-full ${item.avatarBg} flex items-center justify-center font-bold text-xs`}
                    >
                      {item.initial}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800">{item.name}</p>
                      <p className="text-[11px] text-slate-400">
                        {item.source} · {item.time}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`text-[11px] font-semibold px-2.5 py-1 rounded-md ${item.badgeStyle}`}
                  >
                    {item.badge}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Reviews */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-slate-900">Recent Reviews</h2>
              <Link
                href="/reviews"
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1"
              >
                View all →
              </Link>
            </div>

            <div className="space-y-3.5">
              {[
                {
                  name: "Sneha Kapoor",
                  platform: "Google",
                  time: "2 hours ago",
                  stars: 5,
                  badge: "Resolved",
                  badgeStyle: "bg-emerald-50 text-emerald-600 border border-emerald-100",
                  initial: "S",
                  avatarBg: "bg-blue-100 text-blue-600",
                },
                {
                  name: "Vikram Singh",
                  platform: "Feedback Form",
                  time: "5 hours ago",
                  stars: 5,
                  badge: "In Progress",
                  badgeStyle: "bg-amber-50 text-amber-600 border border-amber-100",
                  initial: "V",
                  avatarBg: "bg-purple-100 text-purple-600",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-full ${item.avatarBg} flex items-center justify-center font-bold text-xs`}
                    >
                      {item.initial}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800">{item.name}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <div className="flex items-center text-amber-400">
                          {Array.from({ length: item.stars }).map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-amber-400" />
                          ))}
                        </div>
                        <span className="text-[11px] text-slate-400">
                          {item.platform} · {item.time}
                        </span>
                      </div>
                    </div>
                  </div>
                  <span
                    className={`text-[11px] font-semibold px-2.5 py-1 rounded-md ${item.badgeStyle}`}
                  >
                    {item.badge}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
