"use client";

import { useExpenses } from "@/app/hooks/useExpenses";
import { useCategories } from "@/app/hooks/useCategories";
import SummaryCards from "@/app/components/SummaryCards";
import SpendingChart from "@/app/components/SpendingChart";
import CategoryChart from "@/app/components/CategoryChart";
import RecentExpenses from "@/app/components/RecentExpenses";
import Link from "next/link";
import { PlusCircle, Download } from "lucide-react";
import { exportToCSV } from "@/app/lib/utils";

export default function DashboardPage() {
  const { expenses } = useExpenses();
  const { categories } = useCategories();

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
        <div style={{ display: "flex", gap: 10 }}>
          {expenses.length > 0 && (
            <button
              onClick={() => exportToCSV(expenses, categories)}
              className="btn-secondary"
              style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 16px" }}
            >
              <Download size={13} /> Export Data
            </button>
          )}
          <Link href="/add" className="btn-primary" style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 20px", textDecoration: "none" }}>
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
    </div>
  );
}
