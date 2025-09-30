import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  designation: {
    type: String,
    required: true
  },
  // hourly_rate: {
  //   type: Number,
  //   default: 0
  // }
}, { timestamps: true });

export default mongoose.model("Employee", employeeSchema);
