import logger from "../utils/logger.js";
import sendResponse from "../utils/responseHandler.js";
import jwt from "jsonwebtoken";

export const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  if (!token) return sendResponse(res, 401, "Unauthorized: No token provided");
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      logger.error("JWT Verification Error", err);
      return sendResponse(res, 403, "Forbidden: Invalid token");
    }
    req.user = user;
    next();
  });
};
