import mongoose from "mongoose";

// Schema ko destructured tarike se extract kiya gaya hai
const { Schema } = mongoose;

const salarySchema = new Schema(
  {
    month: {
      type: String,
      required: [true, "Month is required"],
      trim: true,
    },
    year: {
      type: Schema.Types.Mixed, // Ab Schema defined hai!
      required: [true, "Year is required"],
    },
    salary: {
      type: Number,
      required: [true, "Salary is required"],
      min: [0, "Salary cannot be negative"],
    },
    // Top-Level Totals
    needs: { type: Number, default: 0 },
    wants: { type: Number, default: 0 },
    savings: { type: Number, default: 0 },

    // Needs Breakdown
    housing: { type: Number, default: 0 },
    food: { type: Number, default: 0 },
    transport: { type: Number, default: 0 },
    healthcare: { type: Number, default: 0 },

    // Savings Breakdown
    emergencyFund: { type: Number, default: 0 },
    investments: { type: Number, default: 0 },
    insurance: { type: Number, default: 0 },

    // Wants Breakdown
    lifestyle: { type: Number, default: 0 },
    travel: { type: Number, default: 0 },
    entertainment: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  },
);

// Unique Index to prevent duplicate month & year
salarySchema.index({ month: 1, year: 1 }, { unique: true });

// Model Export with Hot-Reload safety
const Salary = mongoose.models.Salary || mongoose.model("Salary", salarySchema);

export default Salary;
