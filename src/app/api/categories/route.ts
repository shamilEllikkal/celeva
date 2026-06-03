import { dbConnect } from "@/lib/mongodb";
import Talent from "@/models/Talent";

export async function GET() {
  try {
    await dbConnect();

    const categories = await Talent.distinct("category");
    const data = categories.filter(Boolean).sort();

    return Response.json({ data });
  } catch (error) {
    return Response.json({ error: "Failed to load categories." }, { status: 500 });
  }
}
