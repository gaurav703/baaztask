import React from 'react';
import type { Task } from '../../types';

interface SimpleGanttChartProps {
  tasks: Task[];
  onTaskUpdate: (taskId: string, updates: Partial<Task>) => void;
  loading?: boolean;
}

export const SimpleGanttChart: React.FC<SimpleGanttChartProps> = ({ 
  tasks, 
  onTaskUpdate, 
  loading = false 
}) => {
  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map(i => (
          <div key={i} className="flex items-center space-x-4 h-8 animate-pulse">
            <div className="w-48 h-4 bg-gray-300 dark:bg-gray-700 rounded"></div>
            <div className="flex-1 h-4 bg-gray-300 dark:bg-gray-700 rounded"></div>
            <div className="w-20 h-4 bg-gray-300 dark:bg-gray-700 rounded"></div>
          </div>
        ))}
      </div>
    );
  }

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
      'Todo': 'bg-gray-400 dark:bg-gray-600',
      'In Progress': 'bg-blue-500',
      'Done': 'bg-green-500'
    };
    return colors[status];
  };

  const getTaskProgress = (task: Task) => {
    if (task.status === 'Done') return 100;
    if (task.status === 'Todo') return 0;
    
    // Calculate progress based on elapsed time
    const start = new Date(task.startDate).getTime();
    const end = new Date(task.endDate).getTime();
    const now = Date.now();
    
    const totalDuration = end - start;
    const elapsed = now - start;
    
    return Math.min(100, Math.max(0, (elapsed / totalDuration) * 100));
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString(undefined, { 
      month: 'short', 
      day: 'numeric' 
    });
  };

  // Generate date scale markers
  const generateDateScale = () => {
    const markers = [];
    const numMarkers = Math.min(totalDays, 8); // Limit number of markers for readability
    
    for (let i = 0; i <= numMarkers; i++) {
      const date = new Date(minDate);
      date.setDate(minDate.getDate() + Math.floor((totalDays / numMarkers) * i));
      
      const position = (i / numMarkers) * 100;
      
      markers.push(
        <div
          key={i}
          className="absolute transform -translate-x-1/2"
          style={{ left: `${position}%` }}
        >
          <div className="w-px h-2 bg-gray-400 dark:bg-gray-600 mb-1"></div>
          <div className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">
            {formatDate(date)}
          </div>
        </div>
      );
    }
    
    return markers;
  };

  // Timeline Grid Component
  const TimelineGrid = () => {
    const weeks = Math.ceil(totalDays / 7);
    return (
      <div className="absolute inset-0 flex pointer-events-none">
        {Array.from({ length: weeks }).map((_, i) => (
          <div 
            key={i}
            className="border-r border-gray-300 dark:border-gray-600 flex-1"
          />
        ))}
      </div>
    );
  };

  // Current Date Indicator Component
  const CurrentDateIndicator = () => {
    const today = new Date();
    const todayOffset = (today.getTime() - minDate.getTime()) / (1000 * 60 * 60 * 24);
    const position = (todayOffset / totalDays) * 100;
    
    if (position < 0 || position > 100) return null;
    
    return (
      <div 
        className="absolute top-0 bottom-0 w-0.5 bg-red-500 z-10 pointer-events-none"
        style={{ left: `${position}%` }}
      >
        <div className="absolute -top-2 -left-1 w-2 h-2 bg-red-500 rounded-full" />
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Timeline Header - Fixed alignment */}
      <div className="flex items-start space-x-4">
        <div className="w-48 flex-shrink-0">
          <div className="text-xs text-gray-500 dark:text-gray-400 mb-8">Task</div>
        </div>
        
        <div className="flex-1">
          <div className="text-xs text-gray-500 dark:text-gray-400 mb-2 text-center">
            Timeline
          </div>
          {/* Date Scale */}
          <div className="relative h-6 mb-2">
            {generateDateScale()}
          </div>
          {/* Timeline Grid with current date indicator */}
          <div className="relative h-2 bg-gray-100 dark:bg-gray-800 rounded">
            <TimelineGrid />
            <CurrentDateIndicator />
          </div>
        </div>
        
        <div className="w-20 flex-shrink-0">
          <div className="text-xs text-gray-500 dark:text-gray-400 mb-8 text-right">Duration</div>
        </div>
      </div>

      {/* Timeline Bars - Consistent structure with header */}
      {tasks.map((task) => {
        const position = getTaskPosition(task.startDate, task.endDate);
        const progress = getTaskProgress(task);
        const durationDays = Math.ceil(
          (new Date(task.endDate).getTime() - new Date(task.startDate).getTime()) / 
          (1000 * 60 * 60 * 24)
        ) + 1;
        
        return (
          <div 
            key={task.id} 
            className="flex items-center space-x-4 py-2"
          >
            {/* Task Name Column - Fixed width matching header */}
            <div className="w-48 flex-shrink-0">
              <div className="text-sm font-medium text-gray-900 dark:text-white truncate">
                {task.name}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                {formatDate(new Date(task.startDate))} - {formatDate(new Date(task.endDate))}
              </div>
            </div>
            
            {/* Timeline Bar Column - Flexible width matching header */}
            <div className="flex-1 relative h-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full relative h-4 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <TimelineGrid />
                  <CurrentDateIndicator />
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      task.status === 'In Progress' 
                        ? 'bg-gray-400 dark:bg-gray-600' 
                        : getStatusColor(task.status)
                    }`}
                    style={{
                      left: position.left,
                      width: position.width,
                      position: 'absolute'
                    }}
                    title={`${task.name}: ${task.startDate} to ${task.endDate} (${task.status})`}
                  >
                    {/* Progress indicator for In Progress tasks */}
                    {task.status === 'In Progress' && (
                      <div 
                        className={`h-full rounded-full ${getStatusColor(task.status)} transition-all duration-500`}
                        style={{ width: `${progress}%` }}
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>
            
            {/* Duration Column - Fixed width matching header */}
            <div className="w-20 flex-shrink-0 text-right">
              <div className="text-sm text-gray-500 dark:text-gray-400">
                {durationDays}d
              </div>
              {task.status === 'In Progress' && (
                <div className="text-xs text-blue-500 dark:text-blue-400">
                  {Math.round(progress)}%
                </div>
              )}
            </div>
          </div>
        );
      })}

      {/* Legend */}
      <div className="flex flex-wrap gap-4 text-xs text-gray-500 dark:text-gray-400 mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-gray-400 rounded"></div>
          <span>Todo</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-blue-500 rounded"></div>
          <span>In Progress</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-500 rounded"></div>
          <span>Done</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-red-500 rounded"></div>
          <span>Today</span>
        </div>
      </div>
    </div>
  );
};