import prisma from "../utility/lib.js";
import sendResponse from "../utils/responseHandler.js";

export const getProducts = async (req, res) => {
  try {
    const { categoryId, page = 1, limit = 10 } = req.query;

    const skip = (page - 1) * limit;
    const where = categoryId ? { categoryId } : {};
    const products = await prisma.product.findMany({
      where,
      skip: +skip,
      take: +limit,
    });
    if (!products || products.length === 0) {
      return sendResponse(res, 404, "No Products found", null);
    }
    return sendResponse(res, 200, "Products Fetched ", products);
  } catch (error) {
    console.error("Error Fetching Products ", error);
    return sendResponse(res, 500, "Error fetching products", null, [
      error.message,
    ]);
  }
};

export const getProduct = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return sendResponse(res, 400, "ID is required", null);
    }

    const product = await prisma.product.findUnique({ where: { id } });
    if (!product) {
      return sendResponse(res, 404, "No Product Found", null);
    }
    return sendResponse(res, 200, "Product Fetched ", product);
  } catch (error) {
    console.error("Error Fetching Product", error);
    return sendResponse(res, 500, "Error fetching product", null, [
      error.message,
    ]);
  }
};

export const createProduct = async (req, res) => {
  try {
    const { name, price, imageUrl, description, categoryId } = req.body;

    if (!name || !price || !categoryId) {
      return sendResponse(res, 400, "Name, price, and categoryId are required");
    }

    const product = await prisma.product.create({
      data: {
        name,
        price,
        imageUrl,
        description,
        categoryId,
      },
    });

    return sendResponse(res, 201, "Product created successfully", product);
  } catch (error) {
    console.error("Error creating product:", error);

    return sendResponse(res, 500, "Error creating product", null, [
      error.message,
    ]);
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, imageUrl, description } = req.body;

    if (!id) {
      return sendResponse(res, 400, "Product id is required");
    }

    const product = await prisma.product.update({
      where: { id },
      data: { name, price, imageUrl, description },
    });

    return sendResponse(res, 200, "Product updated successfully", product);
  } catch (error) {
    return sendResponse(res, 500, "Error updating product", null, [
      error.message,
    ]);
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return sendResponse(res, 400, "Product id is required");
    }

    await prisma.product.delete({
      where: { id },
    });

    return sendResponse(res, 200, "Product deleted successfully");
  } catch (error) {
    console.error("Error! Unable to delete product:", error);

    // Prisma record not found
    if (error.code === "P2025") {
      return sendResponse(res, 404, "Product not found");
    }

    return sendResponse(res, 500, "Error! Unable to delete product", null, [
      error.message,
    ]);
  }
};
