import jwt from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";

export const protect = (
  req: Request & { user?: any },
  res: Response,
  next: NextFunction
) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token)
    return res.status(401).json({ message: "No token provided" });

  const decoded = jwt.verify(
    token,
    process.env.JWT_SECRET as string
  ) as any;

  req.user = decoded.id;
  next();
};
