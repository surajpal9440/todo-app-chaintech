const Task = require('../models/Task');

// @desc    Get all tasks
// @route   GET /api/tasks
// @access  Public
const getTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find({}).sort({ createdAt: -1 });
    res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
};

// @desc    Create a task
// @route   POST /api/tasks
// @access  Public
const createTask = async (req, res, next) => {
  try {
    const { title, description, dueDate, category } = req.body;
    
    if (!title) {
      res.status(400);
      throw new Error('Please add a task title');
    }
    
    const task = await Task.create({
      title,
      description,
      dueDate,
      category
    });
    
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a task (General Details)
// @route   PUT /api/tasks/:id
// @access  Public
const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    
    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }
    
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    res.status(200).json(updatedTask);
  } catch (error) {
    next(error);
  }
};

// @desc    Mark task as completed
// @route   PUT /api/tasks/:id/complete
// @access  Public
const markTaskCompleted = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    
    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }
    
    if (task.completed) {
      res.status(400);
      throw new Error('Task is already marked as completed');
    }
    
    task.completed = true;
    const updatedTask = await task.save();
    
    res.status(200).json(updatedTask);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Public
const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    
    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }
    
    await task.deleteOne();
    
    res.status(200).json({ id: req.params.id, message: 'Task deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  markTaskCompleted,
  deleteTask
};
