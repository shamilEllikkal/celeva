import { dbConnect } from "@/lib/mongodb";
import Talent from "@/models/Talent";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    await dbConnect();

    const data = await Talent.findOne({ slug }).lean();
    if (!data) {
      return Response.json({ error: "Talent not found." }, { status: 404 });
    }

    return Response.json({ data });
  } catch (error) {
    return Response.json({ error: "Failed to load talent." }, { status: 500 });
  }
}
