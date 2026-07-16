import bcrypt from "bcrypt";
import User from "../models/User.model.js";
import { genToken } from "../utils/auth.service.js";

export const registerUser = async (req, res, next) => {
  try {
    const { fullName, email, password } = req.body;

    if (!fullName || !email || !password) {
      const error = new Error("All fields required");
      error.statusCode = 400;
      return next(error);
    }

    const verifiedUser = await User.findOne({ email });

    if (!verifiedUser) {
      const error = new Error("User Already exist");
      error.statusCode = 400;
      return next(error);
    }

    const SALT = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, SALT);

    const newUser = await User.create({
      fullName: fullName,
      email: email,
      password: hashedPassword,
    });

    await genToken(newUser);

    res.status(201).json({
      message: "User Registered Successfully",
      data: newUser,
    });
  } catch (error) {
    console.log(error.message);
    next(error);
  }
};

export const LoginUser = async () => {};

export const LogoutUser = async () => {};
