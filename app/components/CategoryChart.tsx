"use client";

import { Expense, CategoryConfig } from "@/app/types/expense";
import { getCategoryTotals, formatCurrency } from "@/app/lib/utils";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

interface Props { expenses: Expense[]; categories: CategoryConfig[] }

export default function CategoryChart({ expenses, categories }: Props) {
  const data  = getCategoryTotals(expenses, categories);
  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <div className="tron-card tron-corner p-6">
      <p className="tron-label mb-1">Spending Breakdown</p>
      <p style={{
        fontFamily: "var(--font-orbitron)",
        fontSize: 14,
        fontWeight: 700,
        color: "#e2e8f0",
        marginBottom: 20,
        letterSpacing: "0.05em",
      }}>
        By Category
      </p>
      <div className="tron-divider" style={{ marginBottom: 16 }} />

      {data.length === 0 ? (
        <div style={{ height: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <p style={{ fontFamily: "var(--font-orbitron)", fontSize: 10, color: "rgba(0,255,255,0.2)", letterSpacing: "0.15em" }}>
            — NO DATA —
          </p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ width: "100%", height: 180 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%" cy="50%"
                  innerRadius={50} outerRadius={78}
                  paddingAngle={2}
                  dataKey="value"
                  strokeWidth={0}
                >
                  {data.map((entry, i) => (
                    <Cell
                      key={i}
                      fill={entry.color}
                      style={{ filter: `drop-shadow(0 0 6px ${entry.color}80)` }}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => formatCurrency(Number(value))}
                  contentStyle={{
                    background: "#05111f",
                    border: "1px solid rgba(0,255,255,0.45)",
                    borderRadius: 3,
                    color: "#0ff",
                    fontSize: 12,
                    fontFamily: "var(--font-mono)",
                    boxShadow: "0 0 20px rgba(0,255,255,0.2)",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {data.map((item) => (
              <div key={item.id} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{
                  width: 8, height: 8,
                  borderRadius: "50%",
                  background: item.color,
                  boxShadow: `0 0 6px ${item.color}`,
                  flexShrink: 0,
                }} />
                <span style={{ fontFamily: "var(--font-orbitron)", fontSize: 9, color: "rgba(0,255,255,0.5)", flex: 1, letterSpacing: "0.1em", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {item.name.toUpperCase()}
                </span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: item.color, textShadow: `0 0 6px ${item.color}60` }}>
                  {formatCurrency(item.value)}
                </span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "rgba(0,255,255,0.3)", width: 30, textAlign: "right" }}>
                  {Math.round((item.value / total) * 100)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
