import { z } from "zod";
import { dbConnect } from "@/lib/mongodb";
import Booking from "@/models/Booking";

const BookingSchema = z.object({
  userName: z.string().min(1),
  userEmail: z.string().email(),
  talentPrice: z.string().min(1),
  talentSlug: z.string().min(1),
  eventDate: z.string().min(1),
  eventTime: z.string().min(1),
  eventType: z.string().optional(),
  notes: z.string().max(1000).optional(),
});

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const parsed = BookingSchema.safeParse(payload);

    if (!parsed.success) {
      return Response.json({ error: "Invalid booking data." }, { status: 400 });
    }

    await dbConnect();
    const booking = await Booking.create(parsed.data);

    return Response.json({ data: booking }, { status: 201 });
  } catch (error) {
    return Response.json({ error: "Failed to create booking." }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status")?.trim();
    const talentSlug = searchParams.get("talentSlug")?.trim();
    const limit = Math.min(Number(searchParams.get("limit") ?? 50), 100);

    const filters: Record<string, unknown> = {};
    if (status) {
      filters.status = status;
    }
    if (talentSlug) {
      filters.talentSlug = talentSlug;
    }

    await dbConnect();
    const data = await Booking.find(filters).sort({ createdAt: -1 }).limit(limit).lean();
    return Response.json({ data });
  } catch (error) {
    return Response.json({ error: "Failed to load bookings." }, { status: 500 });
  }
}
