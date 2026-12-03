"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { AppLayout } from "@/components/layout/AppLayout";
import {
  Star,
  ShieldCheck,
  Download,
  Link as LinkIcon,
  Eye,
  Edit2,
  RotateCcw,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  Search,
  Lock,
  X,
  Send,
  Users,
  Filter,
} from "lucide-react";
import { ReviewItem } from "@/lib/types";

// Official Google 4-Color Icon
function GoogleIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      />
    </svg>
  );
}

// Crisp Authentic Vector QR Code Component
function QrCodeGraphic({ className = "w-16 h-16" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={`${className} text-slate-900 fill-current`}>
      {/* Top Left Finder */}
      <rect x="0" y="0" width="30" height="30" fill="currentColor" rx="3" />
      <rect x="5" y="5" width="20" height="20" fill="white" />
      <rect x="10" y="10" width="10" height="10" fill="currentColor" rx="1.5" />

      {/* Top Right Finder */}
      <rect x="70" y="0" width="30" height="30" fill="currentColor" rx="3" />
      <rect x="75" y="5" width="20" height="20" fill="white" />
      <rect x="80" y="10" width="10" height="10" fill="currentColor" rx="1.5" />

      {/* Bottom Left Finder */}
      <rect x="0" y="70" width="30" height="30" fill="currentColor" rx="3" />
      <rect x="5" y="75" width="20" height="20" fill="white" />
      <rect x="10" y="80" width="10" height="10" fill="currentColor" rx="1.5" />

      {/* Timing Patterns and Data Blocks */}
      <rect x="36" y="8" width="6" height="6" fill="currentColor" />
      <rect x="48" y="8" width="6" height="6" fill="currentColor" />
      <rect x="60" y="8" width="5" height="6" fill="currentColor" />

      <rect x="36" y="20" width="6" height="6" fill="currentColor" />
      <rect x="54" y="20" width="6" height="6" fill="currentColor" />

      <rect x="36" y="32" width="6" height="6" fill="currentColor" />
      <rect x="48" y="32" width="12" height="6" fill="currentColor" />

      <rect x="8" y="36" width="6" height="6" fill="currentColor" />
      <rect x="20" y="36" width="6" height="6" fill="currentColor" />
      <rect x="8" y="48" width="6" height="6" fill="currentColor" />
      <rect x="20" y="54" width="6" height="6" fill="currentColor" />

      <rect x="36" y="44" width="8" height="8" fill="currentColor" />
      <rect x="50" y="44" width="8" height="8" fill="currentColor" />
      <rect x="64" y="44" width="8" height="8" fill="currentColor" />
      <rect x="78" y="38" width="14" height="6" fill="currentColor" />
      <rect x="84" y="50" width="8" height="8" fill="currentColor" />

      <rect x="36" y="60" width="6" height="6" fill="currentColor" />
      <rect x="48" y="60" width="6" height="6" fill="currentColor" />
      <rect x="60" y="60" width="6" height="6" fill="currentColor" />

      <rect x="38" y="74" width="8" height="8" fill="currentColor" />
      <rect x="52" y="74" width="8" height="8" fill="currentColor" />
      <rect x="68" y="74" width="14" height="6" fill="currentColor" />
      <rect x="88" y="74" width="6" height="6" fill="currentColor" />

      <rect x="38" y="88" width="14" height="6" fill="currentColor" />
      <rect x="60" y="88" width="8" height="6" fill="currentColor" />
      <rect x="76" y="86" width="16" height="8" fill="currentColor" />
    </svg>
  );
}

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"all" | "public" | "private" | "leads">("all");
  const [search, setSearch] = useState("");
  const [sourceFilter, setSourceFilter] = useState("All");
  const [ratingFilter, setRatingFilter] = useState("All");
  const [repliedFilter, setRepliedFilter] = useState("All");
  const [dateRange, setDateRange] = useState("Last 30 Days");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Selected review for details / reply modal
  const [selectedReview, setSelectedReview] = useState<ReviewItem | null>(null);
  const [replyText, setReplyText] = useState("");
  const [copiedLink, setCopiedLink] = useState(false);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/reviews");
      const data = await res.json();
      if (data.reviews) {
        setReviews(data.reviews);
      }
    } catch (err) {
      console.error("Failed to load reviews:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  // Filter logic
  const filteredReviews = useMemo(() => {
    return reviews.filter((item) => {
      // Tab filter
      if (activeTab === "public" && item.source !== "Public") return false;
      if (activeTab === "private" && item.source !== "Private") return false;
      if (
        activeTab === "leads" &&
        !(item.email || item.phone || item.platform === "Feedback Form")
      ) {
        return false;
      }

      // Search filter
      const matchSearch =
        search === "" ||
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.comment.toLowerCase().includes(search.toLowerCase());

      // Source filter
      const matchSource =
        sourceFilter === "All" ||
        sourceFilter === "Source: All" ||
        item.source.toLowerCase() === sourceFilter.toLowerCase();

      // Rating filter
      const matchRating =
        ratingFilter === "All" ||
        ratingFilter === "Rating: All" ||
        item.rating === parseInt(ratingFilter.replace(/[^0-9]/g, ""), 10);

      // Replied filter
      const matchReplied =
        repliedFilter === "All" ||
        repliedFilter === "Replied: All" ||
        item.replied.toLowerCase() === repliedFilter.toLowerCase();

      return matchSearch && matchSource && matchRating && matchReplied;
    });
  }, [reviews, activeTab, search, sourceFilter, ratingFilter, repliedFilter]);

  // Pagination
  const totalPages = Math.ceil(filteredReviews.length / itemsPerPage) || 1;
  const paginatedReviews = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredReviews.slice(start, start + itemsPerPage);
  }, [filteredReviews, currentPage]);

  const handleCopyLink = () => {
    const url = typeof window !== "undefined" ? `${window.location.origin}/feedback` : "/feedback";
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleResetFilters = () => {
    setSearch("");
    setSourceFilter("All");
    setRatingFilter("All");
    setRepliedFilter("All");
    setCurrentPage(1);
  };

  const handleSendReply = async () => {
    if (!selectedReview) return;
    try {
      const res = await fetch(`/api/reviews/${selectedReview._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ replied: "Yes" }),
      });
      if (res.ok) {
        setSelectedReview(null);
        setReplyText("");
        fetchReviews();
      }
    } catch (err) {
      console.error("Reply error:", err);
    }
  };

  return (
    <AppLayout>
      <div className="space-y-5 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3">
            {/* Outline Star matching screenshot */}
            <Star className="w-6 h-6 sm:w-7 sm:h-7 text-blue-600 stroke-[1.75] fill-none flex-shrink-0 mt-0.5 sm:mt-0" />
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight leading-none">
                Reviews
              </h1>
              <p className="text-xs text-slate-500 mt-1 leading-normal">
                Manage Google reviews and customer feedback in one place.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 self-end sm:self-auto">
            <button className="flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200/90 rounded-xl shadow-2xs hover:bg-slate-50 transition-colors">
              <span>{dateRange}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </div>
        </div>

        {/* 4 Stat Cards Row (Desktop 4-col, Mobile 2x2 grid) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Average Rating */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col justify-between">
            <div className="flex items-center gap-1.5">
              <span className="text-2xl sm:text-3xl font-extrabold text-[#2563EB] tracking-tight">
                4.6
              </span>
              <Star className="w-5 h-5 fill-[#2563EB] text-[#2563EB] -mt-0.5" />
            </div>
            <p className="text-xs font-medium text-slate-500 mt-1.5">
              <span className="hidden sm:inline">Average Rating</span>
              <span className="sm:hidden">Avg. Rating</span>
            </p>
          </div>

          {/* Card 2: Total Reviews */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col justify-between">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              124
            </span>
            <p className="text-xs font-medium text-slate-500 mt-1.5">Total Reviews</p>
          </div>

          {/* Card 3: Public Reviews (with Google G icon) */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-2xl sm:text-3xl font-extrabold text-[#16A34A] tracking-tight">
                98
              </span>
              <GoogleIcon className="w-5 h-5" />
            </div>
            <p className="text-xs font-medium text-slate-500 mt-1.5">Public Reviews</p>
          </div>

          {/* Card 4: Private Feedback (with purple lock icon) */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-2xl sm:text-3xl font-extrabold text-[#7C3AED] tracking-tight">
                26
              </span>
              <Lock className="w-4 h-4 text-[#7C3AED] stroke-[2]" />
            </div>
            <p className="text-xs font-medium text-slate-500 mt-1.5">Private Feedback</p>
          </div>
        </div>

        {/* 2 Negative Reviews Saved Alert Banner */}
        <div className="p-3.5 px-4 bg-[#F0FDF4] border border-[#BBF7D0] rounded-2xl flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-emerald-100 flex items-center justify-center text-[#16A34A] flex-shrink-0">
            <ShieldCheck className="w-4 h-4 text-[#16A34A] stroke-[2]" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-[#14532D]">2 Negative Reviews Saved</h4>
            <p className="hidden sm:block text-[11px] text-[#166534] mt-0.5">
              Negative feedback identified and handled before it went public.
            </p>
          </div>
        </div>

        {/* Customer Feedback Form Banner Card */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/80 shadow-2xs">
          {/* Desktop & Mobile Responsive Container */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="flex items-start sm:items-center gap-4 sm:gap-5">
              {/* QR Code Graphic */}
              <div className="w-16 h-16 sm:w-18 sm:h-18 p-1.5 bg-white border border-slate-200 rounded-xl shadow-2xs flex items-center justify-center flex-shrink-0">
                <QrCodeGraphic className="w-full h-full" />
              </div>

              <div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">
                  Customer Feedback Form
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Get more reviews and feedback from your customers.
                </p>

                {/* Mobile action buttons right under title */}
                <div className="flex flex-col sm:hidden gap-2 mt-3">
                  <button
                    onClick={() => alert("QR Code downloaded as customer-feedback-qr.png")}
                    className="flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-600 bg-white border border-blue-200 rounded-xl shadow-2xs"
                  >
                    <Download className="w-3.5 h-3.5 text-blue-600" />
                    <span>Download QR Code</span>
                  </button>

                  <button
                    onClick={handleCopyLink}
                    className="flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-blue-600"
                  >
                    <LinkIcon className="w-3.5 h-3.5" />
                    <span>{copiedLink ? "Link Copied!" : "Copy Link"}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Desktop Action Buttons: 4 Pill Buttons in a row */}
            <div className="hidden sm:flex flex-wrap items-center gap-2.5">
              <button
                onClick={() => alert("QR Code downloaded as customer-feedback-qr.png")}
                className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-blue-600 bg-white border border-slate-200/90 hover:bg-slate-50 rounded-xl shadow-2xs transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-blue-600" />
                <span>Download QR Code</span>
              </button>

              <button
                onClick={handleCopyLink}
                className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-blue-600 bg-white border border-slate-200/90 hover:bg-slate-50 rounded-xl shadow-2xs transition-colors"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-600">Copied!</span>
                  </>
                ) : (
                  <>
                    <LinkIcon className="w-3.5 h-3.5 text-blue-600" />
                    <span>Copy Form Link</span>
                  </>
                )}
              </button>

              <Link
                href="/feedback"
                target="_blank"
                className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-blue-600 bg-white border border-slate-200/90 hover:bg-slate-50 rounded-xl shadow-2xs transition-colors"
              >
                <Eye className="w-3.5 h-3.5 text-blue-600" />
                <span>Preview Form</span>
              </Link>

              <Link
                href="/settings"
                className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-blue-600 bg-white border border-slate-200/90 hover:bg-slate-50 rounded-xl shadow-2xs transition-colors"
              >
                <Edit2 className="w-3.5 h-3.5 text-blue-600" />
                <span>Edit Form</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Tabs Bar */}
        <div className="border-b border-slate-200 flex items-center gap-6 sm:gap-8 text-xs font-semibold overflow-x-auto select-none pt-1">
          {[
            { id: "all", labelDesktop: "All Reviews (124)", labelMobile: "All (124)" },
            { id: "public", labelDesktop: "Public (98)", labelMobile: "Public (98)" },
            { id: "private", labelDesktop: "Private (26)", labelMobile: "Private (26)" },
            {
              id: "leads",
              labelDesktop: "Feedback Form Leads (45)",
              labelMobile: "Leads (45)",
              hasIcon: true,
            },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as any);
                  setCurrentPage(1);
                }}
                className={`py-3 relative whitespace-nowrap transition-colors flex items-center gap-1.5 ${
                  isActive
                    ? "text-[#2563EB] font-bold"
                    : "text-slate-500 hover:text-slate-800 font-medium"
                }`}
              >
                {tab.hasIcon && (
                  <Users
                    className={`w-3.5 h-3.5 ${
                      isActive ? "text-[#2563EB]" : "text-slate-400"
                    }`}
                  />
                )}
                <span className="hidden sm:inline">{tab.labelDesktop}</span>
                <span className="sm:hidden">{tab.labelMobile}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2.5px] bg-[#2563EB] rounded-full" />
                )}
              </button>
            );
          })}
        </div>

        {/* Filter Bar (Desktop full filters, Mobile search + filter button) */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5 flex-1">
            {/* Search Input */}
            <div className="relative flex-1 sm:max-w-xs w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search by name or comment..."
                className="hidden sm:block w-full pl-9 pr-4 py-2 text-xs bg-white border border-slate-200/90 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-2xs"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search reviews..."
                className="sm:hidden w-full pl-9 pr-10 py-2 text-xs bg-white border border-slate-200/90 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-2xs"
              />
              <button
                type="button"
                className="sm:hidden absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600"
              >
                <Filter className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Desktop Filters: Source, Rating, Replied */}
            <div className="hidden sm:flex items-center gap-2.5">
              <select
                value={sourceFilter}
                onChange={(e) => {
                  setSourceFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200/90 rounded-xl shadow-2xs cursor-pointer focus:outline-hidden"
              >
                <option value="All">Source: All</option>
                <option value="Public">Public</option>
                <option value="Private">Private</option>
              </select>

              <select
                value={ratingFilter}
                onChange={(e) => {
                  setRatingFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200/90 rounded-xl shadow-2xs cursor-pointer focus:outline-hidden"
              >
                <option value="All">Rating: All</option>
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
                <option value="3">3 Stars</option>
                <option value="2">2 Stars</option>
                <option value="1">1 Star</option>
              </select>

              <select
                value={repliedFilter}
                onChange={(e) => {
                  setRepliedFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200/90 rounded-xl shadow-2xs cursor-pointer focus:outline-hidden"
              >
                <option value="All">Replied: All</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>
          </div>

          {/* Reset Button */}
          <button
            onClick={handleResetFilters}
            className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-blue-600 hover:text-blue-700 hover:bg-blue-50/50 rounded-xl transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5 text-blue-600" />
            <span>Reset</span>
          </button>
        </div>

        {/* Desktop Reviews Table (Matching Image 8 Desktop Table Exactly) */}
        <div className="hidden md:block bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/60 text-slate-600 font-semibold">
                  <th className="py-3.5 pl-6 pr-3">Name</th>
                  <th className="py-3.5 px-3">Source</th>
                  <th className="py-3.5 px-3">Rating</th>
                  <th className="py-3.5 px-3 max-w-[340px]">Comment</th>
                  <th className="py-3.5 px-3">Replied</th>
                  <th className="py-3.5 px-3">Client ID</th>
                  <th className="py-3.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {paginatedReviews.map((review) => {
                  return (
                    <tr
                      key={review._id}
                      className="hover:bg-slate-50/70 transition-colors group cursor-pointer"
                      onClick={() => setSelectedReview(review)}
                    >
                      {/* Name */}
                      <td className="py-4 pl-6 pr-3 font-semibold text-slate-900 whitespace-nowrap">
                        {review.name}
                      </td>

                      {/* Source */}
                      <td className="py-4 px-3 whitespace-nowrap">
                        <span
                          className={`px-3 py-1 rounded-md text-[11px] font-semibold ${
                            review.source === "Public"
                              ? "bg-[#DCFCE7] text-[#15803D]"
                              : "bg-[#F3E8FF] text-[#7E22CE]"
                          }`}
                        >
                          {review.source}
                        </span>
                      </td>

                      {/* 5-Star Rating */}
                      <td className="py-4 px-3 whitespace-nowrap">
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3.5 h-3.5 ${
                                i < review.rating
                                  ? "fill-amber-400 text-amber-400"
                                  : "text-slate-200 fill-slate-100"
                              }`}
                            />
                          ))}
                        </div>
                      </td>

                      {/* Comment */}
                      <td
                        className="py-4 px-3 max-w-[340px] truncate text-slate-600 font-normal"
                        title={review.comment}
                      >
                        {review.comment}
                      </td>

                      {/* Replied */}
                      <td className="py-4 px-3 whitespace-nowrap">
                        <span
                          className={`px-3 py-1 rounded-md text-[11px] font-semibold ${
                            review.replied === "Yes"
                              ? "bg-[#DCFCE7] text-[#15803D]"
                              : "bg-[#FEE2E2] text-[#DC2626]"
                          }`}
                        >
                          {review.replied}
                        </span>
                      </td>

                      {/* Client ID */}
                      <td className="py-4 px-3 text-slate-500 font-mono text-[11px] whitespace-nowrap">
                        {review.clientId || "CL-1087"}
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-6 text-right whitespace-nowrap">
                        <div
                          className="flex items-center justify-end gap-2 text-slate-400"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            onClick={() => setSelectedReview(review)}
                            className="p-1 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition-colors"
                            title="View Review"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setSelectedReview(review)}
                            className="p-1 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                          >
                            <MoreVertical className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}

                {paginatedReviews.length === 0 && (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-slate-400">
                      No reviews found matching your filter criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Desktop Pagination */}
          <div className="px-6 py-3.5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <div>
              Showing{" "}
              <span className="font-semibold text-slate-700">
                {paginatedReviews.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0}
              </span>
              -
              <span className="font-semibold text-slate-700">
                {Math.min(currentPage * itemsPerPage, filteredReviews.length)}
              </span>{" "}
              of <span className="font-semibold text-slate-700">{filteredReviews.length}</span> reviews
            </div>

            <div className="flex items-center gap-1">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 disabled:opacity-40 hover:bg-slate-50"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>

              {/* Page 1 (Active) */}
              <button
                onClick={() => setCurrentPage(1)}
                className={`w-7 h-7 rounded-lg font-semibold text-xs flex items-center justify-center ${
                  currentPage === 1
                    ? "bg-[#2563EB] text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                1
              </button>

              {totalPages >= 2 && (
                <button
                  onClick={() => setCurrentPage(2)}
                  className={`w-7 h-7 rounded-lg font-semibold text-xs flex items-center justify-center ${
                    currentPage === 2
                      ? "bg-[#2563EB] text-white"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  2
                </button>
              )}

              {totalPages >= 3 && (
                <button
                  onClick={() => setCurrentPage(3)}
                  className={`w-7 h-7 rounded-lg font-semibold text-xs flex items-center justify-center ${
                    currentPage === 3
                      ? "bg-[#2563EB] text-white"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  3
                </button>
              )}

              {totalPages > 4 && <span className="px-1 text-slate-400">...</span>}

              {totalPages >= 4 && (
                <button
                  onClick={() => setCurrentPage(totalPages)}
                  className={`w-7 h-7 rounded-lg font-semibold text-xs flex items-center justify-center ${
                    currentPage === totalPages
                      ? "bg-[#2563EB] text-white"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {totalPages > 3 ? (totalPages === 4 ? 4 : 25) : totalPages}
                </button>
              )}

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 disabled:opacity-40 hover:bg-slate-50"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Reviews Cards (Matching Image 8 Right Screen Exactly) */}
        <div className="md:hidden space-y-3">
          {paginatedReviews.map((review) => (
            <div
              key={review._id}
              onClick={() => setSelectedReview(review)}
              className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-2.5 active:bg-slate-50 transition-colors"
            >
              {/* Row 1: Name, Source, Replied */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-900">{review.name}</span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                      review.source === "Public"
                        ? "bg-[#DCFCE7] text-[#15803D]"
                        : "bg-[#F3E8FF] text-[#7E22CE]"
                    }`}
                  >
                    {review.source}
                  </span>
                </div>

                <span
                  className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                    review.replied === "Yes"
                      ? "bg-[#DCFCE7] text-[#15803D]"
                      : "bg-[#FEE2E2] text-[#DC2626]"
                  }`}
                >
                  {review.replied === "Yes" ? "Replied" : "Not Replied"}
                </span>
              </div>

              {/* Row 2: Star rating with numeric score */}
              <div className="flex items-center text-amber-400">
                <span className="text-xs font-bold text-amber-500 mr-1.5">{review.rating}</span>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3 h-3 ${
                        i < review.rating
                          ? "fill-amber-400 text-amber-400"
                          : "text-slate-200 fill-slate-100"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Row 3: Comment text */}
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                {review.comment}
              </p>
            </div>
          ))}
        </div>

        {/* Review Detail / Reply Modal */}
        {selectedReview && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-2xs animate-in fade-in duration-150">
            <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
              <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Review Details</h3>
                  <p className="text-xs text-slate-400">
                    Source: {selectedReview.source} ({selectedReview.platform || "Direct"})
                  </p>
                </div>
                <button
                  onClick={() => setSelectedReview(null)}
                  className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-4 text-xs">
                <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-xl">
                  <div>
                    <span className="font-bold text-slate-800 text-sm block">
                      {selectedReview.name}
                    </span>
                    <span className="text-slate-400">
                      Client ID: {selectedReview.clientId || "CL-1087"}
                    </span>
                  </div>
                  <div className="flex items-center text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < selectedReview.rating
                            ? "fill-amber-400 text-amber-400"
                            : "text-slate-200 fill-slate-100"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    Customer Feedback
                  </label>
                  <p className="p-3 bg-white border border-slate-200 rounded-xl text-slate-700 leading-relaxed">
                    {selectedReview.comment}
                  </p>
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    Send Reply or Action Note
                  </label>
                  <textarea
                    rows={3}
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Type your response to the customer..."
                    className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-500">Replied status:</span>
                    <span
                      className={`font-semibold ${
                        selectedReview.replied === "Yes" ? "text-emerald-600" : "text-rose-500"
                      }`}
                    >
                      {selectedReview.replied}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedReview(null)}
                      className="px-4 py-2 font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                    >
                      Close
                    </button>
                    <button
                      onClick={handleSendReply}
                      className="flex items-center gap-1.5 px-4 py-2 font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-2xs"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Mark Replied & Send</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
