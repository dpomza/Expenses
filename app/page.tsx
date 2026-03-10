"use client";

import { useState } from "react";
import { useExpenses } from "@/app/hooks/useExpenses";
import { useCategories } from "@/app/hooks/useCategories";
import SummaryCards from "@/app/components/SummaryCards";
import SpendingChart from "@/app/components/SpendingChart";
import CategoryChart from "@/app/components/CategoryChart";
import RecentExpenses from "@/app/components/RecentExpenses";
import ExportDrawer from "@/app/components/ExportDrawer";
import Link from "next/link";
import { PlusCircle, Upload } from "lucide-react";

export default function DashboardPage() {
  const { expenses } = useExpenses();
  const { categories } = useCategories();
  const [exportOpen, setExportOpen] = useState(false);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
        <div>
          <p className="tron-label" style={{ marginBottom: 6 }}>// SYSTEM OVERVIEW</p>
          <h1 style={{
            fontFamily: "var(--font-orbitron)",
            fontSize: 28,
            fontWeight: 900,
            color: "#0ff",
            textShadow: "0 0 20px rgba(0,255,255,0.5), 0 0 40px rgba(0,255,255,0.2)",
            letterSpacing: "0.06em",
          }}>
            Dashboard
          </h1>
        </div>

        {/* Action buttons */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button
            onClick={() => setExportOpen(true)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "10px 18px",
              borderRadius: 4,
              border: "1px solid rgba(129,140,248,0.5)",
              background: "rgba(129,140,248,0.08)",
              color: "#818cf8",
              fontFamily: "var(--font-orbitron)",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.1em",
              cursor: "pointer",
              transition: "all 0.15s",
              boxShadow: "0 0 12px rgba(129,140,248,0.1)",
            }}
            onMouseEnter={(e) => {
              const btn = e.currentTarget as HTMLButtonElement;
              btn.style.background = "rgba(129,140,248,0.15)";
              btn.style.boxShadow = "0 0 20px rgba(129,140,248,0.25)";
              btn.style.borderColor = "rgba(129,140,248,0.7)";
            }}
            onMouseLeave={(e) => {
              const btn = e.currentTarget as HTMLButtonElement;
              btn.style.background = "rgba(129,140,248,0.08)";
              btn.style.boxShadow = "0 0 12px rgba(129,140,248,0.1)";
              btn.style.borderColor = "rgba(129,140,248,0.5)";
            }}
          >
            <Upload size={13} />
            Export
          </button>

          <Link
            href="/add"
            className="btn-primary"
            style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 20px", textDecoration: "none" }}
          >
            <PlusCircle size={14} /> Add Expense
          </Link>
        </div>
      </div>

      <div className="tron-divider" />

      <SummaryCards expenses={expenses} categories={categories} />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 20 }}>
        <SpendingChart expenses={expenses} />
        <CategoryChart expenses={expenses} categories={categories} />
      </div>

      <RecentExpenses expenses={expenses} categories={categories} />

      {/* Export Drawer */}
      <ExportDrawer
        isOpen={exportOpen}
        onClose={() => setExportOpen(false)}
        expenses={expenses}
        categories={categories}
      />
    </div>
  );
}
