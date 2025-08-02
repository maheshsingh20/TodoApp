const Task = require('../models/Task');

const ownershipMiddleware = async (req, res, next) => {
  try {
    const taskId = req.params.id;
    
    if (!taskId) {
      return res.status(400).json({ 
        message: 'Task ID is required' 
      });
    }

    // Find the task
    const task = await Task.findById(taskId);
    
    if (!task) {
      return res.status(404).json({ 
        message: 'Task not found' 
      });
    }

    // Check if the user owns this task
    if (task.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ 
        message: 'Access denied. You can only modify your own tasks.' 
      });
    }

    // Add task to request object for use in route handlers
    req.task = task;
    next();
  } catch (error) {
    console.error('Ownership middleware error:', error);
    
    if (error.name === 'CastError') {
      return res.status(400).json({ 
        message: 'Invalid task ID format' 
      });
    }
    
    res.status(500).json({ 
      message: 'Server error in ownership verification' 
    });
  }
};

module.exports = ownershipMiddleware;