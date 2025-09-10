import { Router } from "express";
import Product from "../models/Product";

const router = Router();

router.get("/:id", async (req, res) => {
  const product = await Product.findById(req.params.id);
  console.log("Fetched Product:", product);
  res.json(product);
});

export default router;
