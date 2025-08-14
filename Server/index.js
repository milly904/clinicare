import express from "express";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import cors from "cors";
import {
  globalErrorHandler,
  catchNotFound,
} from "./src/middlewares/errorHandler.js";

//api routes
import userRoutes from "./src/routes/userRoutes.js";
import patientRoutes from "./src/routes/patientRoutes.js"

//initialize epress app
const app = express();

app.use(cookieParser()); //initialize cookie in our app

//middlewares  - functions that have accesss to the req and res obj and can perform any task specified. - execute a piece of code, make changes to the req or res obj, call the next handler function. it basically helos to add and reuse functions acreoss the approutes and endpoints. the flow-
//1 request recieved by server
//2 req is passed through each middleware specified
//3 route handler processes the request
//4 response is sent back through the middleware
//5 response is finally sent to the client
app.use(
  cors({
    origin: ["http://localhost:4800"], //allow request from client address
    credentials: true, //allow cookie to be sent
    methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"], //PERMITTED HTTP METHODS
    optionsSuccessStatus: 200, //default status
  })
);

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev")); //log http requests to terminal in  dev mode
}

app.use(express.json({ limit: "25mb" })); //parses request gotten from client side in a body no greater than 25mb.
app.use(express.urlencoded({ extended: true, limit: "25mb" })); //useful for getting the large form submission in encoded formats such as base64 url strings where we set the content type of the request body.
app.disable("x-powered-by"); //disable the tech stack used when sending response to the client. it prevents people from knowing the tools or framework you used to build your project.

//get requst time
app.use((req, res, next) => {
  req.requestTime = new Date().toISOString();
  next();
});

//test api route
app.get("/", (req, res) => {
  res.status(200).json({
    status: "Success",
    message: "Server is running",
    environment: process.env.NODE_ENV,
    timestamp: req.requestTime,
  });
});
//assemble our api routes
app.use("/api/v1/auth", userRoutes);
app.use("/api/v1/patients", patientRoutes)

//handle routes errors
app.use(catchNotFound);

//global error handler
app.use(globalErrorHandler);

//database connection
const connectDb = async () => {
  const connectionOptions = {
    dbName: process.env.MONGO_DB_NAME, //read env file.
    serverSelectionTimeoutMS: 45000, //max time to wait for a server to be selectied (45sec in ours), if no seerver selection a timeout error is thrown
    socketTimeoutMs: 5000, //time before socket timesout due to inactivity, useful to aboid hanging connection

    retryWrites: true, //enables automatic retry of some writies operation like insert or udate a doucment.
    retryReads: true, //enables atomatic retry of read operation.
    maxPoolSize: 50, //maximun nuber of connections in the mongodpb conn pooll. helps manage concurrent request.
    minPoolSize: 1, //minimum number of connection by mogodb pool
  };
  try {
    const conn = await mongoose.connect(
      process.env.MONGODB_URI,
      connectionOptions
    );
    console.log(`🙌 Mongodb Connected ${conn.connection.host}`);
    //connection event handlers
    mongoose.connection.on("error", (err) =>
      console.error("😒 Mongodb connection error", err)
    );
    mongoose.connection.on("disconnected", () =>
      console.log("Mongodb disconnected")
    );
    //handle graceful shutdown
    const gracefulShutdown = async () => {
      await mongoose.connection.close();
      console.log("Mongodb connection closed through app termination");
      process.exit(0);
    };
    process.on("SIGINT", gracefulShutdown); //ctrl + c
    process.on("SIGTERM", gracefulShutdown); //a signal to terminate a process
    return conn;
  } catch (error) {
    console.log("❌ Mongodb connection failed", error.message);
    process.exit(1); //exit the process, 1 usually indicates error/failure
  }
};

//server configuration
const PORT = process.env.PORT || 5400;

//handle uncaught execeptions
process.on("uncaughtException", (err) => {
  console.error("UNCAUGHT EXCEPTION! 📛 SHUTTING DOWN...");
  console.error(err.name, err.message);
  process.exit(1);
});
const startServer = async () => {
  try {
    //invoce our DB connection
    await connectDb();
    const server = app.listen(PORT, () => {
      console.log(
        `✅ server running in ${process.env.NODE_ENV} mode on port ${PORT}`
      );
      console.log(`🌍http://localhost:${PORT}`);
    });
    //handle unhandled promise rejections
    process.on("unhandledRejection", (err) => {
      console.error("❌UNHANDLED REJECTION! shutting down...");
      console.error(err.name, err.message);

      //close server gracefully
      server.close(() => {
        console.log("Process terminated due to unhandled rejection");
        process.exit(1);
      });
    });
    //handle graceful shutdown
    const shutdown = async () => {
      console.log("🧨Recieved shutdown signal. Closing server...");
      server.close(() => {
        console.log("✅Server closed");
        process.exit(0);
      });
      setTimeout(() => {
        console.error("⚠ Forcing server shutdown");
        process.exit(0);
      }, 10000);
    };
    //handle terminates signals
    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);
  } catch (error) {
    console.error(`❌ Failed to start server: ${error.message}`);
    process.exit(1);
  }
};

//start server
startServer();
