import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const TaskCard = ({ task, onUpdate, onDelete, onToggle }) => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: task.title,
    description: task.description || ''
  });

  const isOwner = user && task.createdBy && task.createdBy.id === user.id;
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString() + ' ' + 
           new Date(dateString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    if (editData.title.trim()) {
      onUpdate(task._id, editData);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditData({
      title: task.title,
      description: task.description || ''
    });
    setIsEditing(false);
  };

  const handleToggle = () => {
    onToggle(task._id);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      onDelete(task._id);
    }
  };

  return (
    <div className={`card p-4 mb-4 ${task.completed ? 'bg-green-50 border-green-200' : ''}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          {isEditing ? (
            <div className="space-y-3">
              <input
                type="text"
                value={editData.title}
                onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                className="input-field"
                placeholder="Task title"
              />
              <textarea
                value={editData.description}
                onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                className="input-field"
                rows="3"
                placeholder="Task description (optional)"
              />
              <div className="flex space-x-2">
                <button onClick={handleSave} className="btn-primary text-sm">
                  Save
                </button>
                <button onClick={handleCancel} className="btn-secondary text-sm">
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center space-x-2 mb-2">
                <h3 className={`text-lg font-semibold ${task.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                  {task.title}
                </h3>
                {task.completed && (
                  <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                    Completed
                  </span>
                )}
              </div>
              
              {task.description && (
                <p className={`text-gray-600 mb-3 ${task.completed ? 'line-through' : ''}`}>
                  {task.description}
                </p>
              )}
              
              <div className="text-sm text-gray-500 space-y-1">
                <p>
                  <span className="font-medium">Created by:</span> {task.createdBy?.username || 'Unknown'}
                </p>
                <p>
                  <span className="font-medium">Created:</span> {formatDate(task.createdAt)}
                </p>
                {task.updatedAt !== task.createdAt && (
                  <p>
                    <span className="font-medium">Updated:</span> {formatDate(task.updatedAt)}
                  </p>
                )}
              </div>
            </>
          )}
        </div>

        {/* Action buttons - only show for task owner */}
        {isOwner && !isEditing && (
          <div className="flex space-x-2 ml-4">
            <button
              onClick={handleToggle}
              className={`text-sm font-medium px-3 py-1 rounded ${
                task.completed
                  ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
                  : 'bg-green-100 text-green-800 hover:bg-green-200'
              }`}
            >
              {task.completed ? 'Mark Incomplete' : 'Mark Complete'}
            </button>
            
            <button
              onClick={handleEdit}
              className="text-sm font-medium px-3 py-1 rounded bg-blue-100 text-blue-800 hover:bg-blue-200"
            >
              Edit
            </button>
            
            <button
              onClick={handleDelete}
              className="text-sm font-medium px-3 py-1 rounded bg-red-100 text-red-800 hover:bg-red-200"
            >
              Delete
            </button>
          </div>
        )}

        {/* Show lock icon for other users' tasks */}
        {!isOwner && (
          <div className="ml-4 text-gray-400">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskCard;