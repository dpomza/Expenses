"use client";

import { Expense, CategoryConfig } from "@/app/types/expense";
import { formatCurrency, getTotalAmount, getCurrentMonthExpenses, getTopCategory } from "@/app/lib/utils";
import { DollarSign, TrendingUp, Tag, Receipt } from "lucide-react";

interface Props {
  expenses: Expense[];
  categories: CategoryConfig[];
}

export default function SummaryCards({ expenses, categories }: Props) {
  const total      = getTotalAmount(expenses);
  const monthExp   = getCurrentMonthExpenses(expenses);
  const monthTotal = getTotalAmount(monthExp);
  const topCat     = getTopCategory(expenses, categories);
  const count      = expenses.length;

  const cards = [
    {
      label: "Total Spending",
      value: formatCurrency(total),
      sub:   `${count} RECORD${count !== 1 ? "S" : ""}`,
      icon:  DollarSign,
      color: "#0ff",
    },
    {
      label: "This Month",
      value: formatCurrency(monthTotal),
      sub:   `${monthExp.length} RECORD${monthExp.length !== 1 ? "S" : ""}`,
      icon:  TrendingUp,
      color: "#818cf8",
    },
    {
      label: "Top Category",
      value: topCat ? topCat.category.name : "—",
      sub:   topCat ? formatCurrency(topCat.amount) : "NO DATA",
      icon:  Tag,
      color: topCat?.category.color ?? "#f97316",
    },
    {
      label: "Avg / Expense",
      value: count > 0 ? formatCurrency(total / count) : "—",
      sub:   "ALL-TIME AVG",
      icon:  Receipt,
      color: "#a78bfa",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div key={card.label} className="tron-card tron-corner p-5 flex items-start gap-4">
            {/* icon */}
            <div style={{
              width: 40, height: 40,
              borderRadius: 3,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              background: `${card.color}14`,
              border: `1px solid ${card.color}40`,
              boxShadow: `0 0 10px ${card.color}25`,
            }}>
              <Icon size={17} style={{ color: card.color }} />
            </div>
            {/* text */}
            <div style={{ minWidth: 0 }}>
              <p className="tron-label mb-1">{card.label}</p>
              <p style={{
                fontFamily: "var(--font-mono)",
                fontSize: 20,
                fontWeight: 700,
                color: card.color,
                textShadow: `0 0 10px ${card.color}60`,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
                marginTop: 2,
              }}>
                {card.value}
              </p>
              <p style={{
                fontFamily: "var(--font-orbitron)",
                fontSize: 9,
                letterSpacing: "0.15em",
                color: "rgba(0,255,255,0.3)",
                marginTop: 4,
              }}>
                {card.sub}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
