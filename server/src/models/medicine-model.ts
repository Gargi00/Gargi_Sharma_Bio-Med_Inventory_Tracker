import mongoose, { Schema, Document } from "mongoose";

export interface MedicineDocument extends Document {
  batchId: string;
  name: string;
  expiryDate: Date;
  storageTemp: number;
}

const medicineSchema: Schema<MedicineDocument> = new Schema(
  {
    batchId: {
      type: String,
      required: true,
      unique: true
    },
    name: {
      type: String,
      required: true
    },
    expiryDate: {
      type: Date,
      required: true
    },
    storageTemp: {
      type: Number,
      required: true
    }
  },
  { timestamps: true }
);

const Medicine = mongoose.model<MedicineDocument>("Medicine", medicineSchema);

export default Medicine;