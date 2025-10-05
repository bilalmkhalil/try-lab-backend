import express, { json } from "express";
import router from "./routes/app.routes.js";
import mongoose from "mongoose";
import rateLimit from "express-rate-limit";
import { mongo_uri } from "../config/config.js";

const app = express();

const mongodb = await mongoose.connect(mongo_uri);
if (mongodb) console.log("Connected to MongoDB successfully");

mongoose.connection.on("disconnected", () => {
  console.log("MongoDB disconnected");
});

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: "Too many requests from this IP, please try again after 15 minutes",
});

app.use(limiter);
app.use(json());
app.use("/api", router);

export { app };
