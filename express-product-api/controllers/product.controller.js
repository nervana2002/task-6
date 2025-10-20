import { products } from "../models/product.js";
import { exportProductsToFile } from "../utils/fileUtils.js";
import path from "path";

export class ProductController {
  static getAll(req, res) {
    res.status(200).json(products);
  }

  static getById(req, res) {
    // note: route.middleware already يتحقق من الوجود لو استُخدم
    const id = parseInt(req.params.id);
    const product = products.find(p => p.id === id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.status(200).json(product);
  }

  static create(req, res) {
    const { name, price, category, description } = req.body;
    // تبسيط الفحص: نتأكد من وجود name و price
    if (!name || price === undefined) {
      return res.status(400).json({ message: "name and price are required" });
    }
    const numericPrice = Number(price);
    if (Number.isNaN(numericPrice)) {
      return res.status(400).json({ message: "price must be a number" });
    }
    const newId = products.length ? Math.max(...products.map(p => p.id)) + 1 : 1;
    const newProduct = {
      id: newId,
      name,
      price: numericPrice,
      category: category || "Uncategorized",
      description: description || ""
    };
    products.push(newProduct);
    res.status(201).json(newProduct);
  }

  static update(req, res) {
    const id = parseInt(req.params.id);
    const index = products.findIndex(p => p.id === id);
    if (index === -1) return res.status(404).json({ message: "Product not found" });

    const { name, price, category, description } = req.body;
    if (price !== undefined && Number.isNaN(Number(price))) {
      return res.status(400).json({ message: "price must be a number" });
    }

    products[index] = {
      ...products[index],
      ...(name !== undefined ? { name } : {}),
      ...(price !== undefined ? { price: Number(price) } : {}),
      ...(category !== undefined ? { category } : {}),
      ...(description !== undefined ? { description } : {})
    };

    res.status(200).json(products[index]);
  }

  static delete(req, res) {
    const id = parseInt(req.params.id);
    const index = products.findIndex(p => p.id === id);
    if (index === -1) return res.status(404).json({ message: "Product not found" });
    const deleted = products.splice(index, 1)[0];
    res.status(200).json(deleted);
  }

  static async exportToJson(req, res) {
    try {
      const filePath = await exportProductsToFile(products);
      // نوفر رابط تحميل (ننشئ endpoint لتنزيل الملف)
      const downloadUrl = `${req.protocol}://${req.get("host")}/products/export/download`;
      res.status(200).json({ message: "Products exported successfully", downloadUrl });
    } catch (err) {
      console.error("Export error:", err);
      res.status(500).json({ message: "Failed to export products" });
    }
  }

  static async downloadExport(req, res) {
    // نرسل الملف كتحميل
    const filePath = path.resolve(process.cwd(), "products.json");
    res.download(filePath, "products.json", err => {
      if (err) {
        console.error("Download error:", err);
        if (!res.headersSent) res.status(500).json({ message: "Failed to download file" });
      }
    });
  }
}
