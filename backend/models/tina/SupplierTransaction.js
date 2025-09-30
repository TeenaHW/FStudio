import mongoose from "mongoose";

const supplierTransactionSchema = new mongoose.Schema({
  description: {
    type: String,
    required: true
  },
  total_amount: {
    type: Number,
    required: true
  },
  paid_status: {
    type: String,
    enum: ["Paid", "Not Paid"],
    default: "Not Paid"
  },
  paid_date: {
    type: Date,
    default: null
  },
  is_payable: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

export default mongoose.model("SupplierTransaction", supplierTransactionSchema);