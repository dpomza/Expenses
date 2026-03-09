import { Expense, CategoryConfig } from "@/app/types/expense";
import { format, startOfMonth, endOfMonth, parseISO, isWithinInterval } from "date-fns";

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  try { return format(parseISO(dateStr), "MMM d, yyyy"); }
  catch { return dateStr; }
}

export function getTotalAmount(expenses: Expense[]): number {
  return expenses.reduce((sum, e) => sum + e.amount, 0);
}

export function getCurrentMonthExpenses(expenses: Expense[]): Expense[] {
  const now = new Date();
  const start = startOfMonth(now);
  const end   = endOfMonth(now);
  return expenses.filter((e) => {
    try { return isWithinInterval(parseISO(e.date), { start, end }); }
    catch { return false; }
  });
}

export function getTopCategory(
  expenses: Expense[],
  categories: CategoryConfig[]
): { category: CategoryConfig; amount: number } | null {
  if (!expenses.length) return null;
  const totals: Record<string, number> = {};
  for (const e of expenses) totals[e.category] = (totals[e.category] || 0) + e.amount;
  const [topId, amount] = Object.entries(totals).sort((a, b) => b[1] - a[1])[0];
  const category = categories.find((c) => c.id === topId);
  if (!category) return null;
  return { category, amount };
}

export function getCategoryTotals(
  expenses: Expense[],
  categories: CategoryConfig[]
): { name: string; value: number; color: string; id: string }[] {
  const totals: Record<string, number> = {};
  for (const e of expenses) totals[e.category] = (totals[e.category] || 0) + e.amount;
  return Object.entries(totals)
    .map(([id, value]) => {
      const cat = categories.find((c) => c.id === id);
      return { id, name: cat?.name ?? id, value, color: cat?.color ?? "#475569" };
    })
    .sort((a, b) => b.value - a.value);
}

export function getMonthlyTotals(expenses: Expense[]): { month: string; amount: number }[] {
  const totals: Record<string, { amount: number; label: string }> = {};
  for (const e of expenses) {
    try {
      const d     = parseISO(e.date);
      const key   = format(d, "yyyy-MM"); // ISO-sortable key
      const label = format(d, "MMM yy");  // display label
      if (!totals[key]) totals[key] = { amount: 0, label };
      totals[key].amount += e.amount;
    } catch { /* skip */ }
  }
  return Object.entries(totals)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, { amount, label }]) => ({ month: label, amount }))
    .slice(-6);
}

export function countExpensesByCategory(expenses: Expense[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const e of expenses) counts[e.category] = (counts[e.category] || 0) + 1;
  return counts;
}

export function exportToCSV(expenses: Expense[], categories: CategoryConfig[]): void {
  const catMap = Object.fromEntries(categories.map((c) => [c.id, c.name]));
  const headers = ["Date", "Description", "Category", "Amount"];
  const rows = expenses.map((e) => [
    e.date,
    `"${e.description.replace(/"/g, '""')}"`,
    catMap[e.category] ?? e.category,
    e.amount.toFixed(2),
  ]);
  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href     = url;
  a.download = `expenses_${format(new Date(), "yyyy-MM-dd")}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
