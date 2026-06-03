"use client";

import { useEffect, useMemo, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { useUserStore } from "@/store/user-store";

const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function padNumber(value: number) {
  return String(value).padStart(2, "0");
}

function parseDate(value: string) {
  return new Date(`${value}T00:00:00`);
}

function formatDisplayDate(value: string) {
  const date = parseDate(value);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

type BookingSelectorProps = {
  talentSlug: string;
  talentPrice: string;
  label?: string;
  className?: string;
};

export function BookingSelector({
  talentSlug,
  talentPrice,
  label = "Select Availability",
  className,
}: BookingSelectorProps) {
  const user = useUserStore((state) => state.user);
  const fetchUser = useUserStore((state) => state.fetchUser);
  const isUserLoading = useUserStore((state) => state.isLoading);
  const [open, setOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [availabilityDates, setAvailabilityDates] = useState<string[]>([]);
  const [availabilityTimeSlots, setAvailabilityTimeSlots] = useState<string[]>([]);
  const [monthOffset, setMonthOffset] = useState(0);
  const [availabilityLoading, setAvailabilityLoading] = useState(false);
  const [eventType, setEventType] = useState("");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const userName = user?.name ?? (user?.email ? user.email.split("@")[0] : null);

  const calendarDate = useMemo(() => {
    if (!availabilityDates.length) {
      const now = new Date();
      return new Date(now.getFullYear(), now.getMonth() + monthOffset, 1);
    }

    const reference = parseDate(availabilityDates[0]);
    return new Date(reference.getFullYear(), reference.getMonth() + monthOffset, 1);
  }, [availabilityDates, monthOffset]);

  const calendarMeta = useMemo(() => {
    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const startDay = new Date(year, month, 1).getDay();
    const days = Array.from({ length: daysInMonth }, (_, index) => index + 1);
    return { year, month, daysInMonth, startDay, days };
  }, [calendarDate]);

  const availabilitySet = useMemo(
    () => new Set(availabilityDates),
    [availabilityDates]
  );

  useEffect(() => {
    if (!open) {
      document.body.style.overflow = "";
      document.body.classList.remove("booking-modal-open");
      return;
    }

    document.body.style.overflow = "hidden";
    document.body.classList.add("booking-modal-open");
    return () => {
      document.body.style.overflow = "";
      document.body.classList.remove("booking-modal-open");
    };
  }, [open]);

  useEffect(() => {
    if (!open || user || isUserLoading) {
      return;
    }

    void fetchUser({ force: true });
  }, [fetchUser, isUserLoading, open, user]);

  useEffect(() => {
    if (!open) {
      return;
    }

    let active = true;
    const loadAvailability = async () => {
      setAvailabilityLoading(true);
      try {
        const response = await fetch(`/api/talents/${talentSlug}`, {
          cache: "no-store",
        });

        if (!response.ok) {
          if (active) {
            setAvailabilityDates([]);
            setAvailabilityTimeSlots([]);
            setSelectedDate(null);
            setSelectedTime(null);
          }
          return;
        }

        const result = await response.json().catch(() => null);
        const dates = Array.isArray(result?.data?.availabilityDates)
          ? [...result.data.availabilityDates].sort()
          : [];
        const times = Array.isArray(result?.data?.availabilityTimeSlots)
          ? result.data.availabilityTimeSlots
          : [];

        if (!active) {
          return;
        }

        setAvailabilityDates(dates);
        setAvailabilityTimeSlots(times);
        setSelectedDate(dates[0] ?? null);
        setSelectedTime(times[0] ?? null);
        setMonthOffset(0);
      } catch {
        if (active) {
          setAvailabilityDates([]);
          setAvailabilityTimeSlots([]);
          setSelectedDate(null);
          setSelectedTime(null);
        }
      } finally {
        if (active) {
          setAvailabilityLoading(false);
        }
      }
    };

    void loadAvailability();
    return () => {
      active = false;
    };
  }, [open, talentSlug]);

  const handleConfirm = async () => {
    setError(null);
    setSuccess(null);

    if (!user?.email) {
      setError("Please sign in to continue.");
      return;
    }

    if (!selectedDate || !selectedTime) {
      setError("Please select a date and time.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userName: userName ?? user.email,
          userEmail: user.email,
          talentPrice,
          talentSlug,
          eventDate: selectedDate,
          eventTime: selectedTime,
          eventType: eventType.trim() || undefined,
          notes: notes.trim() || undefined,
        }),
      });

      if (!response.ok) {
        setError("Booking failed. Please try again.");
        return;
      }

      setSuccess("Booking request sent. We'll reach out shortly.");
      setOpen(false);
    } catch {
      setError("Booking failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={
          className ??
          "mt-6 inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-[color:var(--primary)] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-[0_18px_34px_rgba(0,122,82,0.22)]"
        }
      >
        <CalendarDays aria-hidden="true" size={18} />
        {label}
      </button>

      {open ? (
        <div className="booking-modal fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-slate-950/70 px-6 py-12 backdrop-blur-md sm:px-10 sm:py-16">
          <div className="grid max-h-[calc(100vh-96px)] w-full max-w-[820px] overflow-y-auto rounded-2xl bg-white shadow-[0_40px_110px_rgba(15,23,42,0.35)] md:grid-cols-[1.15fr_0.85fr]">
            <div className="p-8">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-2xl font-semibold">Select a Date</h2>
                  <p className="mt-1 text-[color:var(--muted)]">
                    Choose from the available calendar dates
                  </p>
                </div>
                <div className="flex gap-3 text-[color:var(--ink)]">
                  <button
                    type="button"
                    onClick={() => setMonthOffset((value) => value - 1)}
                    className="grid size-8 place-items-center rounded-full border border-[color:var(--border)]"
                  >
                    <ChevronLeft aria-hidden="true" size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setMonthOffset((value) => value + 1)}
                    className="grid size-8 place-items-center rounded-full border border-[color:var(--border)]"
                  >
                    <ChevronRight aria-hidden="true" size={18} />
                  </button>
                </div>
              </div>
              <div className="mt-3 text-sm font-semibold text-[color:var(--ink)]">
                {calendarDate.toLocaleString("en-US", { month: "long" })} {calendarMeta.year}
              </div>
              <div className="mt-7 grid grid-cols-7 gap-3 text-center text-sm">
                {weekDays.map((day) => (
                  <span
                    key={day}
                    className="text-xs font-semibold uppercase text-[color:var(--muted)]"
                  >
                    {day}
                  </span>
                ))}
                {Array.from({ length: calendarMeta.startDay }).map((_, index) => (
                  <span key={`spacer-${index}`} className="size-10" />
                ))}
                {calendarMeta.days.map((day) => {
                  const dateValue = `${calendarMeta.year}-${padNumber(
                    calendarMeta.month + 1
                  )}-${padNumber(day)}`;
                  const active = availabilitySet.has(dateValue);
                  return (
                    <button
                      key={dateValue}
                      type="button"
                      disabled={!active}
                      onClick={() => setSelectedDate(dateValue)}
                      className={`grid size-10 place-items-center rounded-full transition ${
                        selectedDate === dateValue
                          ? "bg-[color:var(--primary)] font-semibold text-white"
                          : active
                            ? "border border-[color:var(--primary-bright)] text-[color:var(--primary)] hover:bg-emerald-50"
                            : "text-[color:var(--ink)] opacity-45"
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
              {availabilityLoading ? (
                <p className="mt-4 text-xs text-[color:var(--muted)]">Loading availability...</p>
              ) : availabilityDates.length === 0 ? (
                <p className="mt-4 text-xs text-[color:var(--muted)]">
                  No available dates yet.
                </p>
              ) : null}
            </div>
            <div className="border-t border-[color:var(--border)] p-8 md:border-l md:border-t-0">
              <h2 className="text-2xl font-semibold">Choose a Time</h2>
              <div className="mt-5">
                <div className="grid grid-cols-2 gap-2">
                  {availabilityTimeSlots.map((time) => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setSelectedTime(time)}
                      className={`h-11 rounded-lg border font-medium transition ${
                        selectedTime === time
                          ? "border-[color:var(--primary-bright)] bg-emerald-50 text-[color:var(--primary)]"
                          : "border-[color:var(--border)] hover:border-[color:var(--primary)]"
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
                {availabilityTimeSlots.length === 0 ? (
                  <p className="mt-3 text-xs text-[color:var(--muted)]">
                    No available time slots yet.
                  </p>
                ) : null}
              </div>
              <div className="mt-6 border-t border-[color:var(--border)] pt-6">
                <p className="text-xs font-semibold uppercase text-[color:var(--muted)]">
                  Booking details
                </p>
                <div className="mt-3 grid gap-3">
                  <input
                    type="text"
                    value={eventType}
                    onChange={(event) => setEventType(event.target.value)}
                    placeholder="Event type (optional)"
                    className="h-11 rounded-lg border border-[color:var(--border)] px-3 text-[13px] text-[color:var(--ink)] outline-none"
                  />
                  <textarea
                    value={notes}
                    onChange={(event) => setNotes(event.target.value)}
                    placeholder="Notes (optional)"
                    className="min-h-[90px] rounded-lg border border-[color:var(--border)] px-3 py-2 text-[13px] text-[color:var(--ink)] outline-none"
                  />
                </div>
              </div>
              <div className="mt-6 border-t border-[color:var(--border)] pt-6">
                <p className="text-xs font-semibold uppercase text-[color:var(--muted)]">
                  Selected session
                </p>
                <p className="mt-2 font-semibold">
                  {selectedDate ? formatDisplayDate(selectedDate) : "Select a date"} at {selectedTime ?? "Select a time"}
                </p>
                {error ? (
                  <p className="mt-3 text-xs font-semibold text-red-600">{error}</p>
                ) : null}
                {success ? (
                  <p className="mt-3 text-xs font-semibold text-[color:var(--primary)]">
                    {success}
                  </p>
                ) : null}
                <button
                  type="button"
                  onClick={handleConfirm}
                  disabled={isSubmitting}
                  className="mt-5 h-12 w-full rounded-xl bg-[color:var(--primary)] font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? "Sending..." : "Confirm Date"}
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="mt-4 h-10 w-full rounded-xl font-semibold text-[color:var(--muted)] transition hover:text-[color:var(--ink)]"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
