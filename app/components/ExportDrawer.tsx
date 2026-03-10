"use client";

import { useState, useEffect, useMemo } from "react";
import {
  X,
  Download,
  FileText,
  FileJson,
  Calendar,
  Filter,
  Eye,
  FileDown,
  CheckSquare,
  Square,
  Loader2,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import { Expense, CategoryConfig } from "@/app/types/expense";
import {
  ExportFormat,
  filterExpensesForExport,
  exportAsCSV,
  exportAsJSON,
  exportAsPDF,
  buildDefaultFilename,
} from "@/app/lib/exportEngine";
import { formatCurrency, formatDate } from "@/app/lib/utils";
import CategoryIcon from "./CategoryIcon";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  expenses: Expense[];
  categories: CategoryConfig[];
}

type Step = "configure" | "preview" | "done";

const FORMAT_OPTIONS: {
  id: ExportFormat;
  label: string;
  ext: string;
  desc: string;
  color: string;
}[] = [
  {
    id: "csv",
    label: "CSV",
    ext: ".csv",
    desc: "Spreadsheet-compatible. Open in Excel, Google Sheets, Numbers.",
    color: "#4ade80",
  },
  {
    id: "json",
    label: "JSON",
    ext: ".json",
    desc: "Machine-readable with metadata. Ideal for developers & APIs.",
    color: "#818cf8",
  },
  {
    id: "pdf",
    label: "PDF",
    ext: ".pdf",
    desc: "Formatted report with charts & summary. Print or share.",
    color: "#fb923c",
  },
];

export default function ExportDrawer({ isOpen, onClose, expenses, categories }: Props) {
  const [step, setStep] = useState<Step>("configure");
  const [selectedFormat, setSelectedFormat] = useState<ExportFormat>("csv");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [filename, setFilename] = useState(buildDefaultFilename());
  const [isExporting, setIsExporting] = useState(false);

  // Reset state when drawer opens
  useEffect(() => {
    if (isOpen) {
      setStep("configure");
      setFilename(buildDefaultFilename());
      setSelectedFormat("csv");
      setDateFrom("");
      setDateTo("");
      setSelectedCategories([]);
      setIsExporting(false);
    }
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);

  const filteredExpenses = useMemo(
    () => filterExpensesForExport(expenses, { dateFrom, dateTo, selectedCategories }),
    [expenses, dateFrom, dateTo, selectedCategories]
  );

  const totalAmount = useMemo(
    () => filteredExpenses.reduce((s, e) => s + e.amount, 0),
    [filteredExpenses]
  );

  const catMap = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.id, c])),
    [categories]
  );

  function toggleCategory(id: string) {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  }

  function toggleAllCategories() {
    setSelectedCategories((prev) =>
      prev.length === categories.length ? [] : categories.map((c) => c.id)
    );
  }

  async function handleExport() {
    setIsExporting(true);
    // Small delay to show loading state
    await new Promise((r) => setTimeout(r, 600));
    try {
      if (selectedFormat === "csv") exportAsCSV(filteredExpenses, categories, filename);
      else if (selectedFormat === "json") exportAsJSON(filteredExpenses, categories, filename);
      else exportAsPDF(filteredExpenses, categories, filename);
      setStep("done");
    } finally {
      setIsExporting(false);
    }
  }

  const allCatsSelected = selectedCategories.length === 0 || selectedCategories.length === categories.length;
  const fmtInfo = FORMAT_OPTIONS.find((f) => f.id === selectedFormat)!;
  const previewRows = filteredExpenses.slice(0, 8);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.7)",
          zIndex: 1000,
          backdropFilter: "blur(4px)",
          animation: "fadeIn 0.2s ease",
        }}
      />

      {/* Drawer */}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          bottom: 0,
          width: "min(560px, 100vw)",
          background: "#050d18",
          borderLeft: "1px solid rgba(0,255,255,0.2)",
          zIndex: 1001,
          display: "flex",
          flexDirection: "column",
          animation: "slideInRight 0.25s cubic-bezier(0.16,1,0.3,1)",
          boxShadow: "-20px 0 60px rgba(0,0,0,0.6), -1px 0 0 rgba(0,255,255,0.1)",
        }}
      >
        {/* ── Header ── */}
        <div
          style={{
            padding: "20px 24px",
            borderBottom: "1px solid rgba(0,255,255,0.12)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexShrink: 0,
            background: "rgba(0,255,255,0.03)",
          }}
        >
          <div>
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 9,
                letterSpacing: "0.2em",
                color: "rgba(0,255,255,0.4)",
                textTransform: "uppercase",
                marginBottom: 4,
              }}
            >
              // DATA EXPORT SYSTEM
            </p>
            <h2
              style={{
                fontFamily: "var(--font-orbitron)",
                fontSize: 16,
                fontWeight: 900,
                color: "#0ff",
                letterSpacing: "0.06em",
                textShadow: "0 0 20px rgba(0,255,255,0.4)",
              }}
            >
              Export Data
            </h2>
          </div>
          <button
            onClick={onClose}
            style={{
              width: 34,
              height: 34,
              borderRadius: 4,
              border: "1px solid rgba(0,255,255,0.2)",
              background: "rgba(0,255,255,0.05)",
              color: "rgba(0,255,255,0.5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              transition: "all 0.15s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "rgba(0,255,255,0.1)";
              (e.currentTarget as HTMLButtonElement).style.color = "#0ff";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "rgba(0,255,255,0.05)";
              (e.currentTarget as HTMLButtonElement).style.color = "rgba(0,255,255,0.5)";
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* ── Step Indicator ── */}
        <div
          style={{
            padding: "12px 24px",
            borderBottom: "1px solid rgba(0,255,255,0.08)",
            display: "flex",
            alignItems: "center",
            gap: 8,
            flexShrink: 0,
          }}
        >
          {(["configure", "preview", "done"] as Step[]).map((s, i) => {
            const labels = ["Configure", "Preview", "Export"];
            const isActive = step === s;
            const isPast =
              (s === "configure" && (step === "preview" || step === "done")) ||
              (s === "preview" && step === "done");
            return (
              <div key={s} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    opacity: isActive ? 1 : isPast ? 0.7 : 0.3,
                  }}
                >
                  <div
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: "50%",
                      border: `1px solid ${isActive ? "#0ff" : isPast ? "rgba(0,255,255,0.4)" : "rgba(0,255,255,0.15)"}`,
                      background: isActive
                        ? "rgba(0,255,255,0.15)"
                        : isPast
                        ? "rgba(0,255,255,0.08)"
                        : "transparent",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "var(--font-mono)",
                      fontSize: 10,
                      color: isActive ? "#0ff" : "rgba(0,255,255,0.4)",
                    }}
                  >
                    {isPast ? <CheckCircle2 size={12} /> : i + 1}
                  </div>
                  <span
                    style={{
                      fontFamily: "var(--font-orbitron)",
                      fontSize: 9,
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      color: isActive ? "#0ff" : "rgba(0,255,255,0.35)",
                      textTransform: "uppercase",
                    }}
                  >
                    {labels[i]}
                  </span>
                </div>
                {i < 2 && <ChevronRight size={12} color="rgba(0,255,255,0.15)" />}
              </div>
            );
          })}
        </div>

        {/* ── Body (scrollable) ── */}
        <div style={{ flex: 1, overflowY: "auto", padding: "20px 24px" }}>

          {/* ════ STEP: CONFIGURE ════ */}
          {step === "configure" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>

              {/* Format Selector */}
              <section>
                <SectionLabel icon={<FileDown size={12} />} label="Export Format" />
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
                  {FORMAT_OPTIONS.map((fmt) => {
                    const active = selectedFormat === fmt.id;
                    return (
                      <button
                        key={fmt.id}
                        onClick={() => setSelectedFormat(fmt.id)}
                        style={{
                          padding: "14px 12px",
                          borderRadius: 6,
                          border: `1px solid ${active ? fmt.color + "60" : "rgba(0,255,255,0.1)"}`,
                          background: active ? `${fmt.color}10` : "rgba(0,255,255,0.02)",
                          cursor: "pointer",
                          textAlign: "left",
                          transition: "all 0.15s",
                          position: "relative",
                          overflow: "hidden",
                        }}
                      >
                        {active && (
                          <div
                            style={{
                              position: "absolute",
                              top: 0,
                              left: 0,
                              right: 0,
                              height: 2,
                              background: fmt.color,
                              boxShadow: `0 0 8px ${fmt.color}`,
                            }}
                          />
                        )}
                        <p
                          style={{
                            fontFamily: "var(--font-orbitron)",
                            fontSize: 14,
                            fontWeight: 900,
                            color: active ? fmt.color : "rgba(0,255,255,0.4)",
                            letterSpacing: "0.08em",
                            marginBottom: 2,
                          }}
                        >
                          {fmt.label}
                        </p>
                        <p
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: 8,
                            color: active ? fmt.color + "aa" : "rgba(0,255,255,0.2)",
                            letterSpacing: "0.1em",
                          }}
                        >
                          {fmt.ext}
                        </p>
                        <p
                          style={{
                            fontSize: 10,
                            color: active ? "rgba(200,230,240,0.7)" : "rgba(100,140,160,0.5)",
                            marginTop: 6,
                            lineHeight: 1.4,
                          }}
                        >
                          {fmt.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Date Range */}
              <section>
                <SectionLabel icon={<Calendar size={12} />} label="Date Range" />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <div>
                    <label style={labelStyle}>From</label>
                    <input
                      type="date"
                      value={dateFrom}
                      onChange={(e) => setDateFrom(e.target.value)}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>To</label>
                    <input
                      type="date"
                      value={dateTo}
                      onChange={(e) => setDateTo(e.target.value)}
                      style={inputStyle}
                    />
                  </div>
                </div>
                {(dateFrom || dateTo) && (
                  <button
                    onClick={() => { setDateFrom(""); setDateTo(""); }}
                    style={{
                      marginTop: 6,
                      fontFamily: "var(--font-mono)",
                      fontSize: 9,
                      color: "rgba(0,255,255,0.3)",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      letterSpacing: "0.1em",
                    }}
                  >
                    × CLEAR DATES
                  </button>
                )}
              </section>

              {/* Category Filter */}
              <section>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                  <SectionLabel icon={<Filter size={12} />} label="Categories" noMargin />
                  <button
                    onClick={toggleAllCategories}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 5,
                      fontFamily: "var(--font-mono)",
                      fontSize: 9,
                      color: "rgba(0,255,255,0.4)",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {allCatsSelected ? <CheckSquare size={11} /> : <Square size={11} />}
                    {allCatsSelected ? "ALL SELECTED" : "SELECT ALL"}
                  </button>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {categories.map((cat) => {
                    const checked = selectedCategories.length === 0 || selectedCategories.includes(cat.id);
                    const explicit = selectedCategories.includes(cat.id);
                    const count = expenses.filter((e) => e.category === cat.id).length;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => {
                          // If currently all selected (empty array), switching to explicit exclusion mode
                          if (selectedCategories.length === 0) {
                            setSelectedCategories(
                              categories.filter((c) => c.id !== cat.id).map((c) => c.id)
                            );
                          } else {
                            toggleCategory(cat.id);
                          }
                        }}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                          padding: "8px 12px",
                          borderRadius: 4,
                          border: `1px solid ${checked ? cat.color + "30" : "rgba(0,255,255,0.06)"}`,
                          background: checked ? `${cat.color}08` : "rgba(0,0,0,0.2)",
                          cursor: "pointer",
                          transition: "all 0.12s",
                          textAlign: "left",
                        }}
                      >
                        <div
                          style={{
                            width: 16,
                            height: 16,
                            borderRadius: 3,
                            border: `1px solid ${checked ? cat.color : "rgba(0,255,255,0.15)"}`,
                            background: checked ? cat.color + "30" : "transparent",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                            transition: "all 0.12s",
                          }}
                        >
                          {checked && (
                            <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
                              <path d="M1.5 4.5L3.5 6.5L7.5 2.5" stroke={cat.color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          )}
                        </div>
                        <div
                          style={{
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            background: cat.color,
                            flexShrink: 0,
                            boxShadow: `0 0 6px ${cat.color}80`,
                          }}
                        />
                        <CategoryIcon icon={cat.icon} size={12} style={{ color: cat.color, opacity: checked ? 1 : 0.3, flexShrink: 0 }} />
                        <span
                          style={{
                            flex: 1,
                            fontSize: 12,
                            color: checked ? "#cce8f4" : "rgba(100,140,160,0.5)",
                            fontFamily: "var(--font-mono)",
                          }}
                        >
                          {cat.name}
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: 10,
                            color: checked ? "rgba(0,255,255,0.3)" : "rgba(0,255,255,0.1)",
                          }}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Filename */}
              <section>
                <SectionLabel icon={<FileText size={12} />} label="Filename" />
                <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
                  <input
                    type="text"
                    value={filename}
                    onChange={(e) => setFilename(e.target.value || buildDefaultFilename())}
                    placeholder="expenses_export"
                    style={{ ...inputStyle, borderRight: "none", borderRadius: "4px 0 0 4px", flex: 1 }}
                  />
                  <div
                    style={{
                      padding: "9px 12px",
                      border: "1px solid rgba(0,255,255,0.15)",
                      borderRadius: "0 4px 4px 0",
                      background: "rgba(0,255,255,0.05)",
                      fontFamily: "var(--font-mono)",
                      fontSize: 11,
                      color: fmtInfo.color,
                      flexShrink: 0,
                    }}
                  >
                    {fmtInfo.ext}
                  </div>
                </div>
              </section>
            </div>
          )}

          {/* ════ STEP: PREVIEW ════ */}
          {step === "preview" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div
                style={{
                  padding: "14px 16px",
                  borderRadius: 6,
                  border: "1px solid rgba(0,255,255,0.12)",
                  background: "rgba(0,255,255,0.03)",
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 12,
                }}
              >
                <StatBox label="Records" value={String(filteredExpenses.length)} color="#0ff" />
                <StatBox label="Total Amount" value={formatCurrency(totalAmount)} color="#4ade80" />
                <StatBox
                  label="Format"
                  value={fmtInfo.label}
                  color={fmtInfo.color}
                />
                <StatBox
                  label="File"
                  value={`${filename}${fmtInfo.ext}`}
                  color="rgba(0,255,255,0.5)"
                  small
                />
              </div>

              {filteredExpenses.length === 0 ? (
                <div
                  style={{
                    textAlign: "center",
                    padding: "40px 0",
                    border: "1px dashed rgba(0,255,255,0.1)",
                    borderRadius: 6,
                  }}
                >
                  <p
                    style={{
                      fontFamily: "var(--font-orbitron)",
                      fontSize: 10,
                      color: "rgba(0,255,255,0.2)",
                      letterSpacing: "0.15em",
                    }}
                  >
                    — NO DATA MATCHES FILTERS —
                  </p>
                  <p style={{ fontSize: 12, color: "rgba(100,140,160,0.5)", marginTop: 8 }}>
                    Adjust your date range or category filters.
                  </p>
                </div>
              ) : (
                <>
                  <div>
                    <p
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: 9,
                        letterSpacing: "0.15em",
                        color: "rgba(0,255,255,0.3)",
                        textTransform: "uppercase",
                        marginBottom: 8,
                      }}
                    >
                      Preview — showing {Math.min(8, filteredExpenses.length)} of {filteredExpenses.length} records
                    </p>
                    <div
                      style={{
                        border: "1px solid rgba(0,255,255,0.1)",
                        borderRadius: 6,
                        overflow: "hidden",
                      }}
                    >
                      {/* Table header */}
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "90px 1fr 110px 80px",
                          padding: "7px 12px",
                          background: "rgba(0,255,255,0.06)",
                          borderBottom: "1px solid rgba(0,255,255,0.1)",
                        }}
                      >
                        {["Date", "Description", "Category", "Amount"].map((h) => (
                          <span
                            key={h}
                            style={{
                              fontFamily: "var(--font-mono)",
                              fontSize: 8,
                              letterSpacing: "0.15em",
                              color: "rgba(0,255,255,0.4)",
                              textTransform: "uppercase",
                            }}
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                      {/* Rows */}
                      {previewRows.map((e, i) => {
                        const cat = catMap[e.category];
                        return (
                          <div
                            key={e.id}
                            style={{
                              display: "grid",
                              gridTemplateColumns: "90px 1fr 110px 80px",
                              padding: "8px 12px",
                              borderBottom:
                                i < previewRows.length - 1
                                  ? "1px solid rgba(0,255,255,0.05)"
                                  : "none",
                              background:
                                i % 2 === 0 ? "transparent" : "rgba(0,255,255,0.015)",
                              alignItems: "center",
                            }}
                          >
                            <span
                              style={{
                                fontFamily: "var(--font-mono)",
                                fontSize: 10,
                                color: "rgba(0,255,255,0.35)",
                              }}
                            >
                              {e.date}
                            </span>
                            <span
                              style={{
                                fontSize: 11,
                                color: "#cce8f4",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                                paddingRight: 8,
                              }}
                            >
                              {e.description}
                            </span>
                            <span
                              style={{
                                fontSize: 10,
                                color: cat?.color ?? "rgba(0,255,255,0.3)",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                              }}
                            >
                              {cat?.name ?? e.category}
                            </span>
                            <span
                              style={{
                                fontFamily: "var(--font-mono)",
                                fontSize: 11,
                                fontWeight: 700,
                                color: "#0ff",
                              }}
                            >
                              {formatCurrency(e.amount)}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                    {filteredExpenses.length > 8 && (
                      <p
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: 9,
                          color: "rgba(0,255,255,0.2)",
                          marginTop: 6,
                          letterSpacing: "0.1em",
                          textAlign: "center",
                        }}
                      >
                        + {filteredExpenses.length - 8} more records in the exported file
                      </p>
                    )}
                  </div>
                </>
              )}
            </div>
          )}

          {/* ════ STEP: DONE ════ */}
          {step === "done" && (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "40px 0",
                gap: 16,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: "50%",
                  border: "2px solid #4ade80",
                  background: "rgba(74,222,128,0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 0 30px rgba(74,222,128,0.3)",
                }}
              >
                <CheckCircle2 size={28} color="#4ade80" />
              </div>
              <div>
                <p
                  style={{
                    fontFamily: "var(--font-orbitron)",
                    fontSize: 14,
                    fontWeight: 900,
                    color: "#4ade80",
                    letterSpacing: "0.06em",
                    marginBottom: 6,
                    textShadow: "0 0 15px rgba(74,222,128,0.4)",
                  }}
                >
                  Export Complete
                </p>
                <p style={{ fontSize: 12, color: "rgba(180,210,220,0.6)", lineHeight: 1.5 }}>
                  {filteredExpenses.length} records exported as{" "}
                  <span style={{ color: fmtInfo.color }}>{fmtInfo.label}</span>
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    color: "rgba(0,255,255,0.3)",
                    marginTop: 4,
                  }}
                >
                  {filename}{fmtInfo.ext}
                </p>
              </div>
              <button
                onClick={() => setStep("configure")}
                style={{
                  marginTop: 8,
                  padding: "8px 20px",
                  borderRadius: 4,
                  border: "1px solid rgba(0,255,255,0.2)",
                  background: "rgba(0,255,255,0.05)",
                  color: "rgba(0,255,255,0.6)",
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  letterSpacing: "0.1em",
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >
                EXPORT ANOTHER
              </button>
            </div>
          )}
        </div>

        {/* ── Footer Actions ── */}
        <div
          style={{
            padding: "16px 24px",
            borderTop: "1px solid rgba(0,255,255,0.1)",
            background: "rgba(0,255,255,0.02)",
            display: "flex",
            gap: 10,
            flexShrink: 0,
          }}
        >
          {step === "configure" && (
            <>
              <button
                onClick={onClose}
                style={{
                  flex: 1,
                  padding: "10px",
                  borderRadius: 4,
                  border: "1px solid rgba(0,255,255,0.15)",
                  background: "transparent",
                  color: "rgba(0,255,255,0.4)",
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  letterSpacing: "0.1em",
                  cursor: "pointer",
                }}
              >
                CANCEL
              </button>
              <button
                onClick={() => setStep("preview")}
                disabled={filteredExpenses.length === 0}
                style={{
                  flex: 2,
                  padding: "10px",
                  borderRadius: 4,
                  border: `1px solid ${filteredExpenses.length > 0 ? "rgba(0,255,255,0.4)" : "rgba(0,255,255,0.1)"}`,
                  background:
                    filteredExpenses.length > 0
                      ? "rgba(0,255,255,0.1)"
                      : "rgba(0,255,255,0.03)",
                  color:
                    filteredExpenses.length > 0 ? "#0ff" : "rgba(0,255,255,0.2)",
                  fontFamily: "var(--font-orbitron)",
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  cursor: filteredExpenses.length > 0 ? "pointer" : "not-allowed",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  transition: "all 0.15s",
                }}
              >
                <Eye size={13} />
                PREVIEW ({filteredExpenses.length})
              </button>
            </>
          )}

          {step === "preview" && (
            <>
              <button
                onClick={() => setStep("configure")}
                style={{
                  flex: 1,
                  padding: "10px",
                  borderRadius: 4,
                  border: "1px solid rgba(0,255,255,0.15)",
                  background: "transparent",
                  color: "rgba(0,255,255,0.4)",
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  letterSpacing: "0.1em",
                  cursor: "pointer",
                }}
              >
                ← BACK
              </button>
              <button
                onClick={handleExport}
                disabled={isExporting || filteredExpenses.length === 0}
                style={{
                  flex: 2,
                  padding: "10px",
                  borderRadius: 4,
                  border: `1px solid ${fmtInfo.color}60`,
                  background: `${fmtInfo.color}18`,
                  color: fmtInfo.color,
                  fontFamily: "var(--font-orbitron)",
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  cursor: isExporting ? "wait" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  transition: "all 0.15s",
                  boxShadow: `0 0 15px ${fmtInfo.color}20`,
                }}
              >
                {isExporting ? (
                  <>
                    <Loader2 size={13} style={{ animation: "spin 1s linear infinite" }} />
                    EXPORTING…
                  </>
                ) : (
                  <>
                    <Download size={13} />
                    EXPORT {fmtInfo.label}
                  </>
                )}
              </button>
            </>
          )}

          {step === "done" && (
            <button
              onClick={onClose}
              style={{
                flex: 1,
                padding: "10px",
                borderRadius: 4,
                border: "1px solid rgba(74,222,128,0.3)",
                background: "rgba(74,222,128,0.08)",
                color: "#4ade80",
                fontFamily: "var(--font-orbitron)",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.12em",
                cursor: "pointer",
              }}
            >
              CLOSE
            </button>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        input[type="date"]::-webkit-calendar-picker-indicator {
          filter: invert(0.4) sepia(1) saturate(5) hue-rotate(150deg);
          cursor: pointer;
        }
      `}</style>
    </>
  );
}

// ── Sub-components ────────────────────────────────────────────────────────────

function SectionLabel({
  icon,
  label,
  noMargin,
}: {
  icon: React.ReactNode;
  label: string;
  noMargin?: boolean;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 6,
        marginBottom: noMargin ? 0 : 10,
        color: "rgba(0,255,255,0.5)",
      }}
    >
      {icon}
      <span
        style={{
          fontFamily: "var(--font-orbitron)",
          fontSize: 9,
          fontWeight: 700,
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          color: "rgba(0,255,255,0.5)",
        }}
      >
        {label}
      </span>
      <div
        style={{
          flex: 1,
          height: 1,
          background: "rgba(0,255,255,0.08)",
        }}
      />
    </div>
  );
}

function StatBox({
  label,
  value,
  color,
  small,
}: {
  label: string;
  value: string;
  color: string;
  small?: boolean;
}) {
  return (
    <div>
      <p
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 8,
          letterSpacing: "0.15em",
          color: "rgba(0,255,255,0.3)",
          textTransform: "uppercase",
          marginBottom: 3,
        }}
      >
        {label}
      </p>
      <p
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: small ? 11 : 18,
          fontWeight: 700,
          color,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
          textShadow: `0 0 10px ${color}40`,
        }}
      >
        {value}
      </p>
    </div>
  );
}

const labelStyle: React.CSSProperties = {
  display: "block",
  fontFamily: "var(--font-mono)" as const,
  fontSize: 9,
  letterSpacing: "0.12em",
  color: "rgba(0,255,255,0.3)",
  textTransform: "uppercase" as const,
  marginBottom: 5,
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "9px 12px",
  borderRadius: 4,
  border: "1px solid rgba(0,255,255,0.15)",
  background: "rgba(0,10,20,0.6)",
  color: "#cce8f4",
  fontFamily: "var(--font-mono)",
  fontSize: 12,
  outline: "none",
  colorScheme: "dark" as const,
};
