
import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import connectDatabase from "./server/config/database.js";
import contactRoutes from "./server/routes/contactRoutes.js";
import projectRoutes from "./server/routes/projectRoutes.js";
import qualificationRoutes from "./server/routes/qualificationRoutes.js";
import userRoutes from "./server/routes/userRoutes.js";
import authRoutes from "./server/routes/authRoutes.js";
import { notFound, errorHandler } from "./server/middleware/errorMiddleware.js";

const app = express();
const port = process.env.PORT || 5000;

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  process.env.CLIENT_URL,
]
  .filter(Boolean)
  .map((origin) => origin.replace(/\/$/, ""));

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      callback(null, false);
    },
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

app.use((request, response, next) => {
  const safeMethods = ["GET", "HEAD", "OPTIONS"];

  if (safeMethods.includes(request.method)) {
    return next();
  }

  const origin = request.get("Origin");

  if (origin && !allowedOrigins.includes(origin)) {
    return response.status(403).json({
      message: "Request origin is not allowed.",
    });
  }

  if (!origin && request.cookies?.token) {
    return response.status(403).json({
      message: "Origin header is required for cookie-authenticated requests.",
    });
  }

  next();
});

app.get("/", (_request, response) => {
  response.json({ message: "Portfolio API is running" });
});

app.use("/api/contacts", contactRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/qualifications", qualificationRoutes);
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);

app.use(notFound);
app.use(errorHandler);

async function startServer() {
  try {
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing. Add it to the root .env file.");
    }

    await connectDatabase();

    app.listen(port, () => {
      console.log(`Portfolio API running on port ${port}`);
    });
  } catch (error) {
    console.error(`Server could not start: ${error.message}`);
    process.exit(1);
  }
}

startServer();
