import express from "express";
import dotenv from "dotenv";
import connectDB from "./src/config/config.connectDB.js";
import AuthRouter from "./src/routers/auth.route.js";
dotenv.config();
const app = express();

// Middlewares
app.use(express.json());

app.use("/auth", AuthRouter);

function ErrorHandler(err, req, res, next) {
  const errMessage = err.message || "Internal Server Error";
  const errStatus = err.status || 500;

  console.log(errMessage);
  res.status(errStatus).json({ message: errMessage });
}

const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log("Server started successfully at port : " + port);
  connectDB();
});
