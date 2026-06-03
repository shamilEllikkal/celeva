"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { CalendarDays, Plus, X } from "lucide-react";

type CelebrityFormProps = {
  categories: string[];
  onCancel?: () => void;
  onSuccess?: () => void;
};

const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function padNumber(value: number) {
  return String(value).padStart(2, "0");
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export function CelebrityForm({ categories, onCancel, onSuccess }: CelebrityFormProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [rating, setRating] = useState("");
  const [reviews, setReviews] = useState("");
  const [image, setImage] = useState("");
  const [eventHighlights, setEventHighlights] = useState("");
  const [availabilityDates, setAvailabilityDates] = useState<string[]>([]);
  const [availabilityTimeSlots, setAvailabilityTimeSlots] = useState<string[]>([
    "09:00 AM",
    "11:00 AM",
    "02:00 PM",
    "04:30 PM",
    "06:00 PM",
  ]);
  const [timeSlotInput, setTimeSlotInput] = useState("");
  const [monthOffset, setMonthOffset] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const todayValue = useMemo(() => {
    const now = new Date();
    return `${now.getFullYear()}-${padNumber(now.getMonth() + 1)}-${padNumber(
      now.getDate()
    )}`;
  }, []);

  const calendarDate = useMemo(() => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth() + monthOffset, 1);
  }, [monthOffset]);

  const calendarMeta = useMemo(() => {
    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const startDay = new Date(year, month, 1).getDay();
    const days = Array.from({ length: daysInMonth }, (_, index) => index + 1);
    return { year, month, daysInMonth, startDay, days };
  }, [calendarDate]);

  const selectedDateSet = useMemo(
    () => new Set(availabilityDates),
    [availabilityDates]
  );

  const sortedSelectedDates = useMemo(
    () => [...availabilityDates].sort(),
    [availabilityDates]
  );

  const toggleDate = (day: number) => {
    const dateValue = `${calendarMeta.year}-${padNumber(
      calendarMeta.month + 1
    )}-${padNumber(day)}`;
    if (dateValue <= todayValue) {
      return;
    }
    setAvailabilityDates((current) =>
      current.includes(dateValue)
        ? current.filter((value) => value !== dateValue)
        : [...current, dateValue]
    );
  };

  const addTimeSlot = () => {
    const trimmed = timeSlotInput.trim();
    if (!trimmed) {
      return;
    }
    setAvailabilityTimeSlots((current) =>
      current.includes(trimmed) ? current : [...current, trimmed]
    );
    setTimeSlotInput("");
  };

  const removeTimeSlot = (slot: string) => {
    setAvailabilityTimeSlots((current) =>
      current.filter((value) => value !== slot)
    );
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSuccess(null);

    const resolvedSlug = slug.trim() || slugify(name);
    if (!name.trim() || !resolvedSlug) {
      setError("Name and slug are required.");
      return;
    }

    const eventHighlightsList = eventHighlights
      .split("\n")
      .map((value) => value.trim())
      .filter(Boolean);
    const reviewsValue = reviews.trim() ? Number(reviews) : undefined;

    setIsSubmitting(true);
    try {
      const payload = {
        name: name.trim(),
        slug: resolvedSlug,
        specialty: specialty.trim() || undefined,
        category: category.trim() || undefined,
        price: price.trim() || undefined,
        rating: rating.trim() || undefined,
        reviews: Number.isNaN(reviewsValue) ? undefined : reviewsValue,
        image: image.trim() || undefined,
        eventHighlights: eventHighlightsList.length ? eventHighlightsList : undefined,
        availabilityDates: availabilityDates.length > 0 ? availabilityDates : undefined,
        availabilityTimeSlots:
          availabilityTimeSlots.length > 0 ? availabilityTimeSlots : undefined,
      };

      const response = await fetch("/api/celebrities", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        if (response.status === 403) {
          setError("Forbidden. Please sign in with an admin account.");
          return;
        }
        const result = await response.json().catch(() => null);
        setError(result?.error || "Failed to create celebrity.");
        return;
      }

      setSuccess("Celebrity added. Availability is now bookable.");
      router.refresh();
      onSuccess?.();
    } catch {
      setError("Failed to create celebrity.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="grid gap-6" onSubmit={handleSubmit}>
      {error ? (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-[12px] text-rose-700">
          {error}
        </div>
      ) : null}
      {success ? (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-[12px] text-emerald-700">
          {success}
        </div>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-full bg-emerald-100 text-emerald-700">
              <CalendarDays size={18} aria-hidden="true" />
            </div>
            <div>
              <h4 className="text-[16px] font-semibold text-slate-900">Profile basics</h4>
              <p className="text-[12px] text-slate-500">Define the public profile details.</p>
            </div>
          </div>

          <div className="mt-6 grid gap-4">
            <div className="grid gap-2">
              <label className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                onBlur={() => !slug && name && setSlug(slugify(name))}
                placeholder="Celebrity name"
                className="h-11 rounded-xl border border-slate-200 px-3 text-[13px] text-slate-700 outline-none focus:border-emerald-500"
              />
            </div>
            <div className="grid gap-2">
              <label className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                Slug
              </label>
              <input
                type="text"
                value={slug}
                onChange={(event) => setSlug(event.target.value)}
                placeholder="alex-stirling"
                className="h-11 rounded-xl border border-slate-200 px-3 text-[13px] text-slate-700 outline-none focus:border-emerald-500"
              />
            </div>
            <div className="grid gap-2">
              <label className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                Specialty
              </label>
              <input
                type="text"
                value={specialty}
                onChange={(event) => setSpecialty(event.target.value)}
                placeholder="Actor, keynote speaker, musician"
                className="h-11 rounded-xl border border-slate-200 px-3 text-[13px] text-slate-700 outline-none focus:border-emerald-500"
              />
            </div>
            <div className="grid gap-2">
              <label className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                Category
              </label>
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-[13px] text-slate-700 outline-none focus:border-emerald-500"
              >
                <option value="">Select category</option>
                {categories.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
          <h4 className="text-[16px] font-semibold text-slate-900">Pricing & media</h4>
          <p className="text-[12px] text-slate-500">Set the headline details for listings.</p>

          <div className="mt-6 grid gap-4">
            <div className="grid gap-2">
              <label className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                Pricing
              </label>
              <input
                type="text"
                value={price}
                onChange={(event) => setPrice(event.target.value)}
                placeholder="$5,000"
                className="h-11 rounded-xl border border-slate-200 px-3 text-[13px] text-slate-700 outline-none focus:border-emerald-500"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <label className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Rating
                </label>
                <input
                  type="text"
                  value={rating}
                  onChange={(event) => setRating(event.target.value)}
                  placeholder="4.9"
                  className="h-11 rounded-xl border border-slate-200 px-3 text-[13px] text-slate-700 outline-none focus:border-emerald-500"
                />
              </div>
              <div className="grid gap-2">
                <label className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Reviews
                </label>
                <input
                  type="number"
                  value={reviews}
                  onChange={(event) => setReviews(event.target.value)}
                  placeholder="120"
                  className="h-11 rounded-xl border border-slate-200 px-3 text-[13px] text-slate-700 outline-none focus:border-emerald-500"
                />
              </div>
            </div>
            <div className="grid gap-2">
              <label className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                Profile image URL
              </label>
              <input
                type="text"
                value={image}
                onChange={(event) => setImage(event.target.value)}
                placeholder="/images/featured-talent.png"
                className="h-11 rounded-xl border border-slate-200 px-3 text-[13px] text-slate-700 outline-none focus:border-emerald-500"
              />
            </div>
            <div className="grid gap-2">
              <label className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                Event highlights (one URL per line)
              </label>
              <textarea
                value={eventHighlights}
                onChange={(event) => setEventHighlights(event.target.value)}
                placeholder="/images/event-1.png"
                className="min-h-28 rounded-xl border border-slate-200 px-3 py-2 text-[13px] text-slate-700 outline-none focus:border-emerald-500"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-[16px] font-semibold text-slate-900">Availability calendar</h4>
              <p className="text-[12px] text-slate-500">
                Select available days for bookings.
              </p>
            </div>
            <div className="flex items-center gap-2 text-[12px] font-semibold text-slate-600">
              <button
                type="button"
                onClick={() => setMonthOffset((value) => value - 1)}
                className="rounded-full border border-slate-200 px-3 py-1"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={() => setMonthOffset((value) => value + 1)}
                className="rounded-full border border-slate-200 px-3 py-1"
              >
                Next
              </button>
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-slate-100 bg-slate-50 p-4">
            <div className="flex items-center justify-between">
              <p className="text-[13px] font-semibold text-slate-700">
                {calendarDate.toLocaleString("en-US", { month: "long" })} {calendarMeta.year}
              </p>
              <button
                type="button"
                onClick={() => setAvailabilityDates([])}
                className="text-[11px] font-semibold text-slate-500"
              >
                Clear all
              </button>
            </div>

            <div className="mt-4 grid grid-cols-7 gap-2 text-center">
              {weekDays.map((day) => (
                <span
                  key={day}
                  className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400"
                >
                  {day}
                </span>
              ))}
              {Array.from({ length: calendarMeta.startDay }).map((_, index) => (
                <span key={`spacer-${index}`} className="h-9" />
              ))}
              {calendarMeta.days.map((day) => {
                const dateValue = `${calendarMeta.year}-${padNumber(
                  calendarMeta.month + 1
                )}-${padNumber(day)}`;
                const isSelected = selectedDateSet.has(dateValue);
                const isDisabled = dateValue <= todayValue;
                return (
                  <button
                    key={dateValue}
                    type="button"
                    onClick={() => toggleDate(day)}
                    disabled={isDisabled}
                    className={`h-9 rounded-full text-[12px] font-semibold transition ${
                      isSelected
                        ? "bg-emerald-600 text-white"
                        : isDisabled
                          ? "border border-slate-200 text-slate-400 opacity-50"
                          : "border border-slate-200 text-slate-600 hover:border-emerald-400"
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {sortedSelectedDates.length === 0 ? (
              <p className="text-[12px] text-slate-500">
                No days selected yet.
              </p>
            ) : (
              sortedSelectedDates.map((date) => (
                <span
                  key={date}
                  className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700"
                >
                  {date}
                </span>
              ))
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
          <h4 className="text-[16px] font-semibold text-slate-900">Time slots</h4>
          <p className="text-[12px] text-slate-500">
            These time slots are shown on the booking page.
          </p>

          <div className="mt-4 flex gap-2">
            <input
              type="text"
              value={timeSlotInput}
              onChange={(event) => setTimeSlotInput(event.target.value)}
              placeholder="Add time slot (e.g. 08:30 PM)"
              className="h-10 flex-1 rounded-xl border border-slate-200 px-3 text-[12px] text-slate-700 outline-none focus:border-emerald-500"
            />
            <button
              type="button"
              onClick={addTimeSlot}
              className="inline-flex h-10 items-center gap-1 rounded-xl bg-emerald-600 px-3 text-[12px] font-semibold text-white"
            >
              <Plus size={14} aria-hidden="true" />
              Add
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {availabilityTimeSlots.length === 0 ? (
              <p className="text-[12px] text-slate-500">No time slots yet.</p>
            ) : (
              availabilityTimeSlots.map((slot) => (
                <span
                  key={slot}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold text-slate-600"
                >
                  {slot}
                  <button
                    type="button"
                    onClick={() => removeTimeSlot(slot)}
                    className="text-slate-400 hover:text-slate-600"
                    aria-label={`Remove ${slot}`}
                  >
                    <X size={12} aria-hidden="true" />
                  </button>
                </span>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-slate-200 px-4 py-2 text-[12px] font-semibold text-slate-600"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-xl bg-emerald-600 px-5 py-2 text-[12px] font-semibold text-white shadow-[0_18px_32px_rgba(16,185,129,0.25)] transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "Saving..." : "Save celebrity"}
        </button>
      </div>
    </form>
  );
}
