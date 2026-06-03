import { create } from "zustand";
import type { Talent } from "@/lib/talents";

type CelebrityFilters = {
  q?: string;
  category?: string;
};

type CelebrityState = {
  talents: Talent[];
  categories: string[];
  categoriesLoading: boolean;
  isLoading: boolean;
  error: string | null;
  lastFetchedAt: number | null;
  fetchCelebrities: (filters?: CelebrityFilters, options?: { force?: boolean }) => Promise<void>;
  fetchCategories: (options?: { force?: boolean }) => Promise<void>;
  fetchCelebrityBySlug: (slug: string) => Promise<Talent | null>;
};

export const useCelebrityStore = create<CelebrityState>((set) => ({
  talents: [],
  categories: [],
  categoriesLoading: false,
  isLoading: false,
  error: null,
  lastFetchedAt: null,
  fetchCelebrities: async (filters, options) => {
    if (!options?.force && !filters?.q && !filters?.category) {
      const current = useCelebrityStore.getState();
      if (current.talents.length > 0) {
        return;
      }
    }
    set({ isLoading: true, error: null });
    try {
      const params = new URLSearchParams();
      if (filters?.q) {
        params.set("q", filters.q);
      }
      if (filters?.category && filters.category !== "All Talent") {
        params.set("category", filters.category);
      }

      const query = params.toString();
      const response = await fetch(`/api/celebrities${query ? `?${query}` : ""}`);
      if (!response.ok) {
        throw new Error("Failed to load celebrities.");
      }

      const result = await response.json();
      set({ talents: result.data ?? [], isLoading: false, lastFetchedAt: Date.now() });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : "Failed to load celebrities.", isLoading: false });
    }
  },
  fetchCategories: async (options) => {
    const current = useCelebrityStore.getState();
    if (!options?.force && current.categories.length > 0) {
      return;
    }
    if (current.categoriesLoading) {
      return;
    }

    set({ categoriesLoading: true, error: null });
    try {
      const response = await fetch("/api/categories");
      if (!response.ok) {
        throw new Error("Failed to load categories.");
      }

      const result = await response.json();
      const categories = Array.isArray(result.data) ? result.data : [];
      set({ categories, categoriesLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : "Failed to load categories.", categoriesLoading: false });
    }
  },
  fetchCelebrityBySlug: async (slug) => {
    try {
      const response = await fetch(`/api/celebrities/${slug}`);
      if (!response.ok) {
        return null;
      }
      const result = await response.json();
      return result.data ?? null;
    } catch {
      return null;
    }
  },
}));
