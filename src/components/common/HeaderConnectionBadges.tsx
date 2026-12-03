"use client";

import React, { useState } from "react";
import { Database, FileSpreadsheet, Copy, Check } from "lucide-react";

export function HeaderConnectionBadges({ clientId = "12345678901234567890" }: { clientId?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(clientId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="hidden lg:flex items-center gap-3">
      {/* DB Table */}
      <div className="flex items-center gap-2.5 px-3 py-1.5 bg-white border border-slate-200/80 rounded-xl shadow-xs">
        <div className="w-7 h-7 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-700">
          <Database className="w-3.5 h-3.5" />
        </div>
        <div className="flex flex-col text-left">
          <span className="text-[11px] font-semibold text-slate-700 leading-tight">DB Table</span>
          <div className="flex items-center gap-1.5 leading-none">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[10px] font-medium text-emerald-600">Connected</span>
          </div>
        </div>
      </div>

      {/* Google Sheets */}
      <div className="flex items-center gap-2.5 px-3 py-1.5 bg-white border border-slate-200/80 rounded-xl shadow-xs">
        <div className="w-7 h-7 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
          <FileSpreadsheet className="w-3.5 h-3.5" />
        </div>
        <div className="flex flex-col text-left">
          <span className="text-[11px] font-semibold text-slate-700 leading-tight">Google Sheets</span>
          <div className="flex items-center gap-1.5 leading-none">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            <span className="text-[10px] font-medium text-emerald-600">Connected</span>
          </div>
        </div>
      </div>

      {/* Client ID */}
      <div className="flex items-center gap-2.5 px-3 py-1.5 bg-white border border-slate-200/80 rounded-xl shadow-xs">
        <div className="flex flex-col text-left">
          <span className="text-[10px] font-medium text-slate-400 leading-tight">Client ID (Google ID)</span>
          <span className="text-[11px] font-mono font-medium text-slate-700">{clientId}</span>
        </div>
        <button
          onClick={handleCopy}
          title="Copy Client ID"
          className="p-1 rounded-md text-slate-400 hover:text-blue-600 hover:bg-slate-100 transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
        </button>
      </div>
    </div>
  );
}
