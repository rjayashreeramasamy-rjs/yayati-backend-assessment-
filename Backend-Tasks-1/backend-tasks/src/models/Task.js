const mongoose = require("mongoose");

const taskSchema = mongoose.Schema({
  title: String,
  description: String,
  assigned_user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", index: true },
  status: { type: String, enum: ["pending", "in-progress", "completed"], index: true },
  priority: { type: String, enum: ["low", "medium", "high"], index: true },
  due_date: { type: Date, index: true },
  created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Task", taskSchema);
