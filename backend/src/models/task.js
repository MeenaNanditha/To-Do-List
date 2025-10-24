import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: [true, "Task text is required"],
      trim: true,
      minlength: [1, "Task text must be at least 1 character"],
      maxlength: [255, "Task text can't exceed 255 characters"],
    },
    completed: {
      type: Boolean,
      default: false,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    lastModified: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: { createdAt: "createdAt", updatedAt: "lastModified" },
  }
);

// Indexes
taskSchema.index({ text: "text" });
taskSchema.index({ completed: 1, createdAt: -1 });

const Task = mongoose.model("Task", taskSchema);
export default Task;
