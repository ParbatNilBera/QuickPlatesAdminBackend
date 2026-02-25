import express from "express";
import { authenticateToken } from "../middlewares/auth.middleware.js";
import {
  getAddressesByUserId,
  addAddress,
  deleteAddress,
  updateAddress,
} from "../controllers/address.controller.js";
const router = express.Router();

//Routes
router.get("/", authenticateToken, getAddressesByUserId);
router.post("/", authenticateToken, addAddress);
router.put("/:id", authenticateToken, updateAddress);
router.delete("/:id", authenticateToken, deleteAddress);

export default router;
