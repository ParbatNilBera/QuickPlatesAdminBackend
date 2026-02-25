import prisma from "../utility/lib.js";
import sendResponse from "../utils/responseHandler.js";
import logger from "../utils/logger.js";

export const getUsers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const skip = (page - 1) * limit;

    const users = await prisma.user.findMany({
      skip,
      take: limit,
    });
    return sendResponse(res, 200, "Users fetched successfully", { users });
  } catch (error) {
    logger.error("Server Error while Fetching Users", error);
    return sendResponse(
      res,
      500,
      "Server Error while fetching Users",
      null,
      error,
    );
  }
};
