import express from "express";
import bodyParser from "body-parser";
import customerRoutes from "./routes/customer.routes";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import dotenv from "dotenv";
import mongoose from "mongoose";
import seed from "./seeders/seed";

if (process.env.NODE_ENV !== "production") {
  dotenv.config();
}

const app = express();
app.use(bodyParser.json());
app.use(cors());
app.use(helmet());
app.use(compression());

app.use("/customers", customerRoutes);

const MONGO_URL = process.env.MONGO_URL || 'mongodb://mongodb:27017/ecommerce';
const PORT = 3001;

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
