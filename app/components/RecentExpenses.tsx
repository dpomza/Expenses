"use client";

import { Expense, CategoryConfig } from "@/app/types/expense";
import { formatCurrency, formatDate } from "@/app/lib/utils";
import CategoryIcon from "./CategoryIcon";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface Props {
  expenses: Expense[];
  categories: CategoryConfig[];
}

export default function RecentExpenses({ expenses, categories }: Props) {
  const recent = [...expenses]
    .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt))
    .slice(0, 5);

  return (
    <div className="tron-card tron-corner p-6">
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 20 }}>
        <div>
          <p className="tron-label mb-1">Latest Activity</p>
          <p style={{ fontFamily: "var(--font-orbitron)", fontSize: 14, fontWeight: 700, color: "#e2e8f0", letterSpacing: "0.05em" }}>
            Recent Expenses
          </p>
        </div>
        <Link
          href="/expenses"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            fontFamily: "var(--font-orbitron)",
            fontSize: 9,
            fontWeight: 700,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "#0ff",
            textDecoration: "none",
            textShadow: "0 0 8px rgba(0,255,255,0.4)",
          }}
        >
          View all <ArrowRight size={11} />
        </Link>
      </div>

      <div className="tron-divider" style={{ marginBottom: 16 }} />

      {recent.length === 0 ? (
        <div style={{ textAlign: "center", padding: "32px 0" }}>
          <p style={{ fontFamily: "var(--font-orbitron)", fontSize: 10, color: "rgba(0,255,255,0.2)", letterSpacing: "0.15em" }}>
            — NO RECORDS —
          </p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {recent.map((expense, idx) => {
            const cat = categories.find((c) => c.id === expense.category);
            return (
              <div
                key={expense.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "10px 12px",
                  borderRadius: 3,
                  background: idx === 0 ? "rgba(0,255,255,0.04)" : "rgba(0,255,255,0.015)",
                  border: "1px solid rgba(0,255,255,0.08)",
                  transition: "border-color 0.15s",
                }}
              >
                <div style={{
                  width: 32, height: 32,
                  borderRadius: 3,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  background: cat ? `${cat.color}14` : "rgba(0,255,255,0.08)",
                  border: `1px solid ${cat ? `${cat.color}30` : "rgba(0,255,255,0.15)"}`,
                }}>
                  {cat && <CategoryIcon icon={cat.icon} size={12} style={{ color: cat.color }} />}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: 13, color: "#cce8f4", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {expense.description}
                  </p>
                  <p style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "rgba(0,255,255,0.3)", marginTop: 1 }}>
                    {formatDate(expense.date)}
                  </p>
                </div>
                <span style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 13,
                  fontWeight: 700,
                  color: "#0ff",
                  textShadow: "0 0 8px rgba(0,255,255,0.4)",
                  flexShrink: 0,
                }}>
                  {formatCurrency(expense.amount)}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
