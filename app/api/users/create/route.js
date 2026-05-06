import { connectDB } from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import { authorizeRoles } from "@/middleware/auth";

async function createUserHandler(req) {
  await connectDB();

  const body = await req.json();
  const { name, email, password, role } = body;

  if (!name || !email || !password) {
    return Response.json({ message: "All fields required" }, { status: 400 });
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return Response.json({ message: "User already exists" }, { status: 400 });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = await User.create({
    name,
    email,
    password: hashedPassword,
    role: role || "user",
  });

  return Response.json({
    message: "User created by admin",
    user: {
      _id: newUser._id,
      email: newUser.email,
      role: newUser.role,
    },
  });
}

// 🔥 ONLY ADMIN
export const POST = authorizeRoles("admin")(createUserHandler);