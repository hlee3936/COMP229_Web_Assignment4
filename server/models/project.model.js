import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema({
  title: {
    type: String,
    trim: true,
    required: "Title is required",
  },
  completion: {
    type: Date,
    default: Date.now,
  },
  link: { type: String, trim: true },
  description: {
    type: String,
    trim: true,
  },
});

export default mongoose.model("Project", ProjectSchema);
