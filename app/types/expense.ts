// Category is now a dynamic string (no longer a union type)
export type Category = string;

export interface CategoryConfig {
  id: string;      // stable slug used as the category value on expenses
  name: string;    // display name
  color: string;   // hex, used in charts
  icon: string;    // lucide icon key
}

export interface Expense {
  id: string;
  date: string; // YYYY-MM-DD
  amount: number;
  category: string; // references CategoryConfig.id
  description: string;
  createdAt: string;
}

export interface ExpenseFilters {
  search: string;
  category: string; // "All" or CategoryConfig.id
  dateFrom: string;
  dateTo: string;
}

// ── Default categories (used when localStorage is empty) ──────────────────────

export const DEFAULT_CATEGORIES: CategoryConfig[] = [
  { id: "food",           name: "Food",           color: "#22d3ee", icon: "utensils"     },
  { id: "transportation", name: "Transportation", color: "#818cf8", icon: "car"          },
  { id: "entertainment",  name: "Entertainment",  color: "#a78bfa", icon: "film"         },
  { id: "shopping",       name: "Shopping",       color: "#f472b6", icon: "shopping-bag" },
  { id: "bills",          name: "Bills",          color: "#fb923c", icon: "file-text"    },
  { id: "other",          name: "Other",          color: "#475569", icon: "box"          },
];

// ── Icon picker options ───────────────────────────────────────────────────────

export const ICON_OPTIONS = [
  "utensils", "car", "film", "shopping-bag", "file-text", "box",
  "zap", "heart", "home", "music", "plane", "coffee",
  "gift", "star", "briefcase", "gamepad-2", "book", "wifi",
  "activity", "anchor", "aperture", "award", "camera",
  "cpu", "database", "feather", "globe", "layers",
] as const;

export type IconOption = typeof ICON_OPTIONS[number];

// ── Preset colors for category picker ────────────────────────────────────────

export const COLOR_PRESETS = [
  "#22d3ee", "#06b6d4", "#818cf8", "#6366f1",
  "#a78bfa", "#8b5cf6", "#f472b6", "#ec4899",
  "#fb923c", "#f97316", "#4ade80", "#22c55e",
  "#facc15", "#eab308", "#f87171", "#ef4444",
  "#94a3b8", "#475569",
];
