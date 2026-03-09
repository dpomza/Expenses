"use client";

import { useState } from "react";
import { CategoryConfig, ICON_OPTIONS, COLOR_PRESETS } from "@/app/types/expense";
import CategoryIcon from "./CategoryIcon";
import { Plus, Pencil, Trash2, Check, X, AlertTriangle } from "lucide-react";

// ── Shared styles ─────────────────────────────────────────────────────────────

const labelStyle: React.CSSProperties = {
  display: "block",
  fontFamily: "var(--font-orbitron)",
  fontSize: 9,
  fontWeight: 600,
  letterSpacing: "0.2em",
  textTransform: "uppercase",
  color: "rgba(0,255,255,0.4)",
  marginBottom: 6,
};

const inputStyle: React.CSSProperties = {
  padding: "9px 12px",
  fontSize: 12,
  width: "100%",
  fontFamily: "var(--font-mono)",
};

// ── Delete modal ──────────────────────────────────────────────────────────────

interface DeleteModalProps {
  target: CategoryConfig;
  expenseCount: number;
  others: CategoryConfig[];
  onConfirm: (reassignTo: string) => void;
  onCancel: () => void;
}

function DeleteModal({ target, expenseCount, others, onConfirm, onCancel }: DeleteModalProps) {
  const [reassignTo, setReassignTo] = useState(others[0]?.id ?? "");

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      {/* Backdrop */}
      <div style={{ position: "absolute", inset: 0, background: "rgba(1,11,20,0.9)" }} onClick={onCancel} />

      {/* Modal */}
      <div style={{
        position: "relative",
        width: "100%",
        maxWidth: 420,
        background: "#05111f",
        border: "1px solid rgba(249,115,22,0.5)",
        borderRadius: 4,
        padding: 24,
        boxShadow: "0 0 50px rgba(249,115,22,0.2), 0 0 100px rgba(249,115,22,0.08)",
      }}>
        {/* Top orange line */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(90deg, transparent, rgba(249,115,22,0.8), transparent)" }} />

        <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 20 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 3, flexShrink: 0,
            display: "flex", alignItems: "center", justifyContent: "center",
            background: "rgba(249,115,22,0.12)", border: "1px solid rgba(249,115,22,0.35)",
          }}>
            <AlertTriangle size={16} style={{ color: "#f97316" }} />
          </div>
          <div>
            <p className="tron-label" style={{ color: "rgba(249,115,22,0.7)", marginBottom: 4 }}>// WARNING</p>
            <p style={{ fontFamily: "var(--font-orbitron)", fontSize: 12, fontWeight: 700, color: "#f97316", letterSpacing: "0.05em" }}>
              Delete Category
            </p>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "rgba(204,232,244,0.6)", marginTop: 4 }}>
              Removing: <span style={{ color: target.color }}>{target.name}</span>
            </p>
          </div>
        </div>

        {expenseCount > 0 ? (
          <div style={{
            padding: 12,
            marginBottom: 16,
            background: "rgba(249,115,22,0.06)",
            border: "1px solid rgba(249,115,22,0.2)",
            borderRadius: 3,
          }}>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "#f97316", marginBottom: 10 }}>
              {expenseCount} expense{expenseCount !== 1 ? "s" : ""} will be reassigned to:
            </p>
            <select
              value={reassignTo}
              onChange={(e) => setReassignTo(e.target.value)}
              className="tron-input"
              style={{ ...inputStyle }}
            >
              {others.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
        ) : (
          <p style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "rgba(204,232,244,0.5)", marginBottom: 16 }}>
            No expenses use this category. It will be removed permanently.
          </p>
        )}

        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={() => onConfirm(reassignTo)} className="btn-danger" style={{ display: "flex", alignItems: "center", gap: 6, padding: "9px 16px" }}>
            <Trash2 size={12} /> Delete
          </button>
          <button onClick={onCancel} className="btn-secondary" style={{ display: "flex", alignItems: "center", gap: 6, padding: "9px 16px" }}>
            <X size={12} /> Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Edit / view row ───────────────────────────────────────────────────────────

interface RowProps {
  cat: CategoryConfig;
  expenseCount: number;
  isOnly: boolean;
  others: CategoryConfig[];
  onUpdate: (c: CategoryConfig) => void;
  onDelete: (id: string, reassignTo: string) => void;
}

function ColorPicker({ value, onChange }: { value: string; onChange: (c: string) => void }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
      {COLOR_PRESETS.map((c) => (
        <button
          key={c}
          type="button"
          onClick={() => onChange(c)}
          style={{
            width: 22, height: 22, borderRadius: "50%", border: "none", cursor: "pointer",
            background: c,
            outline: value === c ? `2px solid ${c}` : "2px solid transparent",
            outlineOffset: 2,
            boxShadow: value === c ? `0 0 10px ${c}` : "none",
            transition: "all 0.15s",
          }}
        />
      ))}
    </div>
  );
}

function IconPicker({ value, color, onChange }: { value: string; color: string; onChange: (i: string) => void }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: 5 }}>
      {ICON_OPTIONS.map((ic) => (
        <button
          key={ic}
          type="button"
          onClick={() => onChange(ic)}
          title={ic}
          style={{
            width: 30, height: 30, borderRadius: 3, cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            background: value === ic ? `${color}20` : "rgba(0,255,255,0.04)",
            border: `1px solid ${value === ic ? color : "rgba(0,255,255,0.12)"}`,
            boxShadow: value === ic ? `0 0 8px ${color}60` : "none",
            transition: "all 0.15s",
          }}
        >
          <CategoryIcon icon={ic} size={13} style={{ color: value === ic ? color : "rgba(0,255,255,0.3)" }} />
        </button>
      ))}
    </div>
  );
}

function CategoryRow({ cat, expenseCount, isOnly, others, onUpdate, onDelete }: RowProps) {
  const [editing, setEditing]       = useState(false);
  const [name, setName]             = useState(cat.name);
  const [color, setColor]           = useState(cat.color);
  const [icon, setIcon]             = useState(cat.icon);
  const [nameErr, setNameErr]       = useState("");
  const [showDelete, setShowDelete] = useState(false);

  function saveEdit() {
    const trimmed = name.trim();
    if (!trimmed) { setNameErr("Name is required"); return; }
    if (trimmed.length > 40) { setNameErr("Max 40 characters"); return; }
    onUpdate({ ...cat, name: trimmed, color, icon });
    setEditing(false); setNameErr("");
  }

  function cancelEdit() {
    setName(cat.name); setColor(cat.color); setIcon(cat.icon);
    setEditing(false); setNameErr("");
  }

  if (editing) {
    return (
      <div style={{
        padding: 20,
        background: "#081a2e",
        border: "1px solid rgba(0,255,255,0.4)",
        borderRadius: 4,
        boxShadow: "0 0 24px rgba(0,255,255,0.08)",
        display: "flex",
        flexDirection: "column",
        gap: 16,
      }}>
        <p className="tron-label">// EDIT CATEGORY</p>

        {/* Name */}
        <div>
          <label style={labelStyle}>Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => { setName(e.target.value); setNameErr(""); }}
            maxLength={40}
            className={`tron-input w-full ${nameErr ? "error" : ""}`}
            style={inputStyle}
          />
          {nameErr && <p style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "#f97316", marginTop: 4 }}>{nameErr}</p>}
        </div>

        {/* Color */}
        <div>
          <label style={labelStyle}>Color</label>
          <ColorPicker value={color} onChange={setColor} />
        </div>

        {/* Icon */}
        <div>
          <label style={labelStyle}>Icon</label>
          <IconPicker value={icon} color={color} onChange={setIcon} />
        </div>

        {/* Preview */}
        <div style={{
          display: "flex", alignItems: "center", gap: 10,
          padding: "10px 14px",
          background: "rgba(0,0,0,0.3)",
          border: `1px solid ${color}30`,
          borderRadius: 3,
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: 3,
            display: "flex", alignItems: "center", justifyContent: "center",
            background: `${color}18`, border: `1px solid ${color}40`,
          }}>
            <CategoryIcon icon={icon} size={14} style={{ color }} />
          </div>
          <span style={{ fontFamily: "var(--font-orbitron)", fontSize: 12, fontWeight: 700, color, letterSpacing: "0.08em" }}>
            {name || "Preview"}
          </span>
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={saveEdit} className="btn-primary" style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px" }}>
            <Check size={12} /> Save
          </button>
          <button onClick={cancelEdit} className="btn-secondary" style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px" }}>
            <X size={12} /> Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      {showDelete && (
        <DeleteModal
          target={cat}
          expenseCount={expenseCount}
          others={others}
          onConfirm={(reassignTo) => { onDelete(cat.id, reassignTo); setShowDelete(false); }}
          onCancel={() => setShowDelete(false)}
        />
      )}

      <div className="tron-card" style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px" }}>
        <div style={{
          width: 36, height: 36, borderRadius: 3, flexShrink: 0,
          display: "flex", alignItems: "center", justifyContent: "center",
          background: `${cat.color}14`,
          border: `1px solid ${cat.color}35`,
          boxShadow: `0 0 8px ${cat.color}20`,
        }}>
          <CategoryIcon icon={cat.icon} size={14} style={{ color: cat.color }} />
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ fontFamily: "var(--font-orbitron)", fontSize: 12, fontWeight: 700, color: cat.color, letterSpacing: "0.08em" }}>
            {cat.name.toUpperCase()}
          </p>
          <p style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "rgba(0,255,255,0.3)", marginTop: 2 }}>
            {expenseCount} expense{expenseCount !== 1 ? "s" : ""}
          </p>
        </div>

        <div style={{
          width: 10, height: 10, borderRadius: "50%", flexShrink: 0,
          background: cat.color,
          boxShadow: `0 0 8px ${cat.color}, 0 0 16px ${cat.color}60`,
        }} />

        <div className="row-actions" style={{ display: "flex", gap: 4, flexShrink: 0, opacity: 0, transition: "opacity 0.15s" }}>
          <button onClick={() => setEditing(true)} className="icon-btn" title="Edit"><Pencil size={12} /></button>
          {!isOnly && (
            <button onClick={() => setShowDelete(true)} className="icon-btn icon-btn-danger" title="Delete"><Trash2 size={12} /></button>
          )}
        </div>
      </div>
    </>
  );
}

// ── Add category ──────────────────────────────────────────────────────────────

function AddCategoryForm({ onAdd }: { onAdd: (data: Omit<CategoryConfig, "id">) => void }) {
  const [open, setOpen]   = useState(false);
  const [name, setName]   = useState("");
  const [color, setColor] = useState(COLOR_PRESETS[0]);
  const [icon, setIcon]   = useState<string>(ICON_OPTIONS[0]);
  const [err, setErr]     = useState("");

  function submit() {
    const trimmed = name.trim();
    if (!trimmed) { setErr("Name is required"); return; }
    if (trimmed.length > 40) { setErr("Max 40 characters"); return; }
    onAdd({ name: trimmed, color, icon });
    setName(""); setColor(COLOR_PRESETS[0]); setIcon(ICON_OPTIONS[0]);
    setErr(""); setOpen(false);
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="btn-secondary w-full"
        style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "12px" }}
      >
        <Plus size={13} /> Add Category
      </button>
    );
  }

  return (
    <div style={{
      padding: 20,
      background: "#081a2e",
      border: "1px solid rgba(0,255,255,0.4)",
      borderRadius: 4,
      boxShadow: "0 0 24px rgba(0,255,255,0.08)",
      display: "flex",
      flexDirection: "column",
      gap: 16,
    }}>
      <p className="tron-label">// NEW CATEGORY</p>

      <div>
        <label style={labelStyle}>Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => { setName(e.target.value); setErr(""); }}
          placeholder="e.g. HEALTH"
          maxLength={40}
          className={`tron-input w-full ${err ? "error" : ""}`}
          style={inputStyle}
        />
        {err && <p style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "#f97316", marginTop: 4 }}>{err}</p>}
      </div>

      <div>
        <label style={labelStyle}>Color</label>
        <ColorPicker value={color} onChange={setColor} />
      </div>

      <div>
        <label style={labelStyle}>Icon</label>
        <IconPicker value={icon} color={color} onChange={setIcon} />
      </div>

      {/* Preview */}
      <div style={{
        display: "flex", alignItems: "center", gap: 10,
        padding: "10px 14px",
        background: "rgba(0,0,0,0.3)",
        border: `1px solid ${color}30`,
        borderRadius: 3,
      }}>
        <div style={{ width: 32, height: 32, borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center", background: `${color}18`, border: `1px solid ${color}40` }}>
          <CategoryIcon icon={icon} size={14} style={{ color }} />
        </div>
        <span style={{ fontFamily: "var(--font-orbitron)", fontSize: 12, fontWeight: 700, color, letterSpacing: "0.08em" }}>
          {name || "PREVIEW"}
        </span>
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={submit} className="btn-primary" style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px" }}>
          <Plus size={12} /> Add
        </button>
        <button onClick={() => { setOpen(false); setErr(""); }} className="btn-secondary" style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px" }}>
          <X size={12} /> Cancel
        </button>
      </div>
    </div>
  );
}

// ── Main export ───────────────────────────────────────────────────────────────

interface Props {
  categories: CategoryConfig[];
  expenseCounts: Record<string, number>;
  onAdd: (data: Omit<CategoryConfig, "id">) => void;
  onUpdate: (cat: CategoryConfig) => void;
  onDelete: (id: string, reassignTo: string) => void;
}

export default function CategoryManager({ categories, expenseCounts, onAdd, onUpdate, onDelete }: Props) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {categories.map((cat) => (
        <CategoryRow
          key={`${cat.id}-${cat.name}-${cat.color}-${cat.icon}`}
          cat={cat}
          expenseCount={expenseCounts[cat.id] ?? 0}
          isOnly={categories.length <= 1}
          others={categories.filter((c) => c.id !== cat.id)}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
      <div style={{ paddingTop: 8 }}>
        <AddCategoryForm onAdd={onAdd} />
      </div>
    </div>
  );
}
