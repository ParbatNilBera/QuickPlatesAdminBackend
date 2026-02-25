import express from "express";
import { googleLogin, logIn, signUp } from "../controllers/auth.controller.js";
import z from "zod";
import validate from "../middlewares/validation.middleware.js";
const router = express.Router();

const signUpSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  phone: z.string().optional(),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

const googlrSchema = z.object({
  idToken: z.string(),
});

router.post("/signup", validate(signUpSchema), signUp);
router.post("/login", validate(loginSchema), logIn);
router.post("/google-login", googleLogin);

export default router;
