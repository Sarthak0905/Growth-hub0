"use client";

import React, { useState, useEffect } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { RotoLogo } from "@/components/common/RotoLogo";
import {
  Settings as SettingsIcon,
  Bell,
  User,
  Briefcase,
  Star,
  Save,
  Mail,
  Phone,
  Upload,
  Trash2,
  Edit2,
  ExternalLink,
  Check,
  Camera,
  Pipette,
} from "lucide-react";
import { BusinessSettings } from "@/lib/types";
import { initialSettings } from "@/lib/mockData";

export default function SettingsPage() {
  const [settings, setSettings] = useState<BusinessSettings>(initialSettings);
  const [activeTab, setActiveTab] = useState<"profile" | "reviews" | "gbp">("profile");
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    async function loadSettings() {
      try {
        const res = await fetch("/api/settings");
        const data = await res.json();
        if (data) {
          setSettings(data);
        }
      } catch (err) {
        console.error("Failed to load settings:", err);
      }
    }
    loadSettings();
  }, []);

  const handleSave = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setSaving(true);
    setSaveSuccess(false);
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      if (res.ok) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      }
    } catch (err) {
      console.error("Save settings error:", err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppLayout>
      <div className="space-y-6 pb-20 md:pb-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
              <SettingsIcon className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Settings</h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Manage your business profile, branding and integrations.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 self-end sm:self-auto">
            <button className="p-2 text-slate-500 hover:text-slate-800 rounded-xl bg-white border border-slate-200 shadow-xs relative">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500"></span>
            </button>
            <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600">
              <User className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Top Tabs & Save Button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {/* Tab 1: Business Profile */}
            <button
              onClick={() => setActiveTab("profile")}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === "profile"
                  ? "bg-blue-600 text-white shadow-xs"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Business Profile</span>
            </button>

            {/* Tab 2: Review Settings */}
            <button
              onClick={() => setActiveTab("reviews")}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === "reviews"
                  ? "bg-blue-600 text-white shadow-xs"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
              }`}
            >
              <Star className="w-3.5 h-3.5" />
              <span>Review Settings</span>
            </button>

            {/* Tab 3: Google Business Profile */}
            <button
              onClick={() => setActiveTab("gbp")}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === "gbp"
                  ? "bg-blue-600 text-white shadow-xs"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
              }`}
            >
              <div className="w-3.5 h-3.5 font-bold text-[10px] flex items-center justify-center text-rose-500">
                G
              </div>
              <span>Google Business Profile</span>
            </button>
          </div>

          <div className="hidden sm:block">
            <button
              onClick={() => handleSave()}
              disabled={saving}
              className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors"
            >
              {saveSuccess ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Changes Saved!</span>
                </>
              ) : (
                <>
                  <Save className="w-3.5 h-3.5" />
                  <span>{saving ? "Saving..." : "Save Changes"}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Card 1: Business Profile */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
            <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
              <Briefcase className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Business Profile</h2>
              <p className="text-xs text-slate-400">
                Update your business and contact information.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Form Fields: 2 Columns */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-xs font-bold text-slate-800">Profile & Business Details</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Business Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Business Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={settings.businessName}
                    onChange={(e) =>
                      setSettings({ ...settings, businessName: e.target.value })
                    }
                    className="w-full px-3.5 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
                  />
                </div>

                {/* User Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    User Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={settings.userName}
                    onChange={(e) => setSettings({ ...settings, userName: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Email <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={settings.email}
                      onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                      className="w-full pl-9 pr-3.5 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    />
                  </div>
                </div>

                {/* Contact Number */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Contact Number
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={settings.contactNumber}
                      onChange={(e) =>
                        setSettings({ ...settings, contactNumber: e.target.value })
                      }
                      className="w-full pl-9 pr-3.5 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    />
                  </div>
                </div>

                {/* Client / Object ID */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Client / Object ID
                  </label>
                  <input
                    type="text"
                    readOnly
                    value={settings.clientId}
                    className="w-full sm:w-1/2 px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-mono text-slate-500 select-all cursor-not-allowed"
                  />
                </div>
              </div>
            </div>

            {/* Profile Picture Column */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-800">Profile Picture</h3>

              <div className="p-4 bg-slate-50/70 border border-slate-200/80 rounded-2xl flex flex-col items-center text-center gap-3">
                <div className="relative w-20 h-20 rounded-2xl bg-white border border-slate-200 p-2 shadow-xs flex items-center justify-center">
                  <RotoLogo className="w-12 h-12" />
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center shadow-xs">
                    <Camera className="w-3 h-3" />
                  </div>
                </div>

                <div className="text-[11px] text-slate-500">
                  <span className="font-semibold text-slate-700 block">Profile Picture</span>
                  JPG, PNG or WebP. Max 2 MB.
                </div>

                <div className="flex items-center gap-2 w-full pt-1">
                  <button
                    type="button"
                    onClick={() => alert("Upload dialog opened. Logo updated successfully.")}
                    className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-600 bg-white border border-blue-200 hover:bg-blue-50 rounded-xl shadow-xs"
                  >
                    <Upload className="w-3 h-3" />
                    <span>Upload New</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => alert("Profile picture reset to default.")}
                    className="flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-600 bg-white border border-slate-200 hover:bg-slate-100 rounded-xl shadow-xs"
                  >
                    <Trash2 className="w-3 h-3 text-slate-400" />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: Review Settings */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
            <div className="w-8 h-8 rounded-xl bg-amber-50 flex items-center justify-center text-amber-500">
              <Star className="w-4 h-4 fill-amber-500" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Review Settings</h2>
              <p className="text-xs text-slate-400">
                Customize your feedback form look and feel.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Primary Color */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Primary Color <span className="text-rose-500">*</span>
                </label>
                <div className="flex items-center gap-2">
                  <div className="relative flex-1 flex items-center border border-slate-200 rounded-xl p-1 bg-white">
                    <span
                      className="w-7 h-7 rounded-lg mr-2 border border-black/10 flex-shrink-0"
                      style={{ backgroundColor: settings.primaryColor }}
                    />
                    <input
                      type="text"
                      value={settings.primaryColor}
                      onChange={(e) =>
                        setSettings({ ...settings, primaryColor: e.target.value })
                      }
                      className="w-full text-xs font-mono font-semibold focus:outline-hidden"
                    />
                    <label className="p-1.5 text-slate-400 hover:text-slate-600 cursor-pointer">
                      <Pipette className="w-3.5 h-3.5" />
                      <input
                        type="color"
                        value={settings.primaryColor}
                        onChange={(e) =>
                          setSettings({ ...settings, primaryColor: e.target.value })
                        }
                        className="sr-only"
                      />
                    </label>
                  </div>
                </div>
              </div>

              {/* Secondary Color */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Secondary Color <span className="text-rose-500">*</span>
                </label>
                <div className="flex items-center gap-2">
                  <div className="relative flex-1 flex items-center border border-slate-200 rounded-xl p-1 bg-white">
                    <span
                      className="w-7 h-7 rounded-lg mr-2 border border-black/10 flex-shrink-0"
                      style={{ backgroundColor: settings.secondaryColor }}
                    />
                    <input
                      type="text"
                      value={settings.secondaryColor}
                      onChange={(e) =>
                        setSettings({ ...settings, secondaryColor: e.target.value })
                      }
                      className="w-full text-xs font-mono font-semibold focus:outline-hidden"
                    />
                    <label className="p-1.5 text-slate-400 hover:text-slate-600 cursor-pointer">
                      <Pipette className="w-3.5 h-3.5" />
                      <input
                        type="color"
                        value={settings.secondaryColor}
                        onChange={(e) =>
                          setSettings({ ...settings, secondaryColor: e.target.value })
                        }
                        className="sr-only"
                      />
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Logo */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Form Logo <span className="text-rose-500">*</span>
              </label>
              <div className="flex items-center justify-between p-3 border border-slate-200 rounded-xl bg-white max-w-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center p-1">
                    <RotoLogo className="w-8 h-8" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-800 block">
                      {settings.formLogoName}
                    </span>
                    <span className="text-[11px] text-slate-400">{settings.formLogoSize}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-slate-400">
                  <button
                    type="button"
                    onClick={() => alert("Upload new logo")}
                    className="p-1.5 hover:text-blue-600 hover:bg-slate-100 rounded-lg"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => alert("Logo reset")}
                    className="p-1.5 hover:text-rose-600 hover:bg-rose-50 rounded-lg"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: Google Business Profile */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
            <div className="w-8 h-8 rounded-xl bg-rose-50 flex items-center justify-center font-bold text-rose-500 text-sm">
              G
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Google Business Profile</h2>
              <p className="text-xs text-slate-400">
                Link your Google Business Profile (GBP).
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                GBP ID <span className="text-rose-500">*</span>
              </label>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={settings.gbpId}
                    onChange={(e) => setSettings({ ...settings, gbpId: e.target.value })}
                    className="w-full pl-3.5 pr-9 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-mono"
                  />
                  <a
                    href="https://business.google.com"
                    target="_blank"
                    rel="noreferrer"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-2 bg-emerald-50 border border-emerald-200/60 rounded-xl text-emerald-700 text-xs font-semibold">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>GBP Connected</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Sticky Save Button */}
        <div className="sm:hidden fixed bottom-0 left-0 right-0 p-3 bg-white/90 backdrop-blur-md border-t border-slate-200 z-30">
          <button
            onClick={() => handleSave()}
            disabled={saving}
            className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md"
          >
            {saveSuccess ? (
              <>
                <Check className="w-4 h-4" />
                <span>Changes Saved!</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>{saving ? "Saving..." : "Save Changes"}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </AppLayout>
  );
}
