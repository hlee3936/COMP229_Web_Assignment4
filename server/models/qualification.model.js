import mongoose from "mongoose";

const QualificationSchema = new mongoose.Schema({
  title: {
    type: String,
    trim: true,
    required: "Title is required",
  },
  institution: { type: String, trim: true },
  startDate: { type: Date },
  completion: {
    type: Date,
    default: Date.now,
  },
  description: {
    type: String,
    trim: true,
  },
});

export default mongoose.model("Qualification", QualificationSchema);
