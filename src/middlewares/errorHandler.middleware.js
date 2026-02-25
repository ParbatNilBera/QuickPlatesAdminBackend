import logger from "../utils/logger.js";
import sendResponse from "../utils/responseHandler.js";

const errorHandler = (err, req, res, next) => {
  logger.error(`${req.method} ${req.url} - ${err.message}`);
  sendResponse(res, 500, "Internal Server Error!", null, err);
  next();
};

export default errorHandler;
