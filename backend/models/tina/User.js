import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  expectedRole: {
    type: String,
    enum: ["Admin"],
    default: "Admin"
  }
}, { timestamps: true });

export default mongoose.model("User", userSchema);