import Task from "../models/task.js";

export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 }).lean();
    res.status(200).json(tasks);
  } catch (error) {
    handleDBError(res, error);
  }
};

export const createTask = async (req, res) => {
  try {
    const text = req.body.text;
    if (!text) return res.status(400).json({ error: "Task text is required" });
    const task = new Task({ text });
    const savedTask = await task.save();
    res.status(201).json(savedTask);
  } catch (error) {
    handleDBError(res, error);
  }
};

export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { text, completed } = req.body;
    const task = await Task.findByIdAndUpdate(
      id,
      { text, completed, lastModified: Date.now() },
      { new: true, runValidators: true }
    );
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.status(200).json(task);
  } catch (error) {
    handleDBError(res, error);
  }
};

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findByIdAndDelete(id);
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.status(204).end();
  } catch (error) {
    handleDBError(res, error);
  }
};

// Optional: search and pagination
export const searchTasks = async (req, res) => {
  try {
    const q = req.query.q || "";
    const results = await Task.find(
      { $text: { $search: q } },
      { score: { $meta: "textScore" } }
    )
      .sort({ score: { $meta: "textScore" } })
      .lean();
    res.status(200).json(results);
  } catch (error) {
    handleDBError(res, error);
  }
};

export const getPaginatedTasks = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.max(1, parseInt(req.query.limit) || 10);
    const skip = (page - 1) * limit;
    const [tasks, count] = await Promise.all([
      Task.find().sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      Task.countDocuments(),
    ]);
    res
      .status(200)
      .json({ tasks, totalPages: Math.ceil(count / limit), currentPage: page });
  } catch (error) {
    handleDBError(res, error);
  }
};
