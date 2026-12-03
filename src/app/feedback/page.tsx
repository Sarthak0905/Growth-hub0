"use client";

import React, { useState } from "react";
import { RotoLogo } from "@/components/common/RotoLogo";
import {
  Star,
  User,
  Phone,
  Mail,
  MessageSquare,
  ArrowRight,
  Lock,
  CheckCircle,
  ExternalLink,
  MessageCircle,
} from "lucide-react";

export default function FeedbackPage() {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedRating, setSubmittedRating] = useState(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) {
      alert("Please tap a star to rate your experience.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim() || "Customer",
          rating,
          comment: feedback,
          email: email.trim(),
          phone: phone.trim(),
          source: rating === 5 ? "Public" : "Private",
          platform: "Feedback Form",
          clientId: "CL-1087",
        }),
      });

      if (res.ok) {
        setSubmittedRating(rating);
        setSubmitted(true);
      }
    } catch (err) {
      console.error("Submission failed:", err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F0FDF4]/30 relative flex flex-col items-center justify-center p-4 sm:p-6 overflow-hidden">
      {/* Decorative Organic Wave Shapes */}
      <div className="absolute top-0 left-0 w-72 h-72 sm:w-96 sm:h-96 pointer-events-none -z-10 opacity-70">
        <svg viewBox="0 0 400 400" fill="none" className="w-full h-full">
          <path
            d="M0 0 C 180 0, 240 120, 160 220 C 80 320, 0 350, 0 400 Z"
            fill="#22C55E"
            fillOpacity="0.85"
          />
          <path
            d="M0 0 C 220 0, 280 80, 220 180 C 160 280, 0 320, 0 350 Z"
            fill="#86EFAC"
            fillOpacity="0.6"
          />
        </svg>
      </div>

      <div className="absolute bottom-0 right-0 w-72 h-72 sm:w-96 sm:h-96 pointer-events-none -z-10 opacity-70">
        <svg viewBox="0 0 400 400" fill="none" className="w-full h-full">
          <path
            d="M400 400 C 220 400, 160 280, 240 180 C 320 80, 400 50, 400 0 Z"
            fill="#22C55E"
            fillOpacity="0.85"
          />
          <path
            d="M400 400 C 180 400, 120 320, 180 220 C 240 120, 400 80, 400 50 Z"
            fill="#86EFAC"
            fillOpacity="0.6"
          />
        </svg>
      </div>

      {/* Main Card Container */}
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-xl border border-slate-100 p-6 sm:p-10 z-10 transition-all duration-300">
        {/* State 1: Form Input */}
        {!submitted ? (
          <div>
            {/* Header Brand */}
            <div className="flex justify-center mb-6">
              <RotoLogo className="scale-110" />
            </div>

            <div className="text-center space-y-2 mb-6">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                How was your experience?
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto leading-relaxed">
                Your feedback helps us improve our service and build a better renewable energy
                experience for you.
              </p>
            </div>

            {/* Star Rating Selector */}
            <div className="flex flex-col items-center justify-center gap-2 mb-8">
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => {
                  const isFilled = (hoverRating || rating) >= star;
                  return (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="p-1 transition-transform hover:scale-115 focus:outline-hidden"
                    >
                      <Star
                        className={`w-8 h-8 sm:w-10 sm:h-10 transition-colors ${
                          isFilled
                            ? "fill-amber-400 text-amber-400 drop-shadow-xs"
                            : "text-slate-200 fill-slate-50"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
              <span className="text-xs font-semibold text-slate-400">
                {rating > 0 ? `${rating} of 5 Stars` : "Tap a star to rate"}
              </span>
            </div>

            {/* Inputs Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* Your Name */}
                <div>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your Name (Optional)"
                      className="w-full pl-10 pr-3.5 py-3 text-xs bg-slate-50/50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all"
                    />
                  </div>
                </div>

                {/* Phone Number */}
                <div>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone Number (Optional)"
                      className="w-full pl-10 pr-3.5 py-3 text-xs bg-slate-50/50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Your Email */}
              <div>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your Email *"
                    className="w-full pl-10 pr-3.5 py-3 text-xs bg-slate-50/50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all"
                  />
                </div>
                <p className="text-[10px] text-slate-400 mt-1 pl-1">
                  For future offers, updates and special announcements.
                </p>
              </div>

              {/* Feedback Textarea */}
              <div>
                <div className="relative">
                  <MessageSquare className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <textarea
                    required
                    rows={4}
                    maxLength={500}
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    placeholder="Share your feedback *"
                    className="w-full pl-10 pr-3.5 py-3 text-xs bg-slate-50/50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all resize-none"
                  />
                  <div className="text-right text-[10px] text-slate-400 pr-1 mt-0.5">
                    {feedback.length} / 500
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 px-4 bg-[#15803D] hover:bg-[#166534] text-white font-bold text-sm rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 group"
              >
                <span>{submitting ? "Submitting..." : "Submit Feedback"}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Privacy Footer */}
              <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 pt-2">
                <Lock className="w-3.5 h-3.5" />
                <span>Your feedback is private and secure.</span>
              </div>
            </form>
          </div>
        ) : (
          /* State 2: Result screen (Conditional based on 5-star vs 1-4 star as per Image 7) */
          <div className="text-center py-4 space-y-6 animate-in zoom-in-95 duration-200">
            {/* Header Brand */}
            <div className="flex justify-center mb-2">
              <RotoLogo className="scale-110" />
            </div>

            {submittedRating === 5 ? (
              /* Scenario A: 5 Star Review -> Thank You + Redirect to Google Reviews */
              <div className="space-y-6">
                <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-emerald-500 flex items-center justify-center text-white shadow-lg animate-bounce">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  {/* Decorative sparkle dashes */}
                  <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-400 rounded-full animate-ping" />
                  <div className="absolute -top-2 left-3 w-1.5 h-4 bg-amber-400 rounded-full rotate-45" />
                  <div className="absolute top-2 -right-3 w-4 h-1.5 bg-amber-400 rounded-full rotate-12" />
                </div>

                <div className="space-y-2">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    Thank You!
                  </h2>
                  <p className="text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
                    We really appreciate your kind feedback and 5-star rating!
                  </p>
                </div>

                <a
                  href="https://business.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-sm rounded-xl shadow-md hover:shadow-lg transition-all"
                >
                  <div className="w-4 h-4 rounded-full bg-white text-emerald-700 flex items-center justify-center font-bold text-[10px]">
                    G
                  </div>
                  <span>Leave a Review on Google ↗</span>
                </a>

                <p className="text-xs text-slate-400">
                  You&apos;ll be redirected to our Google Reviews page.
                </p>
              </div>
            ) : (
              /* Scenario B: 1-4 Stars -> Thank you for feedback, valuable for improvement */
              <div className="space-y-6">
                <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 shadow-md">
                    <MessageCircle className="w-10 h-10" />
                  </div>
                  <div className="absolute -top-1 right-1 w-2 h-2 bg-amber-400 rounded-full" />
                </div>

                <div className="space-y-2">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    Thank You for Your Feedback!
                  </h2>
                  <p className="text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
                    We&apos;re sorry to hear your experience wasn&apos;t perfect. Your feedback is valuable
                    to us and we&apos;ll work on improving our service.
                  </p>
                </div>

                <button
                  onClick={() => {
                    setSubmitted(false);
                    setRating(0);
                    setFeedback("");
                  }}
                  className="px-6 py-2.5 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-xl transition-colors"
                >
                  Submit another response
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
