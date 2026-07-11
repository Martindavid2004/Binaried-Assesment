const Task = require('../models/Task');

// @desc    Get all tasks for user
// @route   GET /api/tasks
// @access  Private
exports.getTasks = async (req, res) => {
  try {
    const { status, priority, search } = req.query;
    const query = { user: req.user.id };

    if (status) {
      query.status = status;
    }

    if (priority) {
      query.priority = priority;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const tasks = await Task.find(query).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: tasks.length, tasks });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Get single task
// @route   GET /api/tasks/:id
// @access  Private
exports.getTask = async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user.id });

    if (!task) {
      return res.status(404).json({ success: false, error: 'Task not found' });
    }

    res.status(200).json({ success: true, task });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Create new task
// @route   POST /api/tasks
// @access  Private
exports.createTask = async (req, res) => {
  try {
    req.body.user = req.user.id;
    const task = await Task.create(req.body);
    res.status(201).json({ success: true, task });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Update task
// @route   PUT /api/tasks/:id
// @access  Private
exports.updateTask = async (req, res) => {
  try {
    let task = await Task.findOne({ _id: req.params.id, user: req.user.id });

    if (!task) {
      return res.status(404).json({ success: false, error: 'Task not found' });
    }

    task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({ success: true, task });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Delete task
// @route   DELETE /api/tasks/:id
// @access  Private
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user.id });

    if (!task) {
      return res.status(404).json({ success: false, error: 'Task not found' });
    }

    await Task.findByIdAndDelete(req.params.id);

    res.status(200).json({ success: true, message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Get dashboard metrics and stats
// @route   GET /api/tasks/stats/summary
// @access  Private
exports.getTaskStats = async (req, res) => {
  try {
    const userId = req.user.id;
    const now = new Date();

    // Fetch all user tasks to calculate metrics in memory (lightweight since tasks are user-scoped)
    const tasks = await Task.find({ user: userId });

    const totalTasks = tasks.length;
    
    // Status breakdowns
    const statusCounts = { todo: 0, 'in-progress': 0, 'in-review': 0, done: 0 };
    // Priority breakdowns
    const priorityCounts = { low: 0, medium: 0, high: 0 };
    
    let overdueCount = 0;
    const upcomingTasks = [];

    tasks.forEach(task => {
      // Status breakdown
      if (statusCounts[task.status] !== undefined) {
        statusCounts[task.status]++;
      }

      // Priority breakdown
      if (priorityCounts[task.priority] !== undefined) {
        priorityCounts[task.priority]++;
      }

      // Overdue calculation (if due date exists, task is not done, and due date is past)
      if (task.dueDate && task.status !== 'done') {
        const dueDate = new Date(task.dueDate);
        if (dueDate < now) {
          overdueCount++;
        } else {
          // Check if due in the next 7 days
          const diffTime = Math.abs(dueDate - now);
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
          if (diffDays <= 7) {
            upcomingTasks.push(task);
          }
        }
      }
    });

    const completionRate = totalTasks > 0 ? Math.round((statusCounts.done / totalTasks) * 100) : 0;

    res.status(200).json({
      success: true,
      stats: {
        totalTasks,
        statusCounts,
        priorityCounts,
        overdueCount,
        completionRate,
        upcomingTasks: upcomingTasks.slice(0, 5) // Limit to top 5 upcoming tasks
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
