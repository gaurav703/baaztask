import React from 'react';
import type { Task } from '../../types';

interface SimpleGanttChartProps {
  tasks: Task[];
  onTaskUpdate: (taskId: string, updates: Partial<Task>) => void;
}

export const SimpleGanttChart: React.FC<SimpleGanttChartProps> = ({ tasks, onTaskUpdate }) => {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500 dark:text-gray-400">
        No tasks to display in timeline
      </div>
    );
  }

  // Calculate date range for the timeline
  const allDates = tasks.flatMap(task => [
    new Date(task.startDate).getTime(),
    new Date(task.endDate).getTime()
  ]);
  const minDate = new Date(Math.min(...allDates));
  const maxDate = new Date(Math.max(...allDates));
  const totalDays = Math.ceil((maxDate.getTime() - minDate.getTime()) / (1000 * 60 * 60 * 24)) + 1;

  const getTaskPosition = (startDate: string, endDate: string) => {
    const start = new Date(startDate).getTime();
    const end = new Date(endDate).getTime();
    
    const startOffset = Math.ceil((start - minDate.getTime()) / (1000 * 60 * 60 * 24));
    const duration = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
    
    return {
      left: `${(startOffset / totalDays) * 100}%`,
      width: `${(duration / totalDays) * 100}%`
    };
  };

  const getStatusColor = (status: Task['status']) => {
    const colors = {
      'Todo': 'bg-gray-300 dark:bg-gray-600',
      'In Progress': 'bg-blue-500',
      'Done': 'bg-green-500'
    };
    return colors[status];
  };

  return (
    <div className="space-y-3">
      {/* Timeline Header */}
      <div className="flex text-xs text-gray-500 dark:text-gray-400 mb-2">
        <div className="w-48 flex-shrink-0">Task</div>
        <div className="flex-1 relative">
          <div className="flex justify-between">
            <span>{minDate.toLocaleDateString()}</span>
            <span>{maxDate.toLocaleDateString()}</span>
          </div>
        </div>
      </div>

      {/* Timeline Bars */}
      {tasks.map((task) => {
        const position = getTaskPosition(task.startDate, task.endDate);
        
        return (
          <div key={task.id} className="flex items-center space-x-4 h-8">
            <div className="w-48 flex-shrink-0">
              <div className="text-sm font-medium text-gray-900 dark:text-white truncate">
                {task.name}
              </div>
            </div>
            <div className="flex-1 relative h-4 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${getStatusColor(task.status)} transition-all duration-300`}
                style={{
                  left: position.left,
                  width: position.width,
                  position: 'absolute'
                }}
                title={`${task.name}: ${task.startDate} to ${task.endDate}`}
              />
            </div>
            <div className="w-20 flex-shrink-0 text-right text-xs text-gray-500 dark:text-gray-400">
              {Math.ceil((new Date(task.endDate).getTime() - new Date(task.startDate).getTime()) / (1000 * 60 * 60 * 24)) + 1}d
            </div>
          </div>
        );
      })}
    </div>
  );
};