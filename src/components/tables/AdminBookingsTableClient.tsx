"use client";

import { useEffect } from "react";
import { BookingsTable } from "@/components/tables/BookingsTable";
import { useBookingsStore } from "@/store/bookings-store";

const skeletonRows = Array.from({ length: 5 }, (_, index) => index);

function formatStatus(status?: string) {
  if (!status) {
    return "Pending";
  }

  const normalized = status.toLowerCase();
  if (normalized === "confirmed") {
    return "Approved";
  }
  if (normalized === "cancelled") {
    return "Rejected";
  }

  return `${normalized.slice(0, 1).toUpperCase()}${normalized.slice(1)}`;
}

export function AdminBookingsTableClient() {
  const { bookings, isLoading, error, fetchBookings } = useBookingsStore();

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  if (isLoading && bookings.length === 0) {
    return (
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_12px_24px_rgba(15,23,42,0.05)]">
        <div className="space-y-3 p-6">
          {skeletonRows.map((row) => (
            <div key={row} className="h-10 w-full animate-pulse rounded-xl bg-slate-100" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-[12px] text-rose-700">
        {error}
      </div>
    );
  }

  const rows = bookings.map((booking) => ({
    ...booking,
    status: formatStatus(booking.status),
    amount: booking.talentPrice ?? booking.amount ?? "N/A",
  }));

  return <BookingsTable rows={rows} />;
}
