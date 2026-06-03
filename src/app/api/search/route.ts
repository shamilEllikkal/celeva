import { dbConnect } from "@/lib/mongodb";
import Talent from "@/models/Talent";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q")?.trim();
    const category = searchParams.get("category")?.trim();
    const limit = Math.min(Number(searchParams.get("limit") ?? 20), 50);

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

    const data = await Talent.find(filters).limit(limit).lean();

    return Response.json({ data });
  } catch (error) {
    return Response.json({ error: "Failed to search." }, { status: 500 });
  }
}
