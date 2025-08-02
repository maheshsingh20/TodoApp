import React, { useState, useEffect } from 'react';
import { tasksAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import TaskForm from '../components/TaskForm';
import TaskCard from '../components/TaskCard';

const Dashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [filter, setFilter] = useState('all'); // 'all', 'my-tasks', 'completed'
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchTasks();
  }, [filter]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const params = {};
      
      if (filter === 'my-tasks') {
        params.filter = 'my-tasks';
      } else if (filter === 'completed') {
        params.completed = true;
      } else if (filter === 'incomplete') {
        params.completed = false;
      }

      const response = await tasksAPI.getTasks(params);
      setTasks(response.data.tasks);
    } catch (error) {
      console.error('Fetch tasks error:', error);
      showMessage('Failed to fetch tasks', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showMessage = (text, type = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(''), 5000);
  };

  const handleCreateTask = async (taskData) => {
    try {
      setSubmitting(true);
      const response = await tasksAPI.createTask(taskData);
      setTasks(prev => [response.data.task, ...prev]);
      showMessage('Task created successfully!');
      return { success: true };
    } catch (error) {
      console.error('Create task error:', error);
      showMessage(error.response?.data?.message || 'Failed to create task', 'error');
      return { success: false };
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdateTask = async (taskId, updateData) => {
    try {
      const response = await tasksAPI.updateTask(taskId, updateData);
      setTasks(prev =>
        prev.map(task =>
          task._id === taskId ? response.data.task : task
        )
      );
      showMessage('Task updated successfully!');
    } catch (error) {
      console.error('Update task error:', error);
      showMessage(error.response?.data?.message || 'Failed to update task', 'error');
    }
  };

  const handleToggleTask = async (taskId) => {
    try {
      const response = await tasksAPI.toggleTask(taskId);
      setTasks(prev =>
        prev.map(task =>
          task._id === taskId ? response.data.task : task
        )
      );
      showMessage('Task status updated!');
    } catch (error) {
      console.error('Toggle task error:', error);
      showMessage(error.response?.data?.message || 'Failed to update task status', 'error');
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await tasksAPI.deleteTask(taskId);
      setTasks(prev => prev.filter(task => task._id !== taskId));
      showMessage('Task deleted successfully!');
    } catch (error) {
      console.error('Delete task error:', error);
      showMessage(error.response?.data?.message || 'Failed to delete task', 'error');
    }
  };

  const getFilteredTasksCount = () => {
    const myTasks = tasks.filter(task => task.createdBy?.id === user?.id);
    const completedTasks = tasks.filter(task => task.completed);
    const incompleteTasks = tasks.filter(task => !task.completed);

    return {
      all: tasks.length,
      myTasks: myTasks.length,
      completed: completedTasks.length,
      incomplete: incompleteTasks.length
    };
  };

  const counts = getFilteredTasksCount();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {/* Message display */}
        {message && (
          <div className={`mb-6 px-4 py-3 rounded-lg ${
            message.type === 'error' 
              ? 'bg-red-50 border border-red-200 text-red-700'
              : 'bg-green-50 border border-green-200 text-green-700'
          }`}>
            {message.text}
          </div>
        )}

        {/* Page header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Todo Dashboard</h1>
          <p className="text-gray-600">
            Manage your tasks and view tasks from all users
          </p>
        </div>

        {/* Task creation form */}
        <TaskForm onSubmit={handleCreateTask} loading={submitting} />

        {/* Filter tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setFilter('all')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  filter === 'all'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                All Tasks ({counts.all})
              </button>
              <button
                onClick={() => setFilter('my-tasks')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  filter === 'my-tasks'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                My Tasks ({counts.myTasks})
              </button>
              <button
                onClick={() => setFilter('completed')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  filter === 'completed'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Completed ({counts.completed})
              </button>
              <button
                onClick={() => setFilter('incomplete')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  filter === 'incomplete'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Incomplete ({counts.incomplete})
              </button>
            </nav>
          </div>
        </div>

        {/* Tasks list */}
        <div className="space-y-4">
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading tasks...</p>
            </div>
          ) : tasks.length === 0 ? (
            <div className="text-center py-8">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900">No tasks found</h3>
              <p className="mt-1 text-sm text-gray-500">
                {filter === 'my-tasks' 
                  ? "You haven't created any tasks yet. Create one above!"
                  : filter === 'completed'
                  ? "No completed tasks found."
                  : filter === 'incomplete'
                  ? "No incomplete tasks found."
                  : "No tasks have been created yet. Be the first to create one!"
                }
              </p>
            </div>
          ) : (
            tasks.map(task => (
              <TaskCard
                key={task._id}
                task={task}
                onUpdate={handleUpdateTask}
                onDelete={handleDeleteTask}
                onToggle={handleToggleTask}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;