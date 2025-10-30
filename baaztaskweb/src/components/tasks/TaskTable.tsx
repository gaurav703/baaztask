import React, { useState } from 'react';
import type { Task, TaskStatus } from '../../types';
import { Edit2, Trash2, Calendar, User, Flag } from 'lucide-react';

// Helper functions
const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: '2-digit', 
    year: 'numeric' 
  });
};

const getDuration = (startDate: string, endDate: string): number => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.abs(end.getTime() - start.getTime());
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
};

interface TaskTableProps {
  tasks: Task[];
  onTaskUpdate: (taskId: string, updates: Partial<Task>) => void;
  onTaskDelete: (taskId: string) => void;
}

export const TaskTable: React.FC<TaskTableProps> = ({
  tasks,
  onTaskUpdate,
  onTaskDelete,
}) => {
  const [editingCell, setEditingCell] = useState<{ taskId: string; field: string } | null>(null);
  const [editingValue, setEditingValue] = useState('');

  const statusOptions: TaskStatus[] = ['Todo', 'In Progress', 'Done'];
  const priorityOptions: Task['priority'][] = ['Low', 'Medium', 'High'];

  const startEditing = (taskId: string, field: string, currentValue: string) => {
    setEditingCell({ taskId, field });
    setEditingValue(currentValue);
  };

  const saveEdit = () => {
    if (!editingCell) return;

    // Create updates with proper typing
    const updates: Partial<Task> = {};
    
    switch (editingCell.field) {
      case 'name':
        updates.name = editingValue;
        break;
      case 'startDate':
        updates.startDate = editingValue;
        break;
      case 'endDate':
        updates.endDate = editingValue;
        break;
      case 'status':
        updates.status = editingValue as TaskStatus;
        break;
      case 'assignee':
        updates.assignee = editingValue;
        break;
      case 'priority':
        updates.priority = editingValue as Task['priority'];
        break;
      case 'description':
        updates.description = editingValue;
        break;
    }

    console.log('Updating task:', editingCell.taskId, updates); // Debug log
    
    onTaskUpdate(editingCell.taskId, updates);
    setEditingCell(null);
    setEditingValue('');
  };

  const cancelEdit = () => {
    setEditingCell(null);
    setEditingValue('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      saveEdit();
    } else if (e.key === 'Escape') {
      cancelEdit();
    }
  };

  const getPriorityColor = (priority: Task['priority']) => {
    const colors = {
      'Low': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      'Medium': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      'High': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
    };
    return colors[priority];
  };

  const getStatusColor = (status: TaskStatus) => {
    const colors = {
      'Todo': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
      'In Progress': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      'Done': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
    };
    return colors[status];
  };

  // Render cell content based on edit state
  const renderCell = (task: Task, field: string, displayValue: React.ReactNode, isEditable: boolean = true) => {
    if (editingCell?.taskId === task.id && editingCell.field === field && isEditable) {
      switch (field) {
        case 'name':
        case 'assignee':
          return (
            <input
              type="text"
              value={editingValue}
              onChange={(e) => setEditingValue(e.target.value)}
              onBlur={saveEdit}
              onKeyDown={handleKeyDown}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              autoFocus
            />
          );
        
        case 'startDate':
        case 'endDate':
          return (
            <input
              type="date"
              value={editingValue}
              onChange={(e) => setEditingValue(e.target.value)}
              onBlur={saveEdit}
              onKeyDown={handleKeyDown}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              autoFocus
            />
          );
        
        case 'status':
          return (
            <select
              value={editingValue}
              onChange={(e) => setEditingValue(e.target.value)}
              onBlur={saveEdit}
              onKeyDown={handleKeyDown}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              autoFocus
            >
              {statusOptions.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          );
        
        case 'priority':
          return (
            <select
              value={editingValue}
              onChange={(e) => setEditingValue(e.target.value)}
              onBlur={saveEdit}
              onKeyDown={handleKeyDown}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              autoFocus
            >
              {priorityOptions.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          );
        
        case 'description':
          return (
            <textarea
              value={editingValue}
              onChange={(e) => setEditingValue(e.target.value)}
              onBlur={saveEdit}
              onKeyDown={handleKeyDown}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={3}
              autoFocus
            />
          );
        
        default:
          return displayValue;
      }
    }

    return (
      <div 
        className={`flex items-center space-x-2 ${isEditable ? 'cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 transition-colors' : ''}`}
        onClick={() => isEditable && startEditing(task.id, field, task[field as keyof Task] as string)}
      >
        {displayValue}
        {isEditable && <Edit2 size={14} className="text-gray-400" />}
      </div>
    );
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Task Name & Description
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Dates
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Duration
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Assignee
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Priority
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {tasks.map((task) => (
              <tr key={task.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                {/* Task Name & Description */}
                <td className="px-6 py-4">
                  <div className="space-y-2">
                    {renderCell(task, 'name', 
                      <span className="font-medium text-gray-900 dark:text-white">
                        {task.name}
                      </span>
                    )}
                    
                    {renderCell(task, 'description',
                      task.description ? (
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          {task.description}
                        </span>
                      ) : (
                        <span className="text-sm text-gray-400 dark:text-gray-500 italic">
                          No description
                        </span>
                      )
                    )}
                  </div>
                </td>

                {/* Dates */}
                <td className="px-6 py-4">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Calendar size={14} className="text-gray-400" />
                      {renderCell(task, 'startDate',
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {formatDate(task.startDate)}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar size={14} className="text-gray-400" />
                      {renderCell(task, 'endDate',
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {formatDate(task.endDate)}
                        </span>
                      )}
                    </div>
                  </div>
                </td>

                {/* Duration */}
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                    {getDuration(task.startDate, task.endDate)} days
                  </span>
                </td>

                {/* Status */}
                <td className="px-6 py-4">
                  {renderCell(task, 'status',
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
                      {task.status}
                    </span>
                  )}
                </td>

                {/* Assignee */}
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-2">
                    <User size={14} className="text-gray-400" />
                    {renderCell(task, 'assignee',
                      <span className="text-gray-600 dark:text-gray-400">
                        {task.assignee}
                      </span>
                    )}
                  </div>
                </td>

                {/* Priority */}
                <td className="px-6 py-4">
                  {renderCell(task, 'priority',
                    <span className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
                      <Flag size={10} />
                      <span>{task.priority}</span>
                    </span>
                  )}
                </td>

                {/* Actions */}
                <td className="px-6 py-4">
                  <button
                    onClick={() => onTaskDelete(task.id)}
                    className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                    title="Delete task"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};