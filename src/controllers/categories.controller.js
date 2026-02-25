import prisma from "../utility/lib.js";
import sendResponse from "../utils/responseHandler.js";

export const getCategories = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const [categories, total] = await Promise.all([
      prisma.category.findMany({
        include: { products: true },
        skip,
        take: limit,
      }),
      prisma.category.count(),
    ]);

    return sendResponse(res, 200, "Categories found", {
      data: categories || null,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error while fetching categories:", error);

    return sendResponse(res, 500, "Error while fetching categories", null, [
      error.message,
    ]);
  }
};

export const getCategory = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return sendResponse(res, 400, "ID is required", null);
    }

    const category = await prisma.category.findUnique({ where: { id } });
    if (!category) {
      return sendResponse(res, 404, "No Category Found", null);
    }
    return sendResponse(res, 200, "Category Fetched ", category);
  } catch (error) {
    console.error("Error Category Product", error);
    return sendResponse(res, 500, "Error Category product", null, [
      error.message,
    ]);
  }
};

export const getProductsByCategory = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return sendResponse(res, 400, "Category id is required");
    }
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    const products = await prisma?.product?.findMany({
      where: { categoryId: id },
      skip: +skip,
      take: +limit,
    });

    return sendResponse(res, 200, "Products fetched", products || null);
  } catch (error) {
    console.error("Error while product find by this category", error);
    return sendResponse(
      res,
      500,
      "Error while product find by this category",
      null,
      [error.message],
    );
  }
};

export const createCategory = async (req, res) => {
  try {
    const { name, imageUrl } = req.body;

    if (!name || !imageUrl) {
      return sendResponse(res, 400, "Name and image URL are required");
    }

    const category = await prisma.category.create({
      data: { name, imageUrl },
    });
    console.log("Created");
    return sendResponse(res, 201, "Category created successfully", category);
  } catch (error) {
    console.error("Error! Unable to create category:", error);

    return sendResponse(res, 500, "Error! Unable to create category", null, [
      error.message,
    ]);
  }
};

export const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return sendResponse(res, 400, "Category id is required");
    }

    const { name, imageUrl } = req.body;

    const category = await prisma.category.update({
      where: { id },
      data: {
        name,
        imageUrl,
      },
    });

    return sendResponse(res, 200, "Category updated successfully", category);
  } catch (error) {
    console.error("Error! Unable to update category:", error);

    return sendResponse(res, 500, "Error! Unable to update category", null, [
      error.message,
    ]);
  }
};

export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return sendResponse(res, 400, "Category id is required");
    }

    await prisma.$transaction([
      prisma?.product?.deleteMany({
        where: { categoryId: id },
      }),
      prisma.category.delete({
        where: { id },
      }),
    ]);

    return sendResponse(
      res,
      200,
      "Category and its products deleted successfully",
    );
  } catch (error) {
    console.error("Error! Unable to delete category:", error);

    // Prisma "record not found"
    if (error.code === "P2025") {
      return sendResponse(res, 404, "Category not found");
    }

    return sendResponse(res, 500, "Error! Unable to delete category", null, [
      error.message,
    ]);
  }
};
