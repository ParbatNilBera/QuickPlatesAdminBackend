import prisma from "../utility/lib.js";
import sendResponse from "../utils/responseHandler.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import logger from "../utils/logger.js";
import { sendMail } from "../utils/mail.js";
import { OAuth2Client } from "google-auth-library";

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export const signUp = async (req, res) => {
  const { email, password, phone } = req.body;

  try {
    if (!email || !password || !phone) {
      return sendResponse(res, 400, "Missing Required Fields");
    }

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return sendResponse(res, 400, "User Already Exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: { email, password: hashedPassword, phone },
    });

    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    // Non-blocking mail
    sendMail(user.email).catch((err) => logger.error(err));
    const userData = {
      email: user.email,
      phone: user.phone,
    };
    return sendResponse(res, 201, "User Created", { userData, token });
  } catch (error) {
    logger.error("Server Error", error);
    return sendResponse(res, 500, "Server Error while SignUp");
  }
};

export const logIn = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return sendResponse(res, 400, "Missing Required Fields");
  }
  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !user.password)
      return sendResponse(res, 400, "Invalid Credentials");
    const match = await bcrypt.compare(password, user.password);
    if (!match) return sendResponse(res, 400, "Invalid Credentials");

    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
    const userData = {
      email: user.email,
      phone: user.phone,
    };
    return sendResponse(res, 200, "Login Success", { userData, token });
  } catch (error) {
    logger.error("Server Error", error);
    return sendResponse(res, 500, "Server Error while Login");
  }
};

export const googleLogin = async (req, res) => {
  const { idToken } = req.body;

  try {
    const ticket = await client.verifyIdToken({
      idToken,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const payload = ticket.getPayload();
    const { sub: googleId, email, name } = payload;
    let user = await prisma.user.findFirst({
      where: { googleId },
    });
    if (!user) {
      user = await prisma.user.findUnique({ where: { email } });
      if (user) {
        user = await prisma.user.update({
          where: { email },
          data: { googleId },
        });
      } else {
        user = await prisma.user.create({ data: { email, googleId, name } });
      }
    }
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    const userData = {
      id: user.id,
      email: user.email,
      name: user.name,
    };

    return sendResponse(res, 200, "Login Success", { user: userData, token });
  } catch (error) {
    logger.error("Server Error", error);
    return sendResponse(res, 500, "Server Error while Login");
  }
};
