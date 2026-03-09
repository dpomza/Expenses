"use client";

import { useExpenses } from "@/app/hooks/useExpenses";
import { useCategories } from "@/app/hooks/useCategories";
import FilterBar from "@/app/components/FilterBar";
import ExpenseList from "@/app/components/ExpenseList";
import { formatCurrency, getTotalAmount, exportToCSV } from "@/app/lib/utils";
import Link from "next/link";
import { PlusCircle, Download } from "lucide-react";

export default function ExpensesPage() {
  const { expenses, filtered, filters, setFilters, update, remove } = useExpenses();
  const { categories } = useCategories();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
        <div>
          <p className="tron-label" style={{ marginBottom: 6 }}>// EXPENSE RECORDS</p>
          <h1 style={{
            fontFamily: "var(--font-orbitron)",
            fontSize: 28,
            fontWeight: 900,
            color: "#0ff",
            textShadow: "0 0 20px rgba(0,255,255,0.5), 0 0 40px rgba(0,255,255,0.2)",
            letterSpacing: "0.06em",
          }}>
            Expenses
          </h1>
          <p style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "rgba(0,255,255,0.35)", marginTop: 4 }}>
            {expenses.length} records &middot; {formatCurrency(getTotalAmount(expenses))}
          </p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {expenses.length > 0 && (
            <button
              onClick={() => exportToCSV(filtered, categories)}
              className="btn-secondary"
              style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 16px" }}
            >
              <Download size={13} /> Export CSV
            </button>
          )}
          <Link href="/add" className="btn-primary" style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 20px", textDecoration: "none" }}>
            <PlusCircle size={13} /> Add
          </Link>
        </div>
      </div>

      <div className="tron-divider" />

      <FilterBar filters={filters} categories={categories} onChange={setFilters} resultCount={filtered.length} />

      {filtered.length > 0 && (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "rgba(0,255,255,0.3)" }}>
            {filtered.length} / {expenses.length} records
          </span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, fontWeight: 700, color: "#0ff", textShadow: "0 0 8px rgba(0,255,255,0.5)" }}>
            {formatCurrency(getTotalAmount(filtered))}
          </span>
        </div>
      )}

      <ExpenseList expenses={filtered} categories={categories} onUpdate={update} onDelete={remove} />
    </div>
  );
}
