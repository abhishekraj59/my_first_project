import { auth } from "@/middleware/auth";

// ✅ Your actual logic
async function handler(req) {
  // 🔥 role check here
  if (req.user.role !== "admin") {
    return Response.json(
      { message: "Access denied (Admin only)" },
      { status: 403 }
    );
  }

  return Response.json({
    message: "Protected data ✅",
    user: req.user,
  });
}

// ✅ APPLY AUTH MIDDLEWARE
export const GET = auth(handler);