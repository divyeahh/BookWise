import express from "express";
import healthRoutes from "./routes/health.routes.js";
import { requestLogger } from "./middleware/logger.middleware.js";
import { errorHandler } from "./middleware/error.middleware.js";


const app = express();

app.use(express.json());
app.use(requestLogger);
app.use("/api/health", healthRoutes);
app.use(errorHandler);

export default app;