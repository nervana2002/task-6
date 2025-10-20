import { products } from "../models/product.js";

export function checkProductExists(req, res, next) {
  const id = parseInt(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ message: "Invalid product id" });
  }
  const product = products.find(p => p.id === id);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }
  req.product = product; // نمرر المنتج للـ controller
  next();
}
