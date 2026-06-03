import { create } from "zustand";

type Booking = {
  _id: string;
  userName?: string;
  userEmail?: string;
  talentPrice?: string;
  talentSlug: string;
  eventDate: string;
  eventTime: string;
  status?: string;
  amount?: string;
};

type BookingState = {
  bookings: Booking[];
  isLoading: boolean;
  error: string | null;
  fetchBookings: (filters?: { status?: string }) => Promise<void>;
};

export const useBookingsStore = create<BookingState>((set) => ({
  bookings: [],
  isLoading: false,
  error: null,
  fetchBookings: async (filters) => {
    set({ isLoading: true, error: null });
    try {
      const params = new URLSearchParams();
      if (filters?.status && filters.status !== "All statuses") {
        params.set("status", filters.status.toLowerCase());
      }

      const query = params.toString();
      const response = await fetch(`/api/bookings${query ? `?${query}` : ""}`);
      if (!response.ok) {
        throw new Error("Failed to load bookings.");
      }

      const result = await response.json();
      set({ bookings: result.data ?? [], isLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : "Failed to load bookings.", isLoading: false });
    }
  },
}));
