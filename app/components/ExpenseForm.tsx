"use client";

import { useState, useEffect, useMemo } from "react";
import { Expense, CategoryConfig } from "@/app/types/expense";
import { format } from "date-fns";
import { Save, X } from "lucide-react";
import CategoryIcon from "./CategoryIcon";

function todayISO(): string {
  return format(new Date(), "yyyy-MM-dd");
}

interface Props {
  initial?: Expense;
  categories: CategoryConfig[];
  onSubmit: (data: Omit<Expense, "id" | "createdAt">) => void;
  onCancel?: () => void;
  submitLabel?: string;
}

interface Errors { description?: string; amount?: string; date?: string }

const labelStyle: React.CSSProperties = {
  display: "block",
  fontFamily: "var(--font-orbitron)",
  fontSize: 9,
  fontWeight: 600,
  letterSpacing: "0.2em",
  textTransform: "uppercase",
  color: "rgba(0,255,255,0.45)",
  marginBottom: 6,
};

const errStyle: React.CSSProperties = {
  fontFamily: "var(--font-mono)",
  fontSize: 11,
  color: "#f97316",
  marginTop: 4,
};

export default function ExpenseForm({ initial, categories, onSubmit, onCancel, submitLabel = "Save" }: Props) {
  const defaultCat = categories[0]?.id ?? "";
  // Use lazy initialisers so these only compute once, not on every render
  const [description, setDescription] = useState(() => initial?.description ?? "");
  const [amount, setAmount]           = useState(() => initial ? String(initial.amount) : "");
  const [date, setDate]               = useState(() => initial?.date ?? todayISO());
  const [category, setCategory]       = useState(() => initial?.category ?? defaultCat);
  const maxDate                       = useMemo(() => todayISO(), []);
  const [errors, setErrors]           = useState<Errors>({});
  const [touched, setTouched]         = useState(false);

  useEffect(() => {
    if (!category && categories.length) setCategory(categories[0].id);
  }, [categories, category]);

  function validate(): Errors {
    const e: Errors = {};
    if (!description.trim())                  e.description = "Description is required";
    else if (description.trim().length > 120) e.description = "Max 120 characters";
    const amt = parseFloat(amount);
    if (!amount)                              e.amount = "Amount is required";
    else if (isNaN(amt) || amt <= 0)          e.amount = "Enter a valid positive amount";
    else if (amt > 1_000_000)                 e.amount = "Amount too large";
    if (!date)                                e.date = "Date is required";
    return e;
  }

  // If categories loaded and no category is selected yet, pick the first one
  const resolvedCategory = (category && categories.some((c) => c.id === category))
    ? category
    : (categories[0]?.id ?? "");

  useEffect(() => {
    if (touched) setErrors(validate());
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [description, amount, date, category, touched]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSubmit({
      description: description.trim(),
      amount: parseFloat(parseFloat(amount).toFixed(2)),
      date,
      category: resolvedCategory,
    });
  }

  const selectedCat = categories.find((c) => c.id === resolvedCategory);
  const inputBase: React.CSSProperties = { padding: "10px 12px", fontSize: 13, width: "100%" };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 18 }} noValidate>

      {/* Description */}
      <div>
        <label style={labelStyle}>Description <span style={{ color: "#f97316" }}>*</span></label>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="e.g. Grocery run"
          maxLength={120}
          className={`tron-input w-full ${errors.description ? "error" : ""}`}
          style={inputBase}
        />
        {errors.description && <p style={errStyle}>{errors.description}</p>}
      </div>

      {/* Amount + Category */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <div>
          <label style={labelStyle}>Amount <span style={{ color: "#f97316" }}>*</span></label>
          <div style={{ position: "relative" }}>
            <span style={{
              position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)",
              fontFamily: "var(--font-mono)", fontSize: 13, color: "rgba(0,255,255,0.4)",
            }}>$</span>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              min="0.01"
              step="0.01"
              className={`tron-input w-full ${errors.amount ? "error" : ""}`}
              style={{ ...inputBase, paddingLeft: 28 }}
            />
          </div>
          {errors.amount && <p style={errStyle}>{errors.amount}</p>}
        </div>

        <div>
          <label style={labelStyle}>Category <span style={{ color: "#f97316" }}>*</span></label>
          <div style={{ position: "relative" }}>
            {selectedCat && (
              <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
                <CategoryIcon icon={selectedCat.icon} size={13} style={{ color: selectedCat.color }} />
              </span>
            )}
            <select
              value={resolvedCategory}
              onChange={(e) => setCategory(e.target.value)}
              className="tron-input w-full"
              style={{ ...inputBase, paddingLeft: 30, appearance: "none" }}
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Date */}
      <div>
        <label style={labelStyle}>Date <span style={{ color: "#f97316" }}>*</span></label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          max={maxDate}
          className={`tron-input w-full ${errors.date ? "error" : ""}`}
          style={inputBase}
        />
        {errors.date && <p style={errStyle}>{errors.date}</p>}
      </div>

      {/* Actions */}
      <div style={{ display: "flex", gap: 10, paddingTop: 4 }}>
        <button type="submit" className="btn-primary" style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 20px" }}>
          <Save size={13} /> {submitLabel}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn-secondary" style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 20px" }}>
            <X size={13} /> Cancel
          </button>
        )}
      </div>
    </form>
  );
}
