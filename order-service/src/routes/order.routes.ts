import { Router } from "express";
import Order from "../models/Order";
import axios from "axios";

const router = Router();

router.post("/", async (req, res) => {
  const { customerId, productId, amount } = req.body;

  // Create Order
  const order = new Order({ customerId, productId, amount, status: "PENDING" });
  await order.save();

  // Call Payment Service
  await axios.post("http://payment-service:3004/payments", {
    customerId,
    orderId: order._id,
    productId,
    amount,
  });

  res.json({ customerId, orderId: order._id, productId, orderStatus: order.status });
});

export default router;
