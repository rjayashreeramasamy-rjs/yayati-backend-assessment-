const Task = require("../models/Task");


const topUsers = async (req, res) => {
  try {
    const result = await Task.aggregate([
      { $match: { status: "completed" } },
      { $group: { _id: "$assigned_user_id", completedTasks: { $sum: 1 } } },
      { $sort: { completedTasks: -1 } },
      { $limit: 10 },
    ]);
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { topUsers };
