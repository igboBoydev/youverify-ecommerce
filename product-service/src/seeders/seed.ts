import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import Product from "../models/Product";

mongoose.connect(process.env.MONGO_URL || "mongodb://mongodb:27017/ecommerce");

export default async function seed() {
  await Product.deleteMany({});
  const product = new Product({ name: "Laptop", price: 1200 });
  await product.save();
  console.log("Seeded Product:", product);
}

