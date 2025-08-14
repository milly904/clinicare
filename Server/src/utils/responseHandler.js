//classes are like templates for creating javascripts objects. they can inherit existing prototypes of objects. They usually get initialized with a constructor.

//A constructor is a method for creating and initializing an object instance of a class,while the super keyword is used to call and invoke the parent class which gives it access to it properties and methods
class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message); //invoke the message that will be passed
    this.statusCode = statusCode; //reference our statusCode received from the error constructor
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error'; //we want to determine the error type, if it stats with 4, then we assign a status of fail, otherwise we assign error
    this.success = false //we default to fallse in this caase because we are handling  errors
    this.isOperational = true; //distinguish between operational and programming errors. operational errors are errors that we can handle, while programming errors are bugs in our code that we cannot handle. authentication errors while programmer errors should not be sent to the client - bugs, syntax, errors, or type errors
  }
}

class ApiResponse {
    constructor (statusCode, data, message = "Success") {
        this.statusCode = statusCode; //status code to be sent to the client
        this.data = data; //api data to be sent to the client
        this.message = message; //custom message to be passed, defaults to successvif none is passed
        this.success = statusCode < 400; //auto sets success to true for statuscodes les than 400
    }
}

const sendResponse = (res, statusCode, data = null, message = null) => {
    const response = new ApiResponse(statusCode, data, message);
    return res.status(statusCode).json({
        success: response.success,
        message: response.message,
        data: response.data,
    });
};

const successResponse = (
    res, 
    data,
    message = "Request successfull",
    statusCode = 200
) => {
    return sendResponse(res, statusCode, data, message);
};

const errorResponse = (
    message = "An error occurred",
    statusCode = 500,
    data = null
) => {
    return new AppError(message, statusCode, data);
};

const notFoundResponse = (message = "Resource not found") => {
    return errorResponse(message, 404);
};

const unauthorizedResponse = (message = "Unauthorized") => {
    return errorResponse(message, 401);
};

const forbiddenResponse = (message = "Forbidden") => {
    return errorResponse(message, 403);
};

export default {
    ApiResponse,
    sendResponse,
    successResponse,
    errorResponse,
    notFoundResponse,
    unauthorizedResponse,
    forbiddenResponse,
};