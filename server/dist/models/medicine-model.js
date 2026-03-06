import mongoose, { Schema } from "mongoose";
const medicineSchema = new Schema({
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
}, { timestamps: true });
const Medicine = mongoose.model("Medicine", medicineSchema);
export default Medicine;
