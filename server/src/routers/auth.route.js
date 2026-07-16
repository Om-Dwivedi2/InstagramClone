import express from "express";
import {
  LoginUser,
  LogoutUser,
  registerUser,
} from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", LoginUser);
router.get("/logout", LogoutUser);

export default router;
