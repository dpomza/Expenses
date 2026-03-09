"use client";

import { Expense, CategoryConfig } from "@/app/types/expense";
import ExpenseRow from "./ExpenseRow";

interface Props {
  expenses: Expense[];
  categories: CategoryConfig[];
  onUpdate: (expense: Expense) => void;
  onDelete: (id: string) => void;
}

export default function ExpenseList({ expenses, categories, onUpdate, onDelete }: Props) {
  if (expenses.length === 0) {
    return (
      <div className="tron-card" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "64px 24px", textAlign: "center" }}>
        <div style={{
          width: 48, height: 48,
          borderRadius: 3,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 16,
          background: "rgba(0,255,255,0.04)",
          border: "1px solid rgba(0,255,255,0.15)",
        }}>
          <span style={{ fontFamily: "var(--font-orbitron)", fontSize: 18, color: "rgba(0,255,255,0.2)", fontWeight: 900 }}>?</span>
        </div>
        <p style={{ fontFamily: "var(--font-orbitron)", fontSize: 11, color: "rgba(0,255,255,0.4)", letterSpacing: "0.15em" }}>
          NO RECORDS FOUND
        </p>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "rgba(0,255,255,0.2)", marginTop: 6 }}>
          Adjust filters or add a new expense.
        </p>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {expenses.map((expense) => (
        <ExpenseRow
          key={expense.id}
          expense={expense}
          categories={categories}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
