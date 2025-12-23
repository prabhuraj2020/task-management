import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes";
import taskRoutes from "./routes/task.routes";
import categoryRoutes from "./routes/category.routes";
import { errorHandler } from "./middleware/error.middleware";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/categories", categoryRoutes);

app.get("/", (_req, res) => {
  res.send("Task Management API running");
});

/* ✅ 404 HANDLER — REQUIRED */
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: {
      code: "NOT_FOUND",
      message: `Route ${req.originalUrl} not found`,
      timestamp: new Date().toISOString(),
    },
  });
});

/* ✅ GLOBAL ERROR HANDLER — MUST BE LAST */
app.use(errorHandler);

export default app;
