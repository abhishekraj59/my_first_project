import { connectDB } from "@/lib/db";
import BlacklistToken from "@/models/BlacklistToken";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    await connectDB();

    const authHeader = req.headers.get("authorization");

    if (!authHeader) {
      return NextResponse.json(
        { message: "No token provided" },
        { status: 401 }
      );
    }

    const token = authHeader.split(" ")[1];

    // ✅ Save token in blacklist
    await BlacklistToken.create({ token });

    return NextResponse.json({
      message: "Logged out successfully",
    });

  } catch (error) {
    console.log("LOGOUT ERROR:", error);

    return NextResponse.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
}


// import { connectDB } from "@/lib/db";
// import BlacklistToken from "@/models/BlacklistToken";
// import { auth } from "@/middleware/auth";

// async function handler(req) {
//   await connectDB();

//   const authHeader = req.headers.get("authorization");
//   const token = authHeader.split(" ")[1];

//   // 🔥 Save token in blacklist
//   await BlacklistToken.create({ token });

//   return Response.json({
//     message: "Logout successful",
//   });
// }

// export const POST = auth(handler);
