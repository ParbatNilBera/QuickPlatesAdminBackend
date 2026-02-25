import express from "express";
import z from "zod";
import validate from "../middlewares/validation.middleware.js";
import {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/products.controller.js";

const router = express.Router();

const productSchema = z.object({
  categoryId: z.string().min(1),
  name: z.string().min(1),
  price: z.coerce.number().positive(),
  imageUrl: z.string().optional(),
  description: z.string().optional(),
});

const updateSchema = z.object({
  name: z.string().min(1).optional(),
  price: z.coerce.number().positive().optional(),
  imageUrl: z.string().optional(),
  description: z.string().optional(),
});

router.get("/", getProducts);
router.get("/:id", getProduct);
router.post("/", validate(productSchema), createProduct);
router.put("/:id", validate(updateSchema), updateProduct);
router.delete("/:id", deleteProduct);

export default router;
