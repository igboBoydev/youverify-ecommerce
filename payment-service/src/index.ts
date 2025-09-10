import express from "express";
import bodyParser from "body-parser";
import mongoose from "mongoose";
import connectRabbitMQ, { publishToQueue } from "./utils/rabbitmq";
import cors from "cors";
import helmet from "helmet";
import worker from "./utils/worker";
import compression from "compression";
import dotenv from "dotenv";
if (process.env.NODE_ENV !== "production") {
  dotenv.config();
}

const MONGO_URL = process.env.MONGO_URL || 'mongodb://mongodb:27017/ecommerce';
const app = express();
app.use(bodyParser.json());
app.use(cors())
app.use(helmet());
app.use(compression());

app.post("/payments", async (req, res) => {
  const { customerId, orderId, productId, amount } = req.body;

  console.log({reqBody: req.body});

  await publishToQueue("transactions", { customerId, orderId, productId, amount });

  res.json({ message: "Payment processed", customerId, orderId, productId });
});



connectRabbitMQ().then(async () => {
  await mongoose.connect(MONGO_URL);
  app.listen(3004, () => console.log("Payment Service running on port 4004"));
  worker();
});
