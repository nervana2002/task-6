import fs from "fs/promises";
import path from "path";

const EXPORT_PATH = path.resolve(process.cwd(), "products.json");

export async function exportProductsToFile(products) {
  const data = JSON.stringify(products, null, 2);
  await fs.writeFile(EXPORT_PATH, data, "utf8");
  return EXPORT_PATH;
}
