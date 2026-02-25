import sendResponse from "../utils/responseHandler.js";
const validate = (schema) => {
  return (req, res, next) => {
    try {
      schema.parse(req.body);
      next();
    } catch (error) {
      console.error("Error Validating Inout:\n", error);
      sendResponse(res, 500, "Error validation", null, error.msg);
    }
  };
};
export default validate;
