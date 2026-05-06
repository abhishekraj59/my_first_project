import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { auth, authorizeRoles } from "@/middleware/auth";

async function handler(req) {
  await connectDB();

  const users = await User.find().select("-password");

  return Response.json({ users });
}

// ✅ FIXED
export const GET = auth(authorizeRoles("admin","user")(handler));