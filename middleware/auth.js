import jwt from "jsonwebtoken";
import { connectDB } from "@/lib/db";
import BlacklistToken from "@/models/BlacklistToken";

// ✅ 1. Normal Auth
export const auth = (handler) => async (req) => {
  try {
    await connectDB();

    const authHeader = req.headers.get("authorization");

    if (!authHeader) {
      return Response.json({ message: "No token provided" }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];

    const isBlacklisted = await BlacklistToken.findOne({ token });
    if (isBlacklisted) {
      return Response.json({ message: "Token expired. Please login again." }, { status: 401 });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;

    return handler(req);

  } catch (error) {
    return Response.json({ message: "Invalid token" }, { status: 401 });
  }
};

// ✅ 2. (Optional) adminAuth — you can KEEP or REMOVE later
export const adminAuth = (handler) => async (req) => {
  try {
    await connectDB();

    const authHeader = req.headers.get("authorization");

    if (!authHeader) {
      return Response.json({ message: "No token provided" }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];

    const isBlacklisted = await BlacklistToken.findOne({ token });
    if (isBlacklisted) {
      return Response.json({ message: "Token expired. Please login again." }, { status: 401 });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role !== "admin") {
      return Response.json({ message: "Access denied (Admin only)" }, { status: 403 });
    }

    req.user = decoded;

    return handler(req);

  } catch (error) {
    return Response.json({ message: "Invalid token" }, { status: 401 });
  }
};

// ✅ 3. 🔥 ADD THIS AT THE BOTTOM
export const authorizeRoles = (...allowedRoles) => {
  return (handler) => async (req) => {
    try {
      await connectDB();

      const authHeader = req.headers.get("authorization");

      if (!authHeader) {
        return Response.json({ message: "No token provided" }, { status: 401 });
      }

      const token = authHeader.split(" ")[1];

      const isBlacklisted = await BlacklistToken.findOne({ token });
      if (isBlacklisted) {
        return Response.json({ message: "Token expired. Please login again." }, { status: 401 });
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 🔥 Role check
              console.log(allowedRoles);
        console.log(typeof allowedRoles);
      if (!allowedRoles.includes(decoded.role)) {

        return Response.json(
          { message: `Access denied. Allowed roles: ${allowedRoles.join(", ")}` },
          { status: 403 }
        );
      }

      req.user = decoded;

      return handler(req);

    } catch (error) {
      return Response.json({ message: "Invalid token" }, { status: 401 });
    }
  };
};
