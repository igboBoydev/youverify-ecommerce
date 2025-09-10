import mongoose, { Schema, Document } from "mongoose";

export interface IProduct extends Document {
  name: string;
  price: number;
}

const ProductSchema: Schema = new Schema({
  name: String,
  price: Number,
});

export default mongoose.model<IProduct>("Product", ProductSchema);
