"use client";

import { useCategories } from "@/app/hooks/useCategories";
import { useExpenses } from "@/app/hooks/useExpenses";
import CategoryManager from "@/app/components/CategoryManager";
import { countExpensesByCategory } from "@/app/lib/utils";

export default function CategoriesPage() {
  const { categories, add, update, remove } = useCategories();
  const { expenses, refresh: refreshExpenses } = useExpenses();
  const expenseCounts = countExpensesByCategory(expenses);

  function handleDelete(id: string, reassignTo: string) {
    remove(id, reassignTo);
    refreshExpenses();
  }

  return (
    <div style={{ maxWidth: 580 }}>
      <div style={{ marginBottom: 24 }}>
        <p className="tron-label" style={{ marginBottom: 6 }}>// CONFIGURATION</p>
        <h1 style={{
          fontFamily: "var(--font-orbitron)",
          fontSize: 28,
          fontWeight: 900,
          color: "#0ff",
          textShadow: "0 0 20px rgba(0,255,255,0.5), 0 0 40px rgba(0,255,255,0.2)",
          letterSpacing: "0.06em",
        }}>
          Categories
        </h1>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "rgba(0,255,255,0.35)", marginTop: 4 }}>
          {categories.length} categor{categories.length !== 1 ? "ies" : "y"} &middot; hover a row to edit or delete
        </p>
      </div>

      <div className="tron-divider" style={{ marginBottom: 20 }} />

      {/* Info */}
      <div style={{
        padding: "12px 16px",
        marginBottom: 20,
        background: "rgba(0,255,255,0.03)",
        border: "1px solid rgba(0,255,255,0.1)",
        borderRadius: 3,
      }}>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "rgba(0,255,255,0.45)", lineHeight: 1.7 }}>
          <span style={{ color: "#0ff" }}>Rename</span> — display name updates across all existing expenses.<br />
          <span style={{ color: "#f97316" }}>Delete</span> — choose a reassignment target before the category is removed.
        </p>
      </div>

      <CategoryManager
        categories={categories}
        expenseCounts={expenseCounts}
        onAdd={add}
        onUpdate={update}
        onDelete={handleDelete}
      />
    </div>
  );
}
