import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  RefreshControl,
  useWindowDimensions,
  TouchableOpacity
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { taskService, projectService } from '../src/services/api';
import { Task, Project, TaskStatus, Priority } from '../src/types';
import { TaskModal } from '../src/components/TaskModal';
import { TaskCard } from '../src/components/TaskCard';
import { TaskHeader } from '../src/components/TaskHeader';
import { TaskFilters } from '../src/components/TaskFilters';

type RootStackParamList = {
  ProjectList: undefined;
  TaskList: { projectId: string; projectName: string };
};

type Props = {
  navigation: StackNavigationProp<RootStackParamList, 'TaskList'>;
  route: RouteProp<RootStackParamList, 'TaskList'>;
};

export const TaskListScreen: React.FC<Props> = ({ navigation, route }) => {
  const { projectId, projectName } = route.params;
  const [tasks, setTasks] = useState<Task[]>([]);
  const [project, setProject] = useState<Project | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<TaskStatus | 'All'>('All');
  const [priorityFilter, setPriorityFilter] = useState<Priority | 'All'>('All');

  const { width: screenWidth, height: screenHeight } = useWindowDimensions();

  useEffect(() => {
    navigation.setOptions({
      title: projectName,
      headerStyle: {
        backgroundColor: '#ffffff',
        elevation: 0,
        shadowOpacity: 0,
      },
      headerTintColor: '#1f2937',
    });
    loadData();
  }, [projectId]);

  const loadData = async () => {
    try {
      const [projectData, tasksData] = await Promise.all([
        projectService.getById(projectId),
        taskService.getByProject(projectId),
      ]);
      setProject(projectData);
      setTasks(tasksData || []);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  const handleStatusChange = async (taskId: string, newStatus: TaskStatus) => {
    try {
      await taskService.update(taskId, { status: newStatus });
      setTasks(tasks.map(task =>
        task.id === taskId ? { ...task, status: newStatus } : task
      ));
    } catch (error) {
      console.error('Failed to update task status:', error);
    }
  };

  const handleAddTask = async (taskData: {
    name: string;
    description: string;
    priority: Priority;
    assignee: string;
    startDate: Date;
    endDate: Date;
  }) => {
    try {
      const task = await taskService.create({
        name: taskData.name,
        description: taskData.description,
        status: 'Todo',
        projectId,
        priority: taskData.priority,
        assignee: taskData.assignee,
        startDate: taskData.startDate.toISOString(),
        endDate: taskData.endDate.toISOString(),
      });

      setTasks([...tasks, task]);
      setModalVisible(false);
    } catch (error) {
      console.error('Failed to create task:', error);
    }
  };

  // Filter tasks based on search and filters
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.assignee.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'All' || task.status === statusFilter;
    const matchesPriority = priorityFilter === 'All' || task.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <TaskHeader
        project={project}
        projectName={projectName}
        tasks={tasks}
        onAddTask={() => setModalVisible(true)}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        priorityFilter={priorityFilter}
        onPriorityFilterChange={setPriorityFilter}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskCard task={item} onStatusChange={handleStatusChange} />
        )}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#6366f1']}
            tintColor="#6366f1"
            progressBackgroundColor="#ffffff"
          />
        }
        contentContainerStyle={[
          styles.listContent,
          { minHeight: screenHeight - 300 }
        ]}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>
              {searchQuery || statusFilter !== 'All' || priorityFilter !== 'All' ? '🔍' : '📝'}
            </Text>
            <Text style={styles.emptyTitle}>
              {searchQuery || statusFilter !== 'All' || priorityFilter !== 'All'
                ? 'No tasks found'
                : 'No tasks yet'
              }
            </Text>
            <Text style={styles.emptyText}>
              {searchQuery || statusFilter !== 'All' || priorityFilter !== 'All'
                ? 'Try adjusting your search or filters'
                : 'Get started by creating your first task'
              }
            </Text>
            {(searchQuery || statusFilter !== 'All' || priorityFilter !== 'All') && (
              <TouchableOpacity
                style={styles.resetFiltersButton}
                onPress={() => {
                  setSearchQuery('');
                  setStatusFilter('All');
                  setPriorityFilter('All');
                }}
              >
                <Text style={styles.resetFiltersText}>Reset Filters</Text>
              </TouchableOpacity>
            )}
          </View>
        }
      />

      {/* Task Modal */}
      <TaskModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSubmit={handleAddTask}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  listContent: {
    padding: 16,
    paddingBottom: 20,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    paddingHorizontal: 40,
    flex: 1,
  },
  emptyEmoji: {
    fontSize: 64,
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 12,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 20,
  },
  resetFiltersButton: {
    backgroundColor: '#6366f1',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  resetFiltersText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});