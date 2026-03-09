"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useExpenses } from "@/app/hooks/useExpenses";
import { useCategories } from "@/app/hooks/useCategories";
import ExpenseForm from "@/app/components/ExpenseForm";
import { Expense } from "@/app/types/expense";
import { CheckCircle } from "lucide-react";

export default function AddExpensePage() {
  const router = useRouter();
  const { add } = useExpenses();
  const { categories } = useCategories();
  const [lastAdded, setLastAdded] = useState("");
  const [success, setSuccess]     = useState(false);
  const [formKey, setFormKey]     = useState(0);

  function handleSubmit(data: Omit<Expense, "id" | "createdAt">) {
    add(data);
    setLastAdded(data.description);
    setSuccess(true);
    setFormKey((k) => k + 1);
    setTimeout(() => setSuccess(false), 5000);
  }

  return (
    <div style={{ maxWidth: 520 }}>
      <div style={{ marginBottom: 24 }}>
        <p className="tron-label" style={{ marginBottom: 6 }}>// NEW RECORD</p>
        <h1 style={{
          fontFamily: "var(--font-orbitron)",
          fontSize: 28,
          fontWeight: 900,
          color: "#0ff",
          textShadow: "0 0 20px rgba(0,255,255,0.5), 0 0 40px rgba(0,255,255,0.2)",
          letterSpacing: "0.06em",
        }}>
          Add Expense
        </h1>
      </div>

      <div className="tron-divider" style={{ marginBottom: 24 }} />

      {/* Success */}
      {success && (
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "12px 16px",
          marginBottom: 20,
          background: "rgba(0,255,255,0.06)",
          border: "1px solid rgba(0,255,255,0.4)",
          borderRadius: 4,
          boxShadow: "0 0 16px rgba(0,255,255,0.12)",
        }}>
          <CheckCircle size={15} style={{ color: "#0ff", flexShrink: 0 }} />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "#cce8f4" }}>
            <span style={{ color: "#0ff" }}>&quot;{lastAdded}&quot;</span> recorded.{" "}
            <button
              onClick={() => router.push("/expenses")}
              style={{ color: "rgba(0,255,255,0.6)", textDecoration: "underline", background: "none", border: "none", cursor: "pointer", fontFamily: "var(--font-mono)", fontSize: 12 }}
            >
              View all
            </button>
          </span>
        </div>
      )}

      <div className="tron-card tron-corner p-6">
        <ExpenseForm
          key={formKey}
          categories={categories}
          onSubmit={handleSubmit}
          onCancel={() => router.push("/expenses")}
          submitLabel="Add Expense"
        />
      </div>
    </div>
  );
}
