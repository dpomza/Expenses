"use client";

import { useState, useEffect, useCallback } from "react";
import { CategoryConfig, DEFAULT_CATEGORIES } from "@/app/types/expense";
import {
  getCategories,
  addCategory,
  updateCategory,
  deleteCategoryById,
  generateId,
  slugify,
} from "@/app/lib/storage";

export function useCategories() {
  // Initialize with DEFAULT_CATEGORIES so SSR and first client render match.
  // After mount, useEffect replaces this with the actual localStorage value.
  const [categories, setCategories] = useState<CategoryConfig[]>(DEFAULT_CATEGORIES);

  useEffect(() => {
    const stored = getCategories();
    setCategories(stored);
  }, []);

  const refresh = useCallback(() => setCategories(getCategories()), []);

  const add = useCallback((data: Omit<CategoryConfig, "id">) => {
    const id = `${slugify(data.name)}-${generateId().slice(0, 6)}`;
    const cat: CategoryConfig = { ...data, id };
    addCategory(cat);
    setCategories(getCategories());
    return cat;
  }, []);

  const update = useCallback((updated: CategoryConfig) => {
    updateCategory(updated);
    setCategories(getCategories());
  }, []);

  /** Delete a category; expenses using it are reassigned to reassignToId. */
  const remove = useCallback((id: string, reassignToId: string) => {
    deleteCategoryById(id, reassignToId);
    setCategories(getCategories());
  }, []);

  return { categories, refresh, add, update, remove };
}
