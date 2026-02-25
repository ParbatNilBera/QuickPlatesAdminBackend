import prisma from "../utility/lib.js";
import sendResponse from "../utils/responseHandler.js";
import logger from "../utils/logger.js";

export const getAddressesByUserId = async (req, res) => {
  try {
    const { userId } = req.user;

    const addresses = await prisma.address.findMany({
      where: { userId },
      orderBy: { id: "desc" }, // optional
    });

    return sendResponse(res, 200, "Addresses fetched successfully", addresses);
  } catch (error) {
    logger.error("Server Error", error);
    return sendResponse(res, 500, "Server Error while fetching addresses");
  }
};

export const addAddress = async (req, res) => {
  try {
    const { userId } = req.user;

    const {
      type,
      name,
      mobile,
      street,
      flatNo,
      buildingName,
      landMark,
      pincode,
      locality,
    } = req.body;

    if (!type || !name || !street || !pincode || !locality) {
      return sendResponse(res, 400, "Missing Required Fields");
    }

    const address = await prisma.address.create({
      data: {
        userId,
        type,
        name,
        street,
        mobile,
        flatNo,
        buildingName,
        landMark,
        pincode,
        locality,
      },
    });

    return sendResponse(res, 201, "Address added successfully", address);
  } catch (error) {
    logger.error("Server Error", error);
    return sendResponse(res, 500, "Server Error while Adding addresses");
  }
};

export const deleteAddress = async (req, res) => {
  try {
    const userId = req.userId;
    const { id } = req.params;

    if (!id) {
      return sendResponse(res, 400, "Address ID is required");
    }

    const address = await prisma.address.findFirst({
      where: {
        id,
        userId,
      },
    });

    if (!address) {
      return sendResponse(res, 404, "Address not found");
    }

    await prisma.address.delete({
      where: { id },
    });

    return sendResponse(res, 200, "Address deleted successfully");
  } catch (error) {
    logger.error("Server Error", error);
    return sendResponse(res, 500, "Server Error while deleting address");
  }
};

export const updateAddress = async (req, res) => {
  try {
    const userId = req.userId;
    const { id } = req.params;

    if (!id) {
      return sendResponse(res, 400, "Address ID is required");
    }

    const address = await prisma.address.findFirst({
      where: {
        id,
        userId,
      },
    });

    if (!address) {
      return sendResponse(res, 404, "Address not found");
    }

    const updateData = {};

    const allowedFields = [
      "type",
      "name",
      "street",
      "mobile",
      "flatNo",
      "buildingName",
      "landMark",
      "pincode",
      "locality",
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    const updatedAddress = await prisma.address.update({
      where: { id },
      data: updateData,
    });

    return sendResponse(
      res,
      200,
      "Address updated successfully",
      updatedAddress,
    );
  } catch (error) {
    logger.error("Server Error", error);
    return sendResponse(res, 500, "Server Error while updating address");
  }
};
