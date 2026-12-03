"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Users,
  Star,
  Settings as SettingsIcon,
  ChevronDown,
  User,
  LogOut,
} from "lucide-react";
import { SilentboomLogo } from "@/components/common/SilentboomLogo";

export function Sidebar() {
  const pathname = usePathname();
  const [userDropdown, setUserDropdown] = useState(false);

  const navItems = [
    { label: "Home", href: "/", icon: Home },
    { label: "Leads", href: "/leads", icon: Users },
    { label: "Reviews", href: "/reviews", icon: Star },
    { label: "Settings", href: "/settings", icon: SettingsIcon },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 flex-shrink-0 h-screen sticky top-0 bg-[#0B132B] border-r border-slate-800/80 text-slate-200 select-none z-30">
      {/* Brand Header with Real SilentBoom Logo */}
      <div className="px-5 py-6 border-b border-slate-800/60">
        <Link href="/" className="inline-block">
          <SilentboomLogo theme="dark" size="md" />
        </Link>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        {navItems.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3.5 px-4 py-3 rounded-xl font-medium text-sm transition-all duration-150 ${
                isActive
                  ? "bg-[#2563EB] text-white shadow-sm font-semibold"
                  : "text-slate-300 hover:text-white hover:bg-slate-800/60"
              }`}
            >
              <Icon
                className={`w-4 h-4 ${
                  isActive ? "text-white" : "text-slate-400"
                }`}
              />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* User Account */}
      <div className="p-4 border-t border-slate-800/60">
        <div className="relative">
          <button
            onClick={() => setUserDropdown(!userDropdown)}
            className="w-full flex items-center justify-between p-2 rounded-xl transition-colors hover:bg-slate-800/80 text-slate-200"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-200/20 flex items-center justify-center text-slate-300 border border-slate-400/20 overflow-hidden">
                <User className="w-4 h-4 text-slate-300" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-xs font-semibold leading-tight text-white">Client User</span>
                <span className="text-[10px] text-slate-400">CL-1087</span>
              </div>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </button>

          {userDropdown && (
            <div className="absolute bottom-full left-0 w-full mb-2 p-1.5 rounded-xl shadow-xl border border-slate-700 bg-slate-900 text-slate-200 text-xs">
              <Link
                href="/settings"
                onClick={() => setUserDropdown(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-800"
              >
                <SettingsIcon className="w-3.5 h-3.5" />
                <span>Account Settings</span>
              </Link>
              <Link
                href="/login"
                onClick={() => setUserDropdown(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-rose-400 hover:bg-slate-800"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
