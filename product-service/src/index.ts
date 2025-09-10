import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import productRoutes from "./routes/product.routes";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import seed from "./seeders/seed";

import dotenv from "dotenv";
if (process.env.NODE_ENV !== "production") {
  dotenv.config();
}

const app = express();
app.use(bodyParser.json());
app.use(cors())
app.use(helmet());
app.use(compression());

app.use("/products", productRoutes);

const MONGO_URL = process.env.MONGO_URL || 'mongodb://mongodb:27017/ecommerce';
const PORT = 3002;

async function startServer() {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("✅ Connected to MongoDB");

    // Run seed only if SEED_DB flag is true
    if (process.env.SEED_DB === "true") {
      await seed();
    }

    app.listen(PORT, () =>
      console.log(`🚀 Customer Service running on port ${PORT}`)
    );
  } catch (err) {
    console.error("❌ Error starting server:", err);
    process.exit(1);
  }
}

startServer();

