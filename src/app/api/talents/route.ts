import { dbConnect } from "@/lib/mongodb";
import Talent from "@/models/Talent";

export async function GET() {
  try {
    await dbConnect();

    const data = await Talent.find().lean();
    return Response.json({ data });
  } catch (error) {
    return Response.json({ error: "Failed to load talents." }, { status: 500 });
  }
}
