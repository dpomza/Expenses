"use client";

import { Expense } from "@/app/types/expense";
import { getMonthlyTotals } from "@/app/lib/utils";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from "recharts";

interface Props { expenses: Expense[] }

export default function SpendingChart({ expenses }: Props) {
  const data = getMonthlyTotals(expenses);

  return (
    <div className="tron-card tron-corner p-6">
      <p className="tron-label mb-1">Monthly Spending</p>
      <p style={{
        fontFamily: "var(--font-orbitron)",
        fontSize: 14,
        fontWeight: 700,
        color: "#e2e8f0",
        marginBottom: 20,
        letterSpacing: "0.05em",
      }}>
        Last 6 Months
      </p>
      <div className="tron-divider" style={{ marginBottom: 16 }} />

      {data.length === 0 ? (
        <div style={{ height: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <p style={{ fontFamily: "var(--font-orbitron)", fontSize: 10, color: "rgba(0,255,255,0.2)", letterSpacing: "0.15em" }}>
            — NO DATA —
          </p>
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="1 4" stroke="rgba(0,255,255,0.08)" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 10, fill: "rgba(0,255,255,0.4)", fontFamily: "var(--font-orbitron)" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 10, fill: "rgba(0,255,255,0.4)", fontFamily: "var(--font-mono)" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `$${v}`}
            />
            <Tooltip
              formatter={(value) =>
                new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(Number(value))
              }
              contentStyle={{
                background: "#05111f",
                border: "1px solid rgba(0,255,255,0.45)",
                borderRadius: 3,
                color: "#0ff",
                fontSize: 12,
                fontFamily: "var(--font-mono)",
                boxShadow: "0 0 20px rgba(0,255,255,0.2)",
              }}
              cursor={{ fill: "rgba(0,255,255,0.04)" }}
            />
            <Bar dataKey="amount" radius={[2, 2, 0, 0]}>
              {data.map((_, i) => (
                <Cell
                  key={i}
                  fill="url(#barGrad)"
                  stroke="rgba(0,255,255,0.6)"
                  strokeWidth={1}
                />
              ))}
            </Bar>
            <defs>
              <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor="#0ff"    stopOpacity={0.7} />
                <stop offset="100%" stopColor="#06b6d4" stopOpacity={0.25} />
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
