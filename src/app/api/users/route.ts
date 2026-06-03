import { z } from "zod";
import { dbConnect } from "@/lib/mongodb";
import { createPasswordHash, getSessionFromRequest, sanitizeUser } from "@/lib/auth";
import User from "@/models/Users";

const UserCreateSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(8),
  type: z.enum(["admin", "user"]).optional(),
});

export async function GET() {
  try {
    await dbConnect();
    const data = await User.find().sort({ createdAt: -1 }).limit(50).lean();
    const safe = data.map((user) => sanitizeUser(user as Record<string, unknown>));
    return Response.json({ data: safe });
  } catch (error) {
    return Response.json({ error: "Failed to load users." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const parsed = UserCreateSchema.safeParse(payload);

    if (!parsed.success) {
      return Response.json({ error: "Missing or invalid fields." }, { status: 400 });
    }

    await dbConnect();  

    const existing = await User.findOne({ email: parsed.data.email }).lean();
    if (existing) {
      return Response.json({ error: "Email already in use." }, { status: 409 });
    }

    const passwordHash = await createPasswordHash(parsed.data.password);
    const newUser = await User.create({
      name: parsed.data.name,
      email: parsed.data.email,
      passwordHash,
      type: parsed.data.type ?? "user",
    });

    return Response.json({ data: sanitizeUser(newUser.toObject()) }, { status: 201 });
  } catch (error) {
    return Response.json({ error: "Failed to create user." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const session = await getSessionFromRequest(request);
    if (!session || session.user.type !== "admin") {
      return Response.json({ error: "Forbidden." }, { status: 403 });
    }
    const { searchParams } = new URL(request.url);
    const email = searchParams.get("email")?.trim();
    if (!email) {
      return Response.json({ error: "Email is required." }, { status: 400 });
    }
    await dbConnect();
    const deleted = await User.findOneAndDelete({ email }).lean();
    if (!deleted) {
      return Response.json({ error: "User not found." }, { status: 404 });
    }
    return Response.json({ data: sanitizeUser(deleted) });
  }
  catch (error) {
    return Response.json({ error: "Failed to delete user." }, { status: 500 });
  }
};