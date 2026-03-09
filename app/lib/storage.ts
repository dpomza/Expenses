import { Expense, CategoryConfig, DEFAULT_CATEGORIES } from "@/app/types/expense";

const EXPENSE_KEY  = "cg_expenses";
const CATEGORY_KEY = "cg_categories";

// ── Expenses ─────────────────────────────────────────────────────────────────

export function getExpenses(): Expense[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(EXPENSE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

export function saveExpenses(expenses: Expense[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(EXPENSE_KEY, JSON.stringify(expenses));
}

export function addExpense(expense: Expense): void {
  const list = getExpenses();
  list.push(expense);
  saveExpenses(list);
}

export function updateExpense(updated: Expense): void {
  const list = getExpenses();
  const idx = list.findIndex((e) => e.id === updated.id);
  if (idx !== -1) { list[idx] = updated; saveExpenses(list); }
}

export function deleteExpense(id: string): void {
  saveExpenses(getExpenses().filter((e) => e.id !== id));
}

/** Bulk-reassign expenses that use `fromId` to `toId`. */
export function reassignCategory(fromId: string, toId: string): void {
  const list = getExpenses().map((e) =>
    e.category === fromId ? { ...e, category: toId } : e
  );
  saveExpenses(list);
}

// ── Categories ────────────────────────────────────────────────────────────────

export function getCategories(): CategoryConfig[] {
  if (typeof window === "undefined") return DEFAULT_CATEGORIES;
  try {
    const raw = localStorage.getItem(CATEGORY_KEY);
    if (!raw) return DEFAULT_CATEGORIES;
    const parsed: CategoryConfig[] = JSON.parse(raw);
    return parsed.length > 0 ? parsed : DEFAULT_CATEGORIES;
  } catch { return DEFAULT_CATEGORIES; }
}

export function saveCategories(categories: CategoryConfig[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(CATEGORY_KEY, JSON.stringify(categories));
}

export function addCategory(cat: CategoryConfig): void {
  const list = getCategories();
  list.push(cat);
  saveCategories(list);
}

export function updateCategory(updated: CategoryConfig): void {
  const list = getCategories();
  const idx = list.findIndex((c) => c.id === updated.id);
  if (idx !== -1) { list[idx] = updated; saveCategories(list); }
}

/** Delete a category and reassign its expenses to `reassignToId`. */
export function deleteCategoryById(id: string, reassignToId: string): void {
  reassignCategory(id, reassignToId);
  saveCategories(getCategories().filter((c) => c.id !== id));
}

// ── Helpers ───────────────────────────────────────────────────────────────────

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function slugify(name: string): string {
  return name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}
