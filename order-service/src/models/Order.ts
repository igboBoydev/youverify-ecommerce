import mongoose, { Schema, Document } from "mongoose";

export interface IOrder extends Document {
  customerId: string;
  productId: string;
  amount: number;
  status: string;
}

const OrderSchema: Schema = new Schema({
  customerId: String,
  productId: String,
  amount: Number,
  status: { type: String, default: "PENDING" },
});

export default mongoose.model<IOrder>("Order", OrderSchema);
