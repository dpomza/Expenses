"use client";

import { useState, useEffect, useCallback } from "react";
import { Expense, ExpenseFilters } from "@/app/types/expense";
import {
  getExpenses,
  addExpense,
  updateExpense,
  deleteExpense,
  generateId,
} from "@/app/lib/storage";
import { parseISO, isValid } from "date-fns";

function applyFilters(expenses: Expense[], filters: ExpenseFilters): Expense[] {
  return expenses.filter((e) => {
    if (filters.search) {
      const q = filters.search.toLowerCase();
      if (
        !e.description.toLowerCase().includes(q) &&
        !e.category.toLowerCase().includes(q)
      )
        return false;
    }
    if (filters.category !== "All" && e.category !== filters.category) return false;
    if (filters.dateFrom) {
      try {
        const f = parseISO(filters.dateFrom);
        if (isValid(f) && parseISO(e.date) < f) return false;
      } catch { /* skip */ }
    }
    if (filters.dateTo) {
      try {
        const t = parseISO(filters.dateTo);
        if (isValid(t) && parseISO(e.date) > t) return false;
      } catch { /* skip */ }
    }
    return true;
  });
}

export function useExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [filters, setFilters]   = useState<ExpenseFilters>({
    search:   "",
    category: "All",
    dateFrom: "",
    dateTo:   "",
  });

  useEffect(() => {
    setExpenses(getExpenses());
  }, []);

  const refresh = useCallback(() => setExpenses(getExpenses()), []);

  const add = useCallback((data: Omit<Expense, "id" | "createdAt">) => {
    const expense: Expense = {
      ...data,
      id:        generateId(),
      createdAt: new Date().toISOString(),
    };
    addExpense(expense);
    setExpenses(getExpenses());
    return expense;
  }, []);

  const update = useCallback((expense: Expense) => {
    updateExpense(expense);
    setExpenses(getExpenses());
  }, []);

  const remove = useCallback((id: string) => {
    deleteExpense(id);
    setExpenses(getExpenses());
  }, []);

  const sorted = applyFilters(expenses, filters).sort((a, b) => {
    if (b.date !== a.date) return b.date.localeCompare(a.date);
    return b.createdAt.localeCompare(a.createdAt);
  });

  return { expenses, filtered: sorted, filters, setFilters, refresh, add, update, remove };
}
