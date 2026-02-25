export const httpStatus = (num) => {
  let status = "";
  if (num === 200) {
    status = "OK";
  } else if (num === 201) {
    status = "CREATED";
  } else if (num === 400) {
    status = "BAD_REQUEST";
  } else if (num === 401) {
    status = "UNAUTHORIZED";
  } else if (num === 402) {
    status = "PAYMENT_REQUIRED";
  } else if (num === 403) {
    status = "FORBIDDEN";
  } else if (num === 404) {
    status = "NOT_FOUND";
  } else if (num === 500) {
    status = "INTERNAL_SERVER_ERROR";
  } else {
    status = "UNKNOWN";
  }
  return status;
};
