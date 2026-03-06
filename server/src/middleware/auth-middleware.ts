import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { AuthPayload } from "../types/auth-payload.js";

interface AuthRequest extends Request {
  user?: AuthPayload;
}

const verifyToken = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void => {
  const authHeader: string | undefined = req.headers.authorization;

  if (!authHeader) {
    res.status(401).json({ message: "Token missing" });
    return;
  }

  const token: string = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "secret"
    ) as AuthPayload;

    req.user = decoded;

    next();
  } catch (error) {
    res.status(403).json({
      message: "Invalid token"
    });
  }
};

export default verifyToken;