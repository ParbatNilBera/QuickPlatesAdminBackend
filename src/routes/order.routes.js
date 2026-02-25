import express from "express";
import z from "zod";
import {
  getOrders,
  getUserOrders,
  getOrder,
  updateOrder,
  createCashFreeOrderController,
  createOrder,
} from "../controllers/orders.controller.js";

import { authenticateToken } from "../middlewares/auth.middleware.js";
import validate from "../middlewares/validation.middleware.js";

const cashFreeSchema = z.object({
  amount: z.number().positive(),
});

const orderSchema = z.object({
  items: z.array(
    z.object({
      productId: z.string(),
      quantity: z.number().positive(),
      price: z.number().positive(),
    }),
  ),
  totalAmount: z.number().positive(),
  address: z.object({
    name: z.string().min(1),
    flat: z.string().min(1),
    street: z.string().min(1),
    locality: z.string().min(1),
    pincode: z.string().min(6),
  }),
  paymentMethod: z.enum(["COD", "ONLINE"]),
  paymentId: z.string().optional(),
  cashfreeOrderId: z.string().optional(),
});
const router = express.Router();
//Routes

router.get("/", getOrders);
router.get("/my-order", authenticateToken, getUserOrders);
router.get("/:id", getOrder);
router.put("/:id", updateOrder);
router.post(
  "/create-cashfree-order",
  authenticateToken,
  validate(cashFreeSchema),
  createCashFreeOrderController,
);
router.post("/", authenticateToken, validate(orderSchema), createOrder);

export default router;
