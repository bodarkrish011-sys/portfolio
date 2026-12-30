import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import mongoSanitize from "express-mongo-sanitize";
import hpp from "hpp";
import morgan from "morgan";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import dataRouter from "./router/dataRouter.js";

dotenv.config();

connectDB();

const app = express();

// Security headers
app.use(helmet());

// CORS - restrict to your frontend origin only
const allowedOrigins = [
  process.env.CLIENT_URI,
  process.env.RENDER_URI,
  "http://localhost:4173",
]; // removes missing env variables

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
);
// Body parser
app.use(express.json({ limit: "10kb" }));

// Prevent HTTP parameter pollution
app.use(hpp());

app.use(morgan("dev"));
// Rate limiting - applies to all routes
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per window
  message: "Too many requests from this IP, please try again later.",
});
app.use(limiter);

// Stricter limiter for the contact form specifically (anti-spam)
const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5,
  message: "Too many messages sent. Please try again later.",
});

const PORT = process.env.PORT || 5000;

app.use("/api", dataRouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
