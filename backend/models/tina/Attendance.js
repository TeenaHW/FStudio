import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema({
  employee_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Employee",
    required: true
  },
  check_in: {
    type: Date,
    required: true
  },
  check_out: {
    type: Date,
    required: true
  },
  isholiday: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

export default mongoose.model("Attendance", attendanceSchema);