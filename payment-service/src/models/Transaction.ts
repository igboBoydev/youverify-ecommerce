import mongoose, { Schema, Document } from "mongoose";

export interface ITransaction extends Document {
  customerId: string;
  orderId: string;
  productId: string;
  amount: number;
}

const TransactionSchema: Schema = new Schema({
  customerId: String,
  orderId: String,
  productId: String,
  amount: Number,
});

export default mongoose.model<ITransaction>("Transaction", TransactionSchema);
