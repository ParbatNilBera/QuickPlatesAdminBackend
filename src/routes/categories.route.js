import express from "express";
import z from "zod";
import validate from "../middlewares/validation.middleware.js";
import {
  getCategories,
  getProductsByCategory,
  updateCategory,
  deleteCategory,
  createCategory,
  getCategory,
} from "../controllers/categories.controller.js";

const router = express.Router();

const categoryCreateSchema = z.object({
  name: z.string().min(1),
  imageUrl: z.string().url().optional(),
});

const categoryUpdateSchema = z.object({
  name: z.string().min(1).optional(),
  imageUrl: z.string().url().optional(),
});

router.get("/", getCategories);
router.get("/:id", getCategory);
router.get("/:id/products", getProductsByCategory);

router.post("/", validate(categoryCreateSchema), createCategory);
router.put("/:id", validate(categoryUpdateSchema), updateCategory);

router.delete("/:id", deleteCategory);

export default router;
