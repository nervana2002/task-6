import express from "express";
import { ProductController } from "../controllers/product.controller.js";
import { checkProductExists } from "../middlewares/route.middleware.js";

const router = express.Router();

// ترتيب مهم: export قبل :id
router.get("/export/json", ProductController.exportToJson);
router.get("/export/download", ProductController.downloadExport);

router.get("/", ProductController.getAll);
router.post("/", ProductController.create);

// ال routes التي تحتاج تحقق من وجود المنتج
router.get("/:id", ProductController.getById);
router.put("/:id", checkProductExists, ProductController.update);
router.delete("/:id", checkProductExists, ProductController.delete);

export default router;
