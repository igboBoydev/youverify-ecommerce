import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import Customer from "../models/Customer";

mongoose.connect(process.env.MONGO_URL || "mongodb://mongodb:27017/ecommerce");

export default async function seed() {
  await Customer.deleteMany({});
  const customer = new Customer({ name: "John Doe", email: "john@example.com" });
  await customer.save();
  console.log("Seeded Customer:", customer);
}
