import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
  final_amount: {
    type: Number,
    required: true
  },
  // payment_date: {
  //   type: Date,
  //   default: Date.now
  // }
}, { timestamps: true });

export default mongoose.model("Payment", paymentSchema);