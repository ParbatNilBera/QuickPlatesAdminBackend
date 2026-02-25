import { httpStatus } from "../helper/helper.js";

const sendResponse = (res, statusCode, message, data = null, errors = null) => {
  const success = statusCode < 400;
  const status = httpStatus(statusCode);

  return res.status(statusCode).json({
    success,
    statusCode,
    status,
    message,
    ...(data && { data }),
    ...(errors && { errors }),
  });
};

export default sendResponse;
