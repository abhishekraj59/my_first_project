import { NextResponse } from "next/server";

export function middleware(req) {

  if (req.method === "OPTIONS") {
    return NextResponse.next();
  }

  const authHeader = req.headers.get("authorization");

  if (!authHeader) {
    return NextResponse.json(
      { message: "No token" },
      { status: 401 }
    );
  }

  // ❌ DO NOT VERIFY HERE
  return NextResponse.next();
}

export const config = {
  matcher: ["/api/profile"],
};