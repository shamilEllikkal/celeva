"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronDown, Search, SlidersHorizontal, Star } from "lucide-react";
import { TalentCard } from "@/components/talent-card";
import { useCelebrityStore } from "@/store/celebrity-store";

const sortOptions = ["Recommended", "Highest Rated", "Price: Low to High"];

function priceNumber(price: string) {
  return Number(price.replace(/[$,]/g, ""));
}

export function ExploreControls() {
  const { talents, categories, isLoading, error, fetchCelebrities, fetchCategories } = useCelebrityStore();
  const [selectedCategory, setSelectedCategory] = useState("All Talent");
  const [price, setPrice] = useState(10000);
  const [rating, setRating] = useState("All");
  const [sort, setSort] = useState("Recommended");
  const [sortOpen, setSortOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(3);
  const showSkeletons = isLoading && talents.length === 0 && categories.length === 0;
  const categoryOptions = useMemo(() => {
    const cleaned = categories.filter(Boolean).filter((value) => value !== "All Talent");
    return ["All Talent", ...cleaned];
  }, [categories]);

  useEffect(() => {
    fetchCelebrities();
    fetchCategories();
  }, [fetchCategories, fetchCelebrities]);

  const filteredTalents = useMemo(() => {
    const minimumRating = rating === "5.0" ? 5 : rating === "4.0+" ? 4 : 0;

    const next = talents.filter((talent) => {
      const categoryMatch =
        selectedCategory === "All Talent" || talent.category === selectedCategory;
      const priceMatch = priceNumber(talent.price) <= price;
      const ratingMatch = Number(talent.rating) >= minimumRating;

      return categoryMatch && priceMatch && ratingMatch;
    });

    if (sort === "Highest Rated") {
      next.sort((a, b) => Number(b.rating) - Number(a.rating));
    }

    if (sort === "Price: Low to High") {
      next.sort((a, b) => priceNumber(a.price) - priceNumber(b.price));
    }

    return next;
  }, [price, rating, selectedCategory, sort, talents]);

  const visibleTalents = filteredTalents.slice(0, visibleCount);

  return (
    <section className="mx-auto max-w-none px-[22px] py-[17px]">
      <div className="flex flex-col gap-5 pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-[36px] font-semibold leading-tight">
            Discover Elite Talent
          </h1>
          <label className="mt-[9px] flex h-[42px] w-full max-w-[482px] items-center gap-3 rounded-[8px] border border-[color:var(--border)] bg-white px-3 text-[12px] text-[color:var(--soft-muted)]">
            <Search aria-hidden="true" size={16} />
            <input
              type="search"
              name="explore-search"
              placeholder="Search athletes, musicians, or creators..."
              className="min-w-0 flex-1 bg-transparent text-[12px] text-[color:var(--ink)] outline-none placeholder:text-[color:var(--soft-muted)]"
            />
          </label>
        </div>
        <div className="relative self-start lg:self-auto">
          <button
            type="button"
            onClick={() => setSortOpen((value) => !value)}
            className="inline-flex h-12 items-center gap-3 rounded-xl px-2 text-[9px] font-semibold uppercase tracking-[0.12em] text-[color:var(--ink)]"
            aria-expanded={sortOpen}
          >
            Sort by:
            <span className="text-[12px] normal-case tracking-normal text-[color:var(--primary)]">
              {sort}
            </span>
            <ChevronDown aria-hidden="true" size={17} />
          </button>
          {sortOpen ? (
            <div className="absolute right-0 z-20 mt-2 w-44 overflow-hidden rounded-[8px] border border-[color:var(--border)] bg-white shadow-[0_18px_40px_rgba(15,23,42,0.12)]">
              {sortOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    setSort(option);
                    setSortOpen(false);
                  }}
                  className={`block w-full px-4 py-3 text-left text-[12px] transition hover:bg-[color:var(--surface)] ${
                    option === sort ? "text-[color:var(--primary)]" : ""
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      <div className="grid gap-[18px] lg:grid-cols-[208px_1fr]">
        <aside className="space-y-[28px]">
          {showSkeletons ? (
            <div className="space-y-6">
              <div className="h-6 w-28 animate-pulse rounded-lg bg-[color:var(--surface)]" />
              <div className="flex flex-wrap gap-2">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div
                    key={`cat-skeleton-${index}`}
                    className="h-8 w-20 animate-pulse rounded-full bg-[color:var(--surface)]"
                  />
                ))}
              </div>
              <div className="h-px w-full bg-[color:var(--border)]" />
              <div className="h-6 w-32 animate-pulse rounded-lg bg-[color:var(--surface)]" />
              <div className="h-3 w-full animate-pulse rounded-full bg-[color:var(--surface)]" />
              <div className="mt-3 flex justify-between text-xs font-semibold text-[color:var(--muted)]">
                <span className="h-3 w-10 animate-pulse rounded bg-[color:var(--surface)]" />
                <span className="h-3 w-12 animate-pulse rounded bg-[color:var(--surface)]" />
              </div>
              <div className="h-6 w-36 animate-pulse rounded-lg bg-[color:var(--surface)]" />
              <div className="space-y-3">
                {Array.from({ length: 3 }).map((_, index) => (
                  <div
                    key={`rating-skeleton-${index}`}
                    className="h-4 w-24 animate-pulse rounded bg-[color:var(--surface)]"
                  />
                ))}
              </div>
            </div>
          ) : (
            <>
              <section>
                <h2 className="text-[20px] font-semibold">Categories</h2>
                <div className="mt-[10px] flex flex-wrap gap-2">
                  {categoryOptions.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(category);
                        setVisibleCount(3);
                      }}
                      className={`rounded-full px-3 py-2 text-[11px] font-semibold transition ${
                        selectedCategory === category
                          ? "bg-[color:var(--primary)] text-white"
                          : "bg-[#eef0ef] text-[color:var(--muted)] hover:text-[color:var(--primary)]"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </section>

              <section className="border-y border-[color:var(--border)] py-[22px]">
                <h2 className="text-[20px] font-semibold">Price Range</h2>
                <input
                  type="range"
                  min="100"
                  max="10000"
                  step="100"
                  value={price}
                  onChange={(event) => {
                    setPrice(Number(event.target.value));
                    setVisibleCount(3);
                  }}
                  className="mt-6 w-full accent-[color:var(--primary)]"
                  aria-label="Maximum price"
                />
                <div className="mt-3 flex justify-between text-xs font-semibold text-[color:var(--muted)]">
                  <span>$100</span>
                  <span>${price.toLocaleString()}</span>
                </div>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold">Minimum Rating</h2>
                <div className="mt-4 space-y-3 text-[12px] text-[color:var(--ink)]">
                  {["All", "5.0", "4.0+"].map((item) => (
                    <label key={item} className="flex cursor-pointer items-center gap-2">
                      <input
                        type="radio"
                        name="rating"
                        value={item}
                        checked={rating === item}
                        onChange={() => {
                          setRating(item);
                          setVisibleCount(3);
                        }}
                        className="size-4 accent-[color:var(--primary)]"
                      />
                      <Star
                        aria-hidden="true"
                        size={14}
                        className="fill-[color:var(--primary)] text-[color:var(--primary)]"
                      />
                      {item}
                    </label>
                  ))}
                </div>
              </section>

              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-xl border border-[color:var(--border)] bg-white px-4 py-3 font-semibold text-[color:var(--primary)] lg:hidden"
              >
                <SlidersHorizontal aria-hidden="true" size={18} />
                Filters
              </button>
            </>
          )}
        </aside>

        <section>
          {error ? (
            <div className="rounded-[10px] border border-rose-200 bg-rose-50 px-4 py-3 text-[12px] text-rose-700">
              {error}
            </div>
          ) : null}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {isLoading && visibleTalents.length === 0
              ? Array.from({ length: 6 }).map((_, index) => (
                  <div
                    key={`skeleton-${index}`}
                    className="h-[320px] animate-pulse rounded-[8px] border border-[color:var(--border)] bg-white"
                  />
                ))
              : visibleTalents.map((talent) => (
                  <TalentCard key={talent.slug} talent={talent} />
                ))}
          </div>
          {visibleCount < filteredTalents.length ? (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((count) => count + 3)}
                className="h-11 rounded-[8px] border border-[color:var(--border)] bg-white px-6 text-[13px] font-semibold text-[color:var(--primary)] transition hover:border-[color:var(--primary)]"
              >
                Show More
              </button>
            </div>
          ) : null}
        </section>
      </div>
    </section>
  );
}
