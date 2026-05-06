import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { authorizeRoles } from "@/middleware/auth";

// 🔥 UPDATE USER
async function updateHandler(req) {
  await connectDB();

  // ✅ Extract ID manually
  const id = req.nextUrl.pathname.split("/").pop();

  const body = await req.json();
  const { email, role } = body;

  const updatedUser = await User.findByIdAndUpdate(
    id,
    { email, role },
    { new: true }
  ).select("-password");

  if (!updatedUser) {
    return Response.json({ message: "User not found" }, { status: 404 });
  }

  return Response.json({
    message: "User updated successfully",
    user: updatedUser,
  });
}

// 🔥 DELETE USER
async function deleteHandler(req) {
  await connectDB();

  // ✅ Extract ID manually
  const id = req.nextUrl.pathname.split("/").pop();

  const deletedUser = await User.findByIdAndDelete(id);

  if (!deletedUser) {
    return Response.json({ message: "User not found" }, { status: 404 });
  }

  return Response.json({ message: "User deleted successfully" });
}

// ✅ Protect routes
export const PUT = authorizeRoles("admin")(updateHandler);
export const DELETE = authorizeRoles("admin")(deleteHandler);

// import { connectDB } from "@/lib/db";
// import User from "@/models/User";
// import { authorizeRoles } from "@/middleware/auth";

// // 🔥 DELETE USER (ADMIN ONLY)
// async function deleteHandler(req) {
//   await connectDB();

//   // ✅ Extract ID manually
//   const id = req.nextUrl.pathname.split("/").pop();

//   const user = await User.findByIdAndDelete(id);

//   if (!user) {
//     return Response.json({ message: "User not found" }, { status: 404 });
//   }

//   return Response.json({ message: "User deleted successfully" });
// }

// export const DELETE = authorizeRoles("admin")(deleteHandler);