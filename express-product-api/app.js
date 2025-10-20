import dotenv from "dotenv";
dotenv.config(); // <- لازم على القمة قبل استخدام process.env

import express from "express";
import morgan from "morgan";
import { appLogger } from "./src/middlewares/app.middleware.js";
import productRoutes from "./src/routes/product.routes.js";
import { loadServerConfig } from "./src/config/serverConfig.js";

const app = express();
const PORT = loadServerConfig().port;

// Middlewares
app.use(express.json()); // parse application/json
app.use(morgan("dev"));  // http request logging
app.use(appLogger);

// Routes
app.use("/products", productRoutes);

// 404 للروتات غير المعروفة
app.use((req, res) => {
  res.status(404).json({ message: "Endpoint not found" });
});

// Error handler بسيط
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});

// Start server
app.listen(PORT, () => {
  console.log(` Server running on http://localhost:${PORT}`);
});
