import { z } from "zod";
import { dbConnect } from "@/lib/mongodb";
import { getSessionFromRequest } from "@/lib/auth";
import Talent from "@/models/Talent";

const CelebrityCreateSchema = z.object({
  slug: z.string().min(1),
  name: z.string().min(1),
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
});

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q")?.trim();
    const category = searchParams.get("category")?.trim();
    const limit = Math.min(Number(searchParams.get("limit") ?? 50), 100);
    const page = Math.max(Number(searchParams.get("page") ?? 1), 1);

    const filters: Record<string, unknown> = {};
    if (query) {
      filters.$or = [
        { name: { $regex: query, $options: "i" } },
        { specialty: { $regex: query, $options: "i" } },
        { category: { $regex: query, $options: "i" } },
      ];
    }
    if (category) {
      filters.category = category;
    }

    await dbConnect();

    const data = await Talent.find(filters)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    return Response.json({ data });
  } catch {
    return Response.json({ error: "Failed to load celebrities." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getSessionFromRequest(request);
    console.log("session:", session);
    if (!session || session.user.type !== "admin") {
      return Response.json({ error: "Forbidden." }, { status: 403 });
    }

    const payload = await request.json();
    const parsed = CelebrityCreateSchema.safeParse(payload);

    if (!parsed.success) {
      return Response.json({ error: "Invalid celebrity data." }, { status: 400 });
    }

    await dbConnect();
    const created = await Talent.create(parsed.data);

    return Response.json({ data: created }, { status: 201 });
  } catch {
    return Response.json({ error: "Failed to create celebrity." }, { status: 500 });
  }
}
