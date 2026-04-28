import mongoose from "mongoose";

const runSchema = new mongoose.Schema(
  {
    goal: { type: String, required: true },
    learnerLevel: { type: String, required: true },
    weeklyHours: { type: Number, required: true },
    status: { type: String, enum: ["queued", "running", "done", "failed"], default: "queued" },
    outputPath: { type: String, default: "" },
    error: { type: String, default: "" }
  },
  { timestamps: true }
);

export const Run = mongoose.model("Run", runSchema);
