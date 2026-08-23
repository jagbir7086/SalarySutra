import mongoose from "mongoose";

const journalSchema = new mongoose.Schema(
  {
    date: { type: String, required: true }, // YYYY-MM-DD
    month: { type: String, required: true }, // e.g. August
    year: { type: Number, required: true },
    type: {
      type: String,
      enum: ["Needs", "Wants", "Saving"], // ✅ same as dashboard
      required: true,
    },
    category: { type: String, required: true },
    amount: { type: Number, required: true },
    description: { type: String, default: "" },
  },
  { timestamps: true },
);

export default mongoose.model("Journal", journalSchema);
