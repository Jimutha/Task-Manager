const Task = require("../models/Task");
const { validationResult } = require("express-validator");

exports.createTask = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });

    const { title, description, dueDate, priority } = req.body;
    const task = new Task({
      title,
      description,
      dueDate,
      priority,
      owner: req.user.id,
    });
    await task.save();
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
};

exports.getTasks = async (req, res, next) => {
  try {
    // Query params: page, limit, sortBy, priority, status, search
    const {
      page = 1,
      limit = 10,
      sortBy = "createdAt",
      priority,
      status,
      search,
      sortDir = "desc",
    } = req.query;
    const query = { owner: req.user.id };

    if (priority) query.priority = priority;
    if (status) query.status = status;
    if (search) query.title = { $regex: search, $options: "i" };

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const sort = { [sortBy]: sortDir === "asc" ? 1 : -1 };

    const [tasks, total] = await Promise.all([
      Task.find(query).sort(sort).skip(skip).limit(parseInt(limit)),
      Task.countDocuments(query),
    ]);

    res.json({
      tasks,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      total,
    });
  } catch (err) {
    next(err);
  }
};

exports.getTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task || task.owner.toString() !== req.user.id)
      return res.status(404).json({ message: "Task not found" });
    res.json(task);
  } catch (err) {
    next(err);
  }
};

exports.updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const task = await Task.findById(id);
    if (!task || task.owner.toString() !== req.user.id)
      return res.status(404).json({ message: "Task not found" });

    Object.assign(task, updates);
    await task.save();
    res.json(task);
  } catch (err) {
    next(err);
  }
};

exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task || task.owner.toString() !== req.user.id)
      return res.status(404).json({ message: "Task not found" });

    await task.remove();
    res.json({ message: "Task removed" });
  } catch (err) {
    next(err);
  }
};
