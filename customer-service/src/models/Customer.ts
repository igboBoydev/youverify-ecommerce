import mongoose, { Schema, Document } from "mongoose";

export interface ICustomer extends Document {
  name: string;
  email: string;
}

const CustomerSchema: Schema = new Schema({
  name: String,
  email: String,
});

export default mongoose.model<ICustomer>("Customer", CustomerSchema);
