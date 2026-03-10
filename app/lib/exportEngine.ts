import { Expense, CategoryConfig } from "@/app/types/expense";
import { format } from "date-fns";

export type ExportFormat = "csv" | "json" | "pdf";

export interface ExportOptions {
  format: ExportFormat;
  dateFrom: string;
  dateTo: string;
  selectedCategories: string[]; // empty = all categories
  filename: string;
}

// ── Filtering ─────────────────────────────────────────────────────────────────

export function filterExpensesForExport(
  expenses: Expense[],
  options: Pick<ExportOptions, "dateFrom" | "dateTo" | "selectedCategories">
): Expense[] {
  return expenses
    .filter((e) => {
      if (options.dateFrom && e.date < options.dateFrom) return false;
      if (options.dateTo && e.date > options.dateTo) return false;
      if (
        options.selectedCategories.length > 0 &&
        !options.selectedCategories.includes(e.category)
      )
        return false;
      return true;
    })
    .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt));
}

// ── CSV ───────────────────────────────────────────────────────────────────────

export function exportAsCSV(
  expenses: Expense[],
  categories: CategoryConfig[],
  filename: string
): void {
  const catMap = Object.fromEntries(categories.map((c) => [c.id, c.name]));
  const headers = ["Date", "Description", "Category", "Amount (USD)", "ID"];
  const rows = expenses.map((e) => [
    e.date,
    `"${e.description.replace(/"/g, '""')}"`,
    `"${(catMap[e.category] ?? e.category).replace(/"/g, '""')}"`,
    e.amount.toFixed(2),
    e.id,
  ]);
  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  downloadBlob(csv, `${filename}.csv`, "text/csv;charset=utf-8;");
}

// ── JSON ──────────────────────────────────────────────────────────────────────

export function exportAsJSON(
  expenses: Expense[],
  categories: CategoryConfig[],
  filename: string
): void {
  const catMap = Object.fromEntries(categories.map((c) => [c.id, c.name]));
  const payload = {
    meta: {
      exportedAt: new Date().toISOString(),
      source: "ControlGastos",
      totalRecords: expenses.length,
      totalAmount: parseFloat(
        expenses.reduce((s, e) => s + e.amount, 0).toFixed(2)
      ),
    },
    expenses: expenses.map((e) => ({
      id: e.id,
      date: e.date,
      description: e.description,
      category: catMap[e.category] ?? e.category,
      categoryId: e.category,
      amount: e.amount,
      createdAt: e.createdAt,
    })),
  };
  downloadBlob(
    JSON.stringify(payload, null, 2),
    `${filename}.json`,
    "application/json"
  );
}

// ── PDF (browser print) ───────────────────────────────────────────────────────

export function exportAsPDF(
  expenses: Expense[],
  categories: CategoryConfig[],
  filename: string
): void {
  const catMap = Object.fromEntries(categories.map((c) => [c.id, c.name]));
  const catColorMap = Object.fromEntries(categories.map((c) => [c.id, c.color]));
  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const generatedOn = format(new Date(), "MMMM d, yyyy 'at' h:mm a");

  // Group by category for summary
  const categoryTotals: Record<string, { name: string; count: number; amount: number; color: string }> = {};
  for (const e of expenses) {
    if (!categoryTotals[e.category]) {
      categoryTotals[e.category] = {
        name: catMap[e.category] ?? e.category,
        count: 0,
        amount: 0,
        color: catColorMap[e.category] ?? "#64748b",
      };
    }
    categoryTotals[e.category].count += 1;
    categoryTotals[e.category].amount += e.amount;
  }

  const summaryRows = Object.values(categoryTotals)
    .sort((a, b) => b.amount - a.amount)
    .map(
      (cat) =>
        `<tr>
          <td><span class="cat-dot" style="background:${cat.color}"></span>${cat.name}</td>
          <td class="center">${cat.count}</td>
          <td class="right">$${cat.amount.toFixed(2)}</td>
        </tr>`
    )
    .join("");

  const expenseRows = expenses
    .map(
      (e, i) =>
        `<tr class="${i % 2 === 1 ? "alt" : ""}">
          <td>${e.date}</td>
          <td class="desc">${e.description}</td>
          <td>
            <span class="badge" style="background:${catColorMap[e.category] ?? "#475569"}22;color:${catColorMap[e.category] ?? "#475569"};border-color:${catColorMap[e.category] ?? "#475569"}44">
              ${catMap[e.category] ?? e.category}
            </span>
          </td>
          <td class="right amount">$${e.amount.toFixed(2)}</td>
        </tr>`
    )
    .join("");

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>${filename}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Segoe UI', system-ui, sans-serif; background: #fff; color: #1e293b; font-size: 13px; }
    .page { max-width: 900px; margin: 0 auto; padding: 40px 48px; }

    /* Header */
    .header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 32px; padding-bottom: 20px; border-bottom: 3px solid #0ea5e9; }
    .brand { font-size: 10px; font-weight: 700; letter-spacing: 0.2em; color: #0ea5e9; text-transform: uppercase; margin-bottom: 6px; }
    h1 { font-size: 26px; font-weight: 800; color: #0f172a; letter-spacing: -0.02em; }
    .meta { text-align: right; }
    .meta p { font-size: 11px; color: #64748b; line-height: 1.6; }
    .meta strong { color: #334155; }

    /* Summary cards */
    .cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 28px; }
    .card { background: #f0f9ff; border: 1px solid #bae6fd; border-radius: 8px; padding: 14px 18px; }
    .card-label { font-size: 10px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #64748b; margin-bottom: 4px; }
    .card-value { font-size: 24px; font-weight: 800; color: #0369a1; }
    .card-sub { font-size: 11px; color: #94a3b8; margin-top: 2px; }

    /* Category summary */
    .section-title { font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #94a3b8; margin-bottom: 10px; }
    .cat-table { width: 100%; border-collapse: collapse; margin-bottom: 28px; font-size: 12px; }
    .cat-table th { background: #f8fafc; padding: 8px 12px; text-align: left; font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; color: #64748b; border-bottom: 2px solid #e2e8f0; font-weight: 700; }
    .cat-table td { padding: 8px 12px; border-bottom: 1px solid #f1f5f9; }
    .cat-table td.center { text-align: center; }
    .cat-table td.right { text-align: right; font-weight: 600; color: #0369a1; }
    .cat-dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 8px; }

    /* Main table */
    .main-table { width: 100%; border-collapse: collapse; font-size: 12px; }
    .main-table th { background: #0369a1; color: white; padding: 10px 12px; text-align: left; font-weight: 700; font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; }
    .main-table th.right { text-align: right; }
    .main-table td { padding: 9px 12px; border-bottom: 1px solid #f1f5f9; vertical-align: middle; }
    .main-table tr.alt td { background: #f8fafc; }
    .main-table td.right { text-align: right; }
    .main-table td.amount { font-weight: 700; color: #0369a1; font-size: 13px; }
    .main-table td.desc { max-width: 240px; }
    .badge { display: inline-block; padding: 2px 8px; border-radius: 99px; font-size: 10px; font-weight: 600; border: 1px solid; }

    /* Footer */
    .footer { margin-top: 32px; padding-top: 16px; border-top: 1px solid #e2e8f0; display: flex; justify-content: space-between; align-items: center; }
    .footer p { font-size: 10px; color: #94a3b8; }
    .total-row td { font-weight: 800; background: #eff6ff !important; color: #0369a1; border-top: 2px solid #bfdbfe; font-size: 13px; }

    @media print {
      .page { padding: 20px 24px; }
      body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    }
  </style>
</head>
<body>
  <div class="page">
    <div class="header">
      <div>
        <p class="brand">ControlGastos</p>
        <h1>Expense Report</h1>
      </div>
      <div class="meta">
        <p><strong>File:</strong> ${filename}</p>
        <p><strong>Generated:</strong> ${generatedOn}</p>
        <p><strong>Records:</strong> ${expenses.length} expenses</p>
      </div>
    </div>

    <div class="cards">
      <div class="card">
        <div class="card-label">Total Expenses</div>
        <div class="card-value">${expenses.length}</div>
        <div class="card-sub">records exported</div>
      </div>
      <div class="card">
        <div class="card-label">Total Amount</div>
        <div class="card-value">$${total.toFixed(2)}</div>
        <div class="card-sub">USD</div>
      </div>
      <div class="card">
        <div class="card-label">Categories</div>
        <div class="card-value">${Object.keys(categoryTotals).length}</div>
        <div class="card-sub">distinct categories</div>
      </div>
    </div>

    <p class="section-title">Category Breakdown</p>
    <table class="cat-table">
      <thead><tr><th>Category</th><th class="center">Count</th><th class="right">Total</th></tr></thead>
      <tbody>${summaryRows}</tbody>
    </table>

    <p class="section-title">Transaction Detail</p>
    <table class="main-table">
      <thead>
        <tr>
          <th>Date</th>
          <th>Description</th>
          <th>Category</th>
          <th class="right">Amount</th>
        </tr>
      </thead>
      <tbody>
        ${expenseRows}
        <tr class="total-row">
          <td colspan="3">TOTAL</td>
          <td class="right">$${total.toFixed(2)}</td>
        </tr>
      </tbody>
    </table>

    <div class="footer">
      <p>ControlGastos · Personal Finance Tracker</p>
      <p>Exported ${new Date().toISOString()}</p>
    </div>
  </div>
  <script>
    window.onload = function() {
      setTimeout(function() { window.print(); }, 300);
    };
  <\/script>
</body>
</html>`;

  const win = window.open("", "_blank", "width=900,height=700");
  if (win) {
    win.document.write(html);
    win.document.close();
  }
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function downloadBlob(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function buildDefaultFilename(): string {
  return `expenses_${format(new Date(), "yyyy-MM-dd")}`;
}
