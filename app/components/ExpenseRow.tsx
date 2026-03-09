"use client";

import { useState } from "react";
import { Expense, CategoryConfig } from "@/app/types/expense";
import { formatCurrency, formatDate } from "@/app/lib/utils";
import { Pencil, Trash2, Check, X } from "lucide-react";
import CategoryIcon from "./CategoryIcon";
import ExpenseForm from "./ExpenseForm";

interface Props {
  expense: Expense;
  categories: CategoryConfig[];
  onUpdate: (expense: Expense) => void;
  onDelete: (id: string) => void;
}

export default function ExpenseRow({ expense, categories, onUpdate, onDelete }: Props) {
  const [editing, setEditing]         = useState(false);
  const [confirmDelete, setConfirmDel] = useState(false);
  const cat = categories.find((c) => c.id === expense.category);

  function handleUpdate(data: Omit<Expense, "id" | "createdAt">) {
    onUpdate({ ...expense, ...data });
    setEditing(false);
  }

  if (editing) {
    return (
      <div style={{
        padding: 20,
        background: "#081a2e",
        border: "1px solid rgba(0,255,255,0.45)",
        borderRadius: 4,
        boxShadow: "0 0 20px rgba(0,255,255,0.1)",
      }}>
        <p className="tron-label" style={{ marginBottom: 14 }}>// EDIT RECORD</p>
        <ExpenseForm
          initial={expense}
          categories={categories}
          onSubmit={handleUpdate}
          onCancel={() => setEditing(false)}
          submitLabel="Update"
        />
      </div>
    );
  }

  return (
    <div
      className="tron-card"
      style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px" }}
    >
      {/* Category icon */}
      <div style={{
        width: 36, height: 36,
        borderRadius: 3,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        background: cat ? `${cat.color}14` : "rgba(0,255,255,0.08)",
        border: `1px solid ${cat ? `${cat.color}35` : "rgba(0,255,255,0.2)"}`,
      }}>
        {cat && <CategoryIcon icon={cat.icon} size={14} style={{ color: cat.color }} />}
      </div>

      {/* Description & meta */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{
          fontSize: 13,
          fontWeight: 500,
          color: "#cce8f4",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}>
          {expense.description}
        </p>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 3 }}>
          {cat && (
            <span className="cat-badge" style={{
              color: cat.color,
              background: `${cat.color}14`,
              border: `1px solid ${cat.color}30`,
            }}>
              {cat.name.toUpperCase()}
            </span>
          )}
          <span style={{
            fontFamily: "var(--font-mono)",
            fontSize: 10,
            color: "rgba(0,255,255,0.3)",
          }}>
            {formatDate(expense.date)}
          </span>
        </div>
      </div>

      {/* Amount */}
      <span style={{
        fontFamily: "var(--font-mono)",
        fontSize: 14,
        fontWeight: 700,
        color: "#0ff",
        textShadow: "0 0 8px rgba(0,255,255,0.5)",
        flexShrink: 0,
      }}>
        {formatCurrency(expense.amount)}
      </span>

      {/* Actions */}
      {confirmDelete ? (
        <div style={{ display: "flex", alignItems: "center", gap: 4, flexShrink: 0 }}>
          <span style={{ fontFamily: "var(--font-orbitron)", fontSize: 8, color: "rgba(249,115,22,0.7)", letterSpacing: "0.1em", marginRight: 4 }}>
            DELETE?
          </span>
          <button
            onClick={() => onDelete(expense.id)}
            style={{ padding: "5px 8px", borderRadius: 3, background: "rgba(249,115,22,0.15)", border: "1px solid rgba(249,115,22,0.4)", color: "#f97316", cursor: "pointer" }}
            title="Confirm"
          >
            <Check size={12} />
          </button>
          <button
            onClick={() => setConfirmDel(false)}
            style={{ padding: "5px 8px", borderRadius: 3, background: "rgba(0,255,255,0.08)", border: "1px solid rgba(0,255,255,0.25)", color: "#0ff", cursor: "pointer" }}
            title="Cancel"
          >
            <X size={12} />
          </button>
        </div>
      ) : (
        <div className="row-actions" style={{ display: "flex", gap: 2, flexShrink: 0, opacity: 0, transition: "opacity 0.15s" }}>
          <button
            onClick={() => setEditing(true)}
            className="icon-btn"
            title="Edit"
          >
            <Pencil size={12} />
          </button>
          <button
            onClick={() => setConfirmDel(true)}
            className="icon-btn icon-btn-danger"
            title="Delete"
          >
            <Trash2 size={12} />
          </button>
        </div>
      )}
    </div>
  );
}
