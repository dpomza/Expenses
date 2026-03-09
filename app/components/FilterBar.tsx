"use client";

import { ExpenseFilters, CategoryConfig } from "@/app/types/expense";
import { Search, X } from "lucide-react";

interface Props {
  filters: ExpenseFilters;
  categories: CategoryConfig[];
  onChange: (f: ExpenseFilters) => void;
  resultCount: number;
}

export default function FilterBar({ filters, categories, onChange, resultCount }: Props) {
  const active = filters.search || filters.category !== "All" || filters.dateFrom || filters.dateTo;

  return (
    <div className="tron-card p-4" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {/* Search */}
      <div style={{ position: "relative" }}>
        <Search size={13} style={{
          position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)",
          color: "rgba(0,255,255,0.35)",
        }} />
        <input
          type="text"
          value={filters.search}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
          placeholder="SEARCH RECORDS..."
          className="tron-input w-full"
          style={{ paddingLeft: 36, paddingRight: 12, paddingTop: 8, paddingBottom: 8, fontSize: 12 }}
        />
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
        {/* Category */}
        <select
          value={filters.category}
          onChange={(e) => onChange({ ...filters, category: e.target.value })}
          className="tron-input"
          style={{ padding: "7px 10px", fontSize: 11, appearance: "none" }}
        >
          <option value="All">ALL CATEGORIES</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>{cat.name.toUpperCase()}</option>
          ))}
        </select>

        {/* From */}
        <input
          type="date"
          value={filters.dateFrom}
          onChange={(e) => onChange({ ...filters, dateFrom: e.target.value })}
          className="tron-input"
          style={{ padding: "7px 10px", fontSize: 11 }}
          title="From date"
        />

        {/* To */}
        <input
          type="date"
          value={filters.dateTo}
          onChange={(e) => onChange({ ...filters, dateTo: e.target.value })}
          className="tron-input"
          style={{ padding: "7px 10px", fontSize: 11 }}
          title="To date"
        />

        {active && (
          <button
            onClick={() => onChange({ search: "", category: "All", dateFrom: "", dateTo: "" })}
            className="btn-secondary"
            style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 12px" }}
          >
            <X size={11} /> Clear
          </button>
        )}

        <span style={{
          marginLeft: "auto",
          fontFamily: "var(--font-mono)",
          fontSize: 10,
          color: "rgba(0,255,255,0.35)",
          letterSpacing: "0.05em",
        }}>
          {resultCount} result{resultCount !== 1 ? "s" : ""}
        </span>
      </div>
    </div>
  );
}
