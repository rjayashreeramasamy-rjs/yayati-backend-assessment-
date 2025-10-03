const Task = require("../models/Task");


const createTask = async (req, res) => {
  try {
    const { title, description, priority, due_date } = req.body;
    const task = await Task.create({
      title,
      description,
      priority,
      due_date,
      assigned_user_id: req.user._id,
    });
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


const getTasks = async (req, res) => {
  try {
    const { status, priority, due_date, page = 1, limit = 10 } = req.query;

    const filter = {};
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (due_date) filter.due_date = { $lte: new Date(due_date) };
    filter.assigned_user_id = req.user._id;

    const tasks = await Task.find(filter)
      .sort({ due_date: 1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Task.countDocuments(filter);

    res.json({ page, limit: parseInt(limit), total, tasks });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findOne({ _id: id, assigned_user_id: req.user._id });
    if (!task) return res.status(404).json({ message: "Task not found" });

    Object.assign(task, req.body);
    await task.save();
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findOneAndDelete({ _id: id, assigned_user_id: req.user._id });
    if (!task) return res.status(404).json({ message: "Task not found" });

    res.json({ message: "Task deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getTasks, createTask, updateTask, deleteTask };
