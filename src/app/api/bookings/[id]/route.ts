import { z } from "zod";
import mongoose from "mongoose";
import { dbConnect } from "@/lib/mongodb";
import Booking from "@/models/Booking";

const BookingUpdateSchema = z
  .object({
    eventDate: z.string().min(1).optional(),
    eventTime: z.string().min(1).optional(),
    eventType: z.string().optional(),
    notes: z.string().max(1000).optional(),
    status: z.enum(["pending", "confirmed", "cancelled"]).optional(),
  })
  .refine((value) => Object.keys(value).length > 0, "No fields to update.");

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) {
      return Response.json({ error: "Invalid booking id." }, { status: 400 });
    }

    await dbConnect();
    const data = await Booking.findById(id).lean();

    if (!data) {
      return Response.json({ error: "Booking not found." }, { status: 404 });
    }

    return Response.json({ data });
  } catch (error) {
    return Response.json({ error: "Failed to load booking." }, { status: 500 });
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) {
      return Response.json({ error: "Invalid booking id." }, { status: 400 });
    }

    const payload = await request.json();
    const parsed = BookingUpdateSchema.safeParse(payload);
    if (!parsed.success) {
      return Response.json({ error: "Invalid booking update." }, { status: 400 });
    }

    await dbConnect();
    const updated = await Booking.findByIdAndUpdate(id, parsed.data, { new: true });

    if (!updated) {
      return Response.json({ error: "Booking not found." }, { status: 404 });
    }

    return Response.json({ data: updated });
  } catch (error) {
    return Response.json({ error: "Failed to update booking." }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) {
      return Response.json({ error: "Invalid booking id." }, { status: 400 });
    }

    await dbConnect();
    const deleted = await Booking.findByIdAndDelete(id);

    if (!deleted) {
      return Response.json({ error: "Booking not found." }, { status: 404 });
    }

    return Response.json({ data: { ok: true } });
  } catch (error) {
    return Response.json({ error: "Failed to delete booking." }, { status: 500 });
  }
}
