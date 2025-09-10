import express from "express";
import bodyParser from "body-parser";
import orderRoutes from "./routes/order.routes";
import mongoose from "mongoose";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";

import dotenv from "dotenv";
if (process.env.NODE_ENV !== "production") {
  dotenv.config();
}


const app = express();
app.use(bodyParser.json());
app.use(cors())
app.use(helmet());
app.use(compression());

app.use("/orders", orderRoutes);

const PORT = 3003;

const MONGO_URL = process.env.MONGO_URL || 'mongodb://mongodb:27017/ecommerce';

async function startServer() {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("✅ Connected to MongoDB");

    app.listen(PORT, () =>
      console.log(`🚀 Customer Service running on port ${PORT}`)
    );
  } catch (err) {
    console.error("❌ Error starting server:", err);
    process.exit(1);
  }
}

startServer()