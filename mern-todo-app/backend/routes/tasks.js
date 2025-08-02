const express = require('express');
const Task = require('../models/Task');
const authMiddleware = require('../middleware/auth');
const ownershipMiddleware = require('../middleware/ownership');

const router = express.Router();

// Apply auth middleware to all routes
router.use(authMiddleware);

// @route   GET /api/tasks
// @desc    Get all tasks (from all users)
// @access  Private
router.get('/', async (req, res) => {
  try {
    const { filter, completed } = req.query;
    let query = {};

    // Filter by current user's tasks only
    if (filter === 'my-tasks') {
      query.createdBy = req.user._id;
    }

    // Filter by completion status
    if (completed !== undefined) {
      query.completed = completed === 'true';
    }

    const tasks = await Task.find(query)
      .populate('createdBy', 'username email')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: tasks.length,
      tasks
    });
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({
      message: 'Server error while fetching tasks'
    });
  }
});

// @route   GET /api/tasks/:id
// @desc    Get a single task by ID
// @access  Private
router.get('/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate('createdBy', 'username email');

    if (!task) {
      return res.status(404).json({
        message: 'Task not found'
      });
    }

    res.json({
      success: true,
      task
    });
  } catch (error) {
    console.error('Get task error:', error);
    
    if (error.name === 'CastError') {
      return res.status(400).json({
        message: 'Invalid task ID format'
      });
    }
    
    res.status(500).json({
      message: 'Server error while fetching task'
    });
  }
});

// @route   POST /api/tasks
// @desc    Create a new task
// @access  Private
router.post('/', async (req, res) => {
  try {
    const { title, description } = req.body;

    // Validation
    if (!title || title.trim().length === 0) {
      return res.status(400).json({
        message: 'Task title is required'
      });
    }

    if (title.length > 100) {
      return res.status(400).json({
        message: 'Title cannot exceed 100 characters'
      });
    }

    if (description && description.length > 500) {
      return res.status(400).json({
        message: 'Description cannot exceed 500 characters'
      });
    }

    // Create new task
    const task = new Task({
      title: title.trim(),
      description: description ? description.trim() : '',
      createdBy: req.user._id
    });

    await task.save();

    // Populate the createdBy field before returning
    await task.populate('createdBy', 'username email');

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      task
    });
  } catch (error) {
    console.error('Create task error:', error);
    
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        message: 'Validation error',
        errors: messages
      });
    }
    
    res.status(500).json({
      message: 'Server error while creating task'
    });
  }
});

// @route   PUT /api/tasks/:id
// @desc    Update a task (only owner can update)
// @access  Private
router.put('/:id', ownershipMiddleware, async (req, res) => {
  try {
    const { title, description, completed } = req.body;
    const task = req.task; // From ownership middleware

    // Validation
    if (title !== undefined) {
      if (!title || title.trim().length === 0) {
        return res.status(400).json({
          message: 'Task title cannot be empty'
        });
      }
      if (title.length > 100) {
        return res.status(400).json({
          message: 'Title cannot exceed 100 characters'
        });
      }
      task.title = title.trim();
    }

    if (description !== undefined) {
      if (description && description.length > 500) {
        return res.status(400).json({
          message: 'Description cannot exceed 500 characters'
        });
      }
      task.description = description ? description.trim() : '';
    }

    if (completed !== undefined) {
      task.completed = Boolean(completed);
    }

    await task.save();
    await task.populate('createdBy', 'username email');

    res.json({
      success: true,
      message: 'Task updated successfully',
      task
    });
  } catch (error) {
    console.error('Update task error:', error);
    
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        message: 'Validation error',
        errors: messages
      });
    }
    
    res.status(500).json({
      message: 'Server error while updating task'
    });
  }
});

// @route   PATCH /api/tasks/:id/toggle
// @desc    Toggle task completion status (only owner can toggle)
// @access  Private
router.patch('/:id/toggle', ownershipMiddleware, async (req, res) => {
  try {
    const task = req.task; // From ownership middleware
    
    task.completed = !task.completed;
    await task.save();
    await task.populate('createdBy', 'username email');

    res.json({
      success: true,
      message: `Task marked as ${task.completed ? 'completed' : 'incomplete'}`,
      task
    });
  } catch (error) {
    console.error('Toggle task error:', error);
    res.status(500).json({
      message: 'Server error while toggling task status'
    });
  }
});

// @route   DELETE /api/tasks/:id
// @desc    Delete a task (only owner can delete)
// @access  Private
router.delete('/:id', ownershipMiddleware, async (req, res) => {
  try {
    const task = req.task; // From ownership middleware
    
    await Task.findByIdAndDelete(task._id);

    res.json({
      success: true,
      message: 'Task deleted successfully'
    });
  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({
      message: 'Server error while deleting task'
    });
  }
});

module.exports = router;