"use client";

import React, { useState, useEffect, useMemo } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { HeaderConnectionBadges } from "@/components/common/HeaderConnectionBadges";
import {
  Users,
  Inbox,
  CheckCircle2,
  XCircle,
  PhoneCall,
  Search,
  Calendar,
  ChevronDown,
  Upload,
  Plus,
  ArrowUpDown,
  Edit2,
  Mail,
  Trash2,
  X,
  User,
  MapPin,
  FileText,
  Phone,
  Tag,
  DollarSign,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  SlidersHorizontal,
} from "lucide-react";
import { LeadItem } from "@/lib/types";

export default function LeadsPage() {
  const [leads, setLeads] = useState<LeadItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedSource, setSelectedSource] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedDate, setSelectedDate] = useState("Last 30 days");
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [currentLead, setCurrentLead] = useState<LeadItem | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    details: "",
    contactNo: "",
    email: "",
    source: "Manual Entry",
    status: "Open",
    leadPrice: "",
  });

  // CSV Import state
  const [csvText, setCsvText] = useState("");
  const [importing, setImporting] = useState(false);

  // Fetch leads
  const fetchLeads = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/leads");
      const data = await res.json();
      if (data.leads) {
        setLeads(data.leads);
      }
    } catch (err) {
      console.error("Failed to load leads:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  // Filtered Leads
  const filteredLeads = useMemo(() => {
    return leads.filter((item) => {
      const matchSearch =
        search === "" ||
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.email.toLowerCase().includes(search.toLowerCase()) ||
        item.contactNo.includes(search) ||
        item.location.toLowerCase().includes(search.toLowerCase());

      const matchSource =
        selectedSource === "All" ||
        selectedSource === "Source" ||
        item.source.toLowerCase() === selectedSource.toLowerCase();

      const matchStatus =
        selectedStatus === "All" ||
        selectedStatus === "Status" ||
        item.status.toLowerCase() === selectedStatus.toLowerCase();

      return matchSearch && matchSource && matchStatus;
    });
  }, [leads, search, selectedSource, selectedStatus]);

  // Pagination
  const totalPages = Math.ceil(filteredLeads.length / itemsPerPage) || 1;
  const paginatedLeads = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredLeads.slice(start, start + itemsPerPage);
  }, [filteredLeads, currentPage]);

  // Counts
  const counts = useMemo(() => {
    return {
      total: leads.length,
      open: leads.filter((l) => l.status === "Open").length,
      contacted: leads.filter((l) => l.status === "Contacted").length,
      closed: leads.filter((l) => l.status === "Closed").length,
      lost: leads.filter((l) => l.status === "Lost").length,
    };
  }, [leads]);

  // Handlers
  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedRows(paginatedLeads.map((l) => l._id));
    } else {
      setSelectedRows([]);
    }
  };

  const handleSelectRow = (id: string) => {
    if (selectedRows.includes(id)) {
      setSelectedRows(selectedRows.filter((r) => r !== id));
    } else {
      setSelectedRows([...selectedRows, id]);
    }
  };

  const handleOpenAdd = () => {
    setFormData({
      name: "",
      location: "",
      details: "",
      contactNo: "",
      email: "",
      source: "Manual Entry",
      status: "Open",
      leadPrice: "",
    });
    setIsAddModalOpen(true);
  };

  const handleOpenEdit = (lead: LeadItem) => {
    setCurrentLead(lead);
    setFormData({
      name: lead.name,
      location: lead.location,
      details: lead.details,
      contactNo: lead.contactNo,
      email: lead.email,
      source: lead.source,
      status: lead.status,
      leadPrice: lead.leadPrice ? lead.leadPrice.toString() : "",
    });
    setIsEditModalOpen(true);
  };

  const handleSaveLead = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.contactNo) {
      alert("Name and Contact Number are required");
      return;
    }

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          leadPrice: Number(formData.leadPrice) || 0,
        }),
      });
      if (res.ok) {
        setIsAddModalOpen(false);
        fetchLeads();
      }
    } catch (err) {
      console.error("Save lead error:", err);
    }
  };

  const handleUpdateLead = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentLead) return;

    try {
      const res = await fetch(`/api/leads/${currentLead._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          leadPrice: Number(formData.leadPrice) || 0,
        }),
      });
      if (res.ok) {
        setIsEditModalOpen(false);
        fetchLeads();
      }
    } catch (err) {
      console.error("Update lead error:", err);
    }
  };

  const handleDeleteLead = async (id: string) => {
    if (!confirm("Are you sure you want to delete this lead?")) return;
    try {
      const res = await fetch(`/api/leads/${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchLeads();
      }
    } catch (err) {
      console.error("Delete lead error:", err);
    }
  };

  const handleCsvImport = async () => {
    if (!csvText.trim()) return;
    try {
      setImporting(true);
      const lines = csvText.split("\n").filter((l) => l.trim().length > 0);
      const items = [];
      const isHeader = lines[0].toLowerCase().includes("name");
      const startIndex = isHeader ? 1 : 0;

      for (let i = startIndex; i < lines.length; i++) {
        const parts = lines[i].split(",").map((p) => p.trim());
        if (parts[0]) {
          items.push({
            name: parts[0],
            location: parts[1] || "Indore, MP",
            details: parts[2] || "Solar Requirement",
            contactNo: parts[3] || "+91 99999 88888",
            email: parts[4] || "",
            source: parts[5] || "Manual Entry",
            leadPrice: parts[6] ? Number(parts[6]) : 300000,
            status: parts[7] || "Open",
          });
        }
      }

      const res = await fetch("/api/leads/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items }),
      });

      if (res.ok) {
        setIsImportModalOpen(false);
        setCsvText("");
        fetchLeads();
      }
    } catch (err) {
      console.error("Import error:", err);
    } finally {
      setImporting(false);
    }
  };

  // Format currency in INR
  const formatINR = (val: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Leads</h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Manage all your business leads in one place.
            </p>
          </div>
          <HeaderConnectionBadges clientId="12345678901234567890" />
        </div>

        {/* 5 Stat Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
          {/* Card 1: Total Leads */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between col-span-2 sm:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-500">Total Leads</p>
                <div className="flex items-baseline gap-1.5 mt-0.5">
                  <span className="text-xl font-extrabold text-slate-900">{counts.total}</span>
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1 py-0.5 rounded">
                    ↑ +33%
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Open Leads */}
          <div className="bg-amber-50/40 p-4 rounded-2xl border border-amber-100 shadow-xs flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100/70 border border-amber-200/80 flex items-center justify-center text-amber-600">
                <Inbox className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-600">Open Leads</p>
                <span className="text-xl font-extrabold text-slate-900 mt-0.5 block">
                  {counts.open}
                </span>
              </div>
            </div>
          </div>

          {/* Card 3: Contacted */}
          <div className="bg-blue-50/40 p-4 rounded-2xl border border-blue-100 shadow-xs flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-100/70 border border-blue-200/80 flex items-center justify-center text-blue-600">
                <PhoneCall className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-600">Contacted</p>
                <span className="text-xl font-extrabold text-slate-900 mt-0.5 block">
                  {counts.contacted}
                </span>
              </div>
            </div>
          </div>

          {/* Card 4: Closed */}
          <div className="bg-emerald-50/40 p-4 rounded-2xl border border-emerald-100 shadow-xs flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100/70 border border-emerald-200/80 flex items-center justify-center text-emerald-600">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-600">Closed</p>
                <span className="text-xl font-extrabold text-slate-900 mt-0.5 block">
                  {counts.closed}
                </span>
              </div>
            </div>
          </div>

          {/* Card 5: Lost */}
          <div className="bg-rose-50/40 p-4 rounded-2xl border border-rose-100 shadow-xs flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-100/70 border border-rose-200/80 flex items-center justify-center text-rose-600">
                <XCircle className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-600">Lost</p>
                <span className="text-xl font-extrabold text-slate-900 mt-0.5 block">
                  {counts.lost}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Action & Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          {/* Search & Selects */}
          <div className="flex flex-wrap items-center gap-2.5 flex-1">
            {/* Search */}
            <div className="relative min-w-[240px] flex-1 sm:flex-initial">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search by name, email, phone..."
                className="w-full pl-9 pr-4 py-2 text-xs bg-white border border-slate-200/90 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-xs"
              />
            </div>

            {/* Source Dropdown */}
            <select
              value={selectedSource}
              onChange={(e) => {
                setSelectedSource(e.target.value);
                setCurrentPage(1);
              }}
              className="px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200/90 rounded-xl shadow-xs focus:outline-hidden cursor-pointer"
            >
              <option value="All">Source</option>
              <option value="Website Form">Website Form</option>
              <option value="Manual Entry">Manual Entry</option>
              <option value="Google Profile">Google Profile</option>
              <option value="WhatsApp">WhatsApp</option>
            </select>

            {/* Status Dropdown */}
            <select
              value={selectedStatus}
              onChange={(e) => {
                setSelectedStatus(e.target.value);
                setCurrentPage(1);
              }}
              className="px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200/90 rounded-xl shadow-xs focus:outline-hidden cursor-pointer"
            >
              <option value="All">Status</option>
              <option value="Open">Open</option>
              <option value="Contacted">Contacted</option>
              <option value="Closed">Closed</option>
              <option value="Lost">Lost</option>
            </select>

            {/* Date filter */}
            <button className="hidden sm:flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200/90 rounded-xl shadow-xs">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              <span>{selectedDate}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setIsImportModalOpen(true)}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-blue-600 bg-white border border-blue-200 hover:bg-blue-50/50 rounded-xl shadow-xs transition-colors"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Bulk Import (CSV)</span>
            </button>
            <button
              onClick={handleOpenAdd}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-xs transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Lead</span>
            </button>
          </div>
        </div>

        {/* Desktop Table View */}
        <div className="hidden md:block bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/60 text-slate-500 font-semibold">
                  <th className="py-3.5 pl-5 pr-2 w-10">
                    <input
                      type="checkbox"
                      checked={
                        paginatedLeads.length > 0 &&
                        selectedRows.length === paginatedLeads.length
                      }
                      onChange={handleSelectAll}
                      className="w-4 h-4 rounded-md border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                    />
                  </th>
                  <th className="py-3.5 px-3">
                    <div className="flex items-center gap-1.5 cursor-pointer">
                      <span>Name</span>
                      <ArrowUpDown className="w-3 h-3 text-slate-400" />
                    </div>
                  </th>
                  <th className="py-3.5 px-3">
                    <div className="flex items-center gap-1.5 cursor-pointer">
                      <span>Location</span>
                      <ArrowUpDown className="w-3 h-3 text-slate-400" />
                    </div>
                  </th>
                  <th className="py-3.5 px-3 max-w-[200px]">Details</th>
                  <th className="py-3.5 px-3">
                    <div className="flex items-center gap-1.5 cursor-pointer">
                      <span>Contact No</span>
                      <ArrowUpDown className="w-3 h-3 text-slate-400" />
                    </div>
                  </th>
                  <th className="py-3.5 px-3">
                    <div className="flex items-center gap-1.5 cursor-pointer">
                      <span>Email</span>
                      <ArrowUpDown className="w-3 h-3 text-slate-400" />
                    </div>
                  </th>
                  <th className="py-3.5 px-3">Source</th>
                  <th className="py-3.5 px-3">
                    <div className="flex items-center gap-1.5 cursor-pointer">
                      <span>Lead (Price)</span>
                      <ArrowUpDown className="w-3 h-3 text-slate-400" />
                    </div>
                  </th>
                  <th className="py-3.5 px-3">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {paginatedLeads.map((lead) => {
                  const initial = lead.name.charAt(0).toUpperCase();

                  const statusStyles: Record<string, string> = {
                    Open: "bg-blue-50 text-blue-600 border-blue-200/60",
                    Contacted: "bg-amber-50 text-amber-600 border-amber-200/60",
                    Closed: "bg-emerald-50 text-emerald-600 border-emerald-200/60",
                    Lost: "bg-rose-50 text-rose-600 border-rose-200/60",
                  };

                  const sourceStyles: Record<string, string> = {
                    "Website Form": "bg-blue-50 text-blue-600",
                    "Manual Entry": "bg-purple-50 text-purple-600",
                    "Google Profile": "bg-emerald-50 text-emerald-600",
                    WhatsApp: "bg-emerald-50 text-emerald-600",
                  };

                  return (
                    <tr
                      key={lead._id}
                      className="hover:bg-slate-50/70 transition-colors group"
                    >
                      <td className="py-3.5 pl-5 pr-2">
                        <input
                          type="checkbox"
                          checked={selectedRows.includes(lead._id)}
                          onChange={() => handleSelectRow(lead._id)}
                          className="w-4 h-4 rounded-md border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                        />
                      </td>

                      {/* Name with Avatar */}
                      <td className="py-3.5 px-3 font-semibold text-slate-900 whitespace-nowrap">
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`w-7 h-7 rounded-full ${
                              lead.avatarBg || "bg-blue-100 text-blue-600"
                            } flex items-center justify-center font-bold text-[11px]`}
                          >
                            {initial}
                          </div>
                          <span>{lead.name}</span>
                        </div>
                      </td>

                      {/* Location */}
                      <td className="py-3.5 px-3 text-slate-600 whitespace-nowrap">
                        {lead.location}
                      </td>

                      {/* Details */}
                      <td className="py-3.5 px-3 text-slate-600 max-w-[200px] truncate" title={lead.details}>
                        {lead.details}
                      </td>

                      {/* Contact No */}
                      <td className="py-3.5 px-3 text-slate-700 whitespace-nowrap font-medium">
                        {lead.contactNo}
                      </td>

                      {/* Email */}
                      <td className="py-3.5 px-3 text-slate-600 whitespace-nowrap">
                        {lead.email || "—"}
                      </td>

                      {/* Source */}
                      <td className="py-3.5 px-3 whitespace-nowrap">
                        <span
                          className={`px-2.5 py-1 rounded-md text-[11px] font-semibold ${
                            sourceStyles[lead.source] || "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {lead.source}
                        </span>
                      </td>

                      {/* Lead Price */}
                      <td className="py-3.5 px-3 font-semibold text-slate-900 whitespace-nowrap">
                        {formatINR(lead.leadPrice || 0)}
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-3 whitespace-nowrap">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                            statusStyles[lead.status] || "bg-slate-50 text-slate-600"
                          }`}
                        >
                          {lead.status}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1.5 text-slate-400">
                          <button
                            onClick={() => handleOpenEdit(lead)}
                            className="p-1.5 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition-colors"
                            title="Edit Lead"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <a
                            href={lead.email ? `mailto:${lead.email}` : undefined}
                            className="p-1.5 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
                            title="Send Email"
                          >
                            <Mail className="w-3.5 h-3.5" />
                          </a>
                          <button
                            onClick={() => handleDeleteLead(lead._id)}
                            className="p-1.5 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                            title="Delete Lead"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}

                {paginatedLeads.length === 0 && (
                  <tr>
                    <td colSpan={10} className="py-12 text-center text-slate-400">
                      No leads found matching your criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-5 py-3.5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <div>
              Showing{" "}
              <span className="font-semibold text-slate-700">
                {paginatedLeads.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0}
              </span>
              -
              <span className="font-semibold text-slate-700">
                {Math.min(currentPage * itemsPerPage, filteredLeads.length)}
              </span>{" "}
              of <span className="font-semibold text-slate-700">{filteredLeads.length}</span> leads
            </div>

            <div className="flex items-center gap-1">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 disabled:opacity-40 hover:bg-slate-50"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>

              {Array.from({ length: Math.min(totalPages, 5) }).map((_, i) => {
                const pageNum = i + 1;
                const isActive = pageNum === currentPage;
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-7 h-7 rounded-lg font-semibold text-xs flex items-center justify-center ${
                      isActive
                        ? "bg-blue-600 text-white"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              {totalPages > 5 && (
                <>
                  <span className="px-1 text-slate-400">...</span>
                  <button
                    onClick={() => setCurrentPage(totalPages)}
                    className={`w-7 h-7 rounded-lg font-semibold text-xs flex items-center justify-center ${
                      currentPage === totalPages
                        ? "bg-blue-600 text-white"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {totalPages}
                  </button>
                </>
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

        {/* Mobile Cards View (matching Image 5 Screen 1) */}
        <div className="md:hidden space-y-3">
          {paginatedLeads.map((lead) => {
            const initial = lead.name.charAt(0).toUpperCase();
            const statusStyles: Record<string, string> = {
              Open: "bg-blue-50 text-blue-600 border-blue-200/60",
              Contacted: "bg-amber-50 text-amber-600 border-amber-200/60",
              Closed: "bg-emerald-50 text-emerald-600 border-emerald-200/60",
              Lost: "bg-rose-50 text-rose-600 border-rose-200/60",
            };

            return (
              <div
                key={lead._id}
                className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-full ${
                        lead.avatarBg || "bg-blue-100 text-blue-600"
                      } flex items-center justify-center font-bold text-xs`}
                    >
                      {initial}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">{lead.name}</p>
                      <p className="text-[11px] text-slate-400">{lead.location}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="text-right">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-semibold border ${
                          statusStyles[lead.status] || "bg-slate-50 text-slate-600"
                        }`}
                      >
                        {lead.status}
                      </span>
                      <p className="text-xs font-bold text-slate-800 mt-1">
                        {formatINR(lead.leadPrice || 0)}
                      </p>
                    </div>
                    <button
                      onClick={() => handleOpenEdit(lead)}
                      className="p-1 text-slate-400 hover:text-slate-700"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <p className="text-[11px] text-slate-600 line-clamp-2 bg-slate-50 p-2 rounded-xl">
                  {lead.details}
                </p>

                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-100">
                  <span>{lead.contactNo}</span>
                  <span className="font-medium text-blue-600">{lead.source}</span>
                </div>
              </div>
            );
          })}

          {/* Mobile Pagination */}
          <div className="flex items-center justify-between p-3 bg-white rounded-xl border border-slate-200/80 text-xs text-slate-500">
            <span>
              Page {currentPage} of {totalPages}
            </span>
            <div className="flex items-center gap-1">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="px-2.5 py-1 border rounded-lg disabled:opacity-40"
              >
                Prev
              </button>
              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="px-2.5 py-1 border rounded-lg disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </div>

        {/* Desktop & Mobile Add Lead Modal (matches Image 6 & Image 5 Screen 2) */}
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-150">
            <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-150">
              {/* Header */}
              <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <Plus className="w-4 h-4 text-blue-600" />
                    <h3 className="text-base font-bold text-slate-900">Add New Lead</h3>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Manually add a new lead to your workspace.
                  </p>
                </div>
                <button
                  onClick={() => setIsAddModalOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Form 2-Column Desktop, 1-Column Mobile */}
              <form onSubmit={handleSaveLead} className="p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Name <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Enter full name"
                        className="w-full pl-9 pr-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  {/* Location */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Location <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        placeholder="Enter location (city, state)"
                        className="w-full pl-9 pr-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  {/* Details (Full Width or 2-row) */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Details <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <textarea
                        required
                        rows={3}
                        value={formData.details}
                        onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                        placeholder="Enter lead details (requirement, notes, etc.)"
                        className="w-full p-3 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none"
                      />
                    </div>
                  </div>

                  {/* Contact No */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Contact No <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={formData.contactNo}
                        onChange={(e) => setFormData({ ...formData, contactNo: e.target.value })}
                        placeholder="Enter contact number"
                        className="w-full pl-9 pr-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Email
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="Enter email address"
                        className="w-full pl-9 pr-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  {/* Source */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Source <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={formData.source}
                      onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                    >
                      <option value="Manual Entry">Manual Entry</option>
                      <option value="Website Form">Website Form</option>
                      <option value="Google Profile">Google Profile</option>
                      <option value="WhatsApp">WhatsApp</option>
                    </select>
                  </div>

                  {/* Status */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Status <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                    >
                      <option value="Open">Open</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Closed">Closed</option>
                      <option value="Lost">Lost</option>
                    </select>
                  </div>

                  {/* Lead Price */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Lead (Price)
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 font-semibold text-slate-400 text-xs">
                        ₹
                      </span>
                      <input
                        type="number"
                        value={formData.leadPrice}
                        onChange={(e) => setFormData({ ...formData, leadPrice: e.target.value })}
                        placeholder="Enter estimated value"
                        className="w-full pl-8 pr-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-xs"
                  >
                    Save Lead
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Edit Lead Modal */}
        {isEditModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-150">
            <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
              <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Edit Lead</h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Update lead details and status.
                  </p>
                </div>
                <button
                  onClick={() => setIsEditModalOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleUpdateLead} className="p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">Location</label>
                    <input
                      type="text"
                      required
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">Details</label>
                    <textarea
                      rows={3}
                      value={formData.details}
                      onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                      className="w-full p-3 text-xs border border-slate-200 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">Contact No</label>
                    <input
                      type="text"
                      required
                      value={formData.contactNo}
                      onChange={(e) => setFormData({ ...formData, contactNo: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">Email</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">Source</label>
                    <select
                      value={formData.source}
                      onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl bg-white"
                    >
                      <option value="Manual Entry">Manual Entry</option>
                      <option value="Website Form">Website Form</option>
                      <option value="Google Profile">Google Profile</option>
                      <option value="WhatsApp">WhatsApp</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">Status</label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl bg-white"
                    >
                      <option value="Open">Open</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Closed">Closed</option>
                      <option value="Lost">Lost</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">Lead (Price)</label>
                    <input
                      type="number"
                      value={formData.leadPrice}
                      onChange={(e) => setFormData({ ...formData, leadPrice: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsEditModalOpen(false)}
                    className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-xs"
                  >
                    Update Lead
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Bulk Import CSV Modal */}
        {isImportModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-150">
            <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
              <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Bulk Import Leads</h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Paste CSV records to import into MongoDB.
                  </p>
                </div>
                <button
                  onClick={() => setIsImportModalOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    CSV Format (Name, Location, Details, ContactNo, Email, Source, Price, Status)
                  </label>
                  <textarea
                    rows={6}
                    value={csvText}
                    onChange={(e) => setCsvText(e.target.value)}
                    placeholder={`Name,Location,Details,ContactNo,Email,Source,Price,Status\nHarish Rao,Indore MP,Solar 5kW plant,+91 98888 11111,harish@rao.com,Website Form,450000,Open\nDeepak Patel,Bhopal MP,Commercial Rooftop,+91 97777 22222,deepak@patel.com,Manual Entry,750000,Contacted`}
                    className="w-full p-3 font-mono text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsImportModalOpen(false)}
                    className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleCsvImport}
                    disabled={importing || !csvText.trim()}
                    className="px-5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-xs disabled:opacity-50"
                  >
                    {importing ? "Importing..." : "Import Leads"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
