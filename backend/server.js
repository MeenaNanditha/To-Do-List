import express from "express";
import cors from "cors";
import connectDB from "./src/config/db.js";
import authroutes from "./src/routes/authroutes.js";
import taskroutes from "./src/routes/taskroutes.js";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// ROUTES
app.use("/api/auth", authroutes);
app.use("/api/tasks", taskroutes);

// DB + Server
connectDB();
app.listen(5000, () => console.log("Server started on port 5000"));
