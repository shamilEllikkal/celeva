import { z } from "zod";
import mongoose from "mongoose";
import { dbConnect } from "@/lib/mongodb";
import { getSessionFromRequest } from "@/lib/auth";
import Talent from "@/models/Talent";

const CelebrityUpdateSchema = z
  .object({
    slug: z.string().min(1).optional(),
    name: z.string().min(1).optional(),
    specialty: z.string().optional(),
    category: z.string().optional(),
    rating: z.string().optional(),
    reviews: z.number().optional(),
    price: z.string().optional(),
    image: z.string().optional(),
    availabilityDates: z.array(z.string()).optional(),
    availabilityTimeSlots: z.array(z.string()).optional(),
    eventHighlights: z.array(z.string()).optional(),
    exclusiveServices: z
      .array(
        z.object({
          title: z.string().min(1),
          description: z.string().min(1),
          price: z.string().optional(),
          features: z.array(z.string()).default([]),
          icon: z.string().optional(),
        })
      )
      .optional(),
  })
  .refine((value) => Object.keys(value).length > 0, "No fields to update.");

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await dbConnect();

    const data = await Talent.findOne({ slug: id }).lean();
    if (!data && mongoose.isValidObjectId(id)) {
      const byId = await Talent.findById(id).lean();
      if (byId) {
        return Response.json({ data: byId });
      }
    }

    if (!data) {
      return Response.json({ error: "Celebrity not found." }, { status: 404 });
    }

    return Response.json({ data });
  } catch (error) {
    return Response.json({ error: "Failed to load celebrity." }, { status: 500 });
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSessionFromRequest(request);
    if (!session || session.user.type !== "admin") {
      return Response.json({ error: "Forbidden." }, { status: 403 });
    }

    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) {
      return Response.json({ error: "Invalid celebrity id." }, { status: 400 });
    }

    const payload = await request.json();
    const parsed = CelebrityUpdateSchema.safeParse(payload);
    if (!parsed.success) {
      return Response.json({ error: "Invalid update data." }, { status: 400 });
    }

    await dbConnect();
    const updated = await Talent.findByIdAndUpdate(id, parsed.data, { new: true });

    if (!updated) {
      return Response.json({ error: "Celebrity not found." }, { status: 404 });
    }

    return Response.json({ data: updated });
  } catch (error) {
    return Response.json({ error: "Failed to update celebrity." }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSessionFromRequest(request);
    if (!session || session.user.type !== "admin") {
      return Response.json({ error: "Forbidden." }, { status: 403 });
    }

    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) {
      return Response.json({ error: "Invalid celebrity id." }, { status: 400 });
    }

    await dbConnect();
    const deleted = await Talent.findByIdAndDelete(id);

    if (!deleted) {
      return Response.json({ error: "Celebrity not found." }, { status: 404 });
    }

    return Response.json({ data: { ok: true } });
  } catch (error) {
    return Response.json({ error: "Failed to delete celebrity." }, { status: 500 });
  }
}
