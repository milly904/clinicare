import responseHandler from "../utils/responseHandler.js";
const { errorResponse } = responseHandler;

//error handler for dev environment
const sendErrorDev = (err, res) => {
  const errResponse = {
    status: err.status || "error",
    message: err.message,
    stack: err.stack,
    error: {
      name: err.name,
      statusCode: err.statusCode,
      isOperational: err.isOperational,
    },
  };
  console.error("ERROR", err);
  return res.status(err.statusCode || 500).json(errResponse);
};

//send error to prod environment
const sendErrorProd = (err, res) => {
  //operational is set to true, then we send a message to the client
  if (err.isOperational) {
    const errResponse = {
      status: err.statuds || "error",
      message: err.message,
    };
    return res.status(err.statusCode || 500).json(errResponse);
  }
  //programming or unknown error, we log the error and send a generic message to the client
  console.error("ERROR", err);
  return res.status(err.statusCode || 500).json({
    status: "error",
    message: "Something went wrong",
  });
};

//Handle JWT ERRORS
const handleJWTError = (err) => {
  return errorResponse("Invalid token. Please log in again.", 401);
};
const handleJWTExpiredError = () => {
  return errorResponse("Token expired. Please log in again.", 401);
};

//main error handler middleware
export const globalErrorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || "error";
  if (process.env.NODE_ENV === "development") {
    sendErrorDev(err, res);
  } else if (process.env.NODE_ENV === "production") {
    let error = { ...err, message: err.message, name: err.name };
    if (error.name === "JsonWebTokenError") error = handleJWTError();
    if (error.name === "TokenExpiredError")
      error = handleJWTExpiredError(error);
    sendErrorProd(error, res);
  }
};

//catch 404 error routes
export const catchNotFound = (req, res) => {
  errorResponse(`cant find ${req.originalUrl} on this server`, 404);
};
