import User from "../models/User";
import bcrypt from "bcrypt";
import { signToken } from "../utils/jwt";
import { Types } from "mongoose";

export const register = async (req: any, res: any) => {
  const user = await User.create(req.body);

  const userId = (user as any)._id as Types.ObjectId;

  res.status(201).json({
    success: true,
    token: signToken(userId.toString())
  });
};

export const login = async (req: any, res: any) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const isMatch = await bcrypt.compare(
    req.body.password,
    user.password
  );

  if (!isMatch) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  res.json({
    success: true,
    token: signToken(user._id.toString())
  });
};

export const me = async (req: any, res: any) => {
  const user = await User.findById(req.user).select("-password");
  res.json(user);
};
