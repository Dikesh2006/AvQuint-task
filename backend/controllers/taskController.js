const Task = require('../models/Task');

exports.getTasks = async (req, res, next) => {
  try {
    const { search, filter, page = 1, limit = 10 } = req.query;
    const query = { userId: req.user.id };

    if (search) {
      query.title = { $regex: search, $options: 'i' };
    }

    if (filter === 'pending' || filter === 'completed') {
      query.status = filter;
    }

    const skip = (Number(page) - 1) * Number(limit);
    const tasks = await Task.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));
    const total = await Task.countDocuments(query);

    res.json({ tasks, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
  } catch (error) {
    next(error);
  }
};

exports.createTask = async (req, res, next) => {
  try {
    const { title, description } = req.body;

    console.log('[taskController.createTask] body:', req.body);
    console.log('[taskController.createTask] req.user:', req.user);

    if (!title) {
      console.log('[taskController.createTask] Validation failed: missing title');
      return res.status(400).json({ message: 'Task title is required' });
    }

    const task = await Task.create({
      title,
      description: description || '',
      userId: req.user && req.user.id ? req.user.id : null,
    });

    console.log('[taskController.createTask] created task id:', task._id);
    res.status(201).json({ message: 'Task created successfully', task });
  } catch (error) {
    console.error('[taskController.createTask] error:', error);
    // If Mongoose validation error, return explicit messages
    if (error && error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message).join(', ');
      return res.status(400).json({ message: messages });
    }
    next(error);
  }
};

exports.updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;

    const task = await Task.findOne({ _id: id, userId: req.user.id });
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (status !== undefined && ['pending', 'completed'].includes(status)) {
      task.status = status;
    }

    await task.save();
    res.json({ message: 'Task updated successfully', task });
  } catch (error) {
    next(error);
  }
};

exports.deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const task = await Task.findOneAndDelete({ _id: id, userId: req.user.id });
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    next(error);
  }
};

exports.toggleTaskStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const task = await Task.findOne({ _id: id, userId: req.user.id });
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    task.status = task.status === 'pending' ? 'completed' : 'pending';
    await task.save();

    res.json({ message: 'Task status updated', task });
  } catch (error) {
    next(error);
  }
};
