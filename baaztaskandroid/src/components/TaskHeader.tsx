import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  StatusBar,
} from 'react-native';
import { Project, Task, TaskStatus, Priority } from '../types';

interface TaskHeaderProps {
  project: Project | null;
  projectName: string;
  tasks: Task[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
  statusFilter: TaskStatus | 'All';
  onStatusFilterChange: (status: TaskStatus | 'All') => void;
  priorityFilter: Priority | 'All';
  onPriorityFilterChange: (priority: Priority | 'All') => void;
  onAddTask: () => void;
}

export const TaskHeader: React.FC<TaskHeaderProps> = ({
  project,
  projectName,
  tasks,
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  priorityFilter,
  onPriorityFilterChange,
  onAddTask,
}) => {
  const { width } = useWindowDimensions();
  const isSmall = width < 380;

  const stats = {
    total: tasks.length,
    done: tasks.filter(t => t.status === 'Done').length,
    progress: tasks.length ? (tasks.filter(t => t.status === 'Done').length / tasks.length) * 100 : 0,
  };

  const getStatusColor = (status: TaskStatus) =>
    status === 'Done' ? '#10b981' : status === 'In Progress' ? '#f59e0b' : '#6366f1';
  const getPriorityColor = (p: Priority) =>
    p === 'High' ? '#ef4444' : p === 'Medium' ? '#f59e0b' : '#10b981';

  return (
    <View style={styles.container}>
      {/* Header Top */}
      <View style={styles.topRow}>
        <View style={styles.textWrap}>
          <Text style={[styles.title, isSmall && { fontSize: 22 }]}>{projectName}</Text>
          <Text style={styles.subtitle}>
            {project?.description || 'Plan and track your work easily.'}
          </Text>
        </View>
        <TouchableOpacity style={styles.addButton} onPress={onAddTask}>
          <Text style={styles.addIcon}>＋</Text>
        </TouchableOpacity>
      </View>

      {/* Progress Card */}
      <View style={styles.progressCard}>
        <View style={styles.progressHeader}>
          <Text style={styles.progressText}>Progress</Text>
          <Text style={styles.progressPercent}>{Math.round(stats.progress)}%</Text>
        </View>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${stats.progress}%` }]} />
        </View>
        <Text style={styles.taskCount}>
          {stats.done} / {stats.total} tasks done
        </Text>
      </View>

      {/* Search + Filters */}
      <View style={styles.filters}>
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            placeholder="Search tasks..."
            value={searchQuery}
            onChangeText={onSearchChange}
            style={styles.searchInput}
            placeholderTextColor="#9ca3af"
          />
        </View>
{/* 
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsContainer}
        >
          {(['All', 'Todo', 'In Progress', 'Done'] as const).map(status => (
            <TouchableOpacity
              key={status}
              style={[
                styles.chip,
                statusFilter === status && { backgroundColor: getStatusColor(status) },
              ]}
              onPress={() => onStatusFilterChange(status)}
            >
              <Text
                style={[
                  styles.chipText,
                  statusFilter === status && { color: '#fff', fontWeight: '700' },
                ]}
              >
                {status}
              </Text>
            </TouchableOpacity>
          ))}

          <Text style={styles.dot}>•</Text>

          {(['All', 'Low', 'Medium', 'High'] as const).map(priority => (
            <TouchableOpacity
              key={priority}
              style={[
                styles.chip,
                priorityFilter === priority && { backgroundColor: getPriorityColor(priority) },
              ]}
              onPress={() => onPriorityFilterChange(priority)}
            >
              <Text
                style={[
                  styles.chipText,
                  priorityFilter === priority && { color: '#fff', fontWeight: '700' },
                ]}
              >
                {priority}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView> */}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    paddingTop: StatusBar.currentHeight,
    paddingBottom: 16,
    paddingHorizontal: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 4,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  textWrap: { flex: 1, marginRight: 10 },
  title: { fontSize: 24, fontWeight: '800', color: '#1f2937' },
  subtitle: { fontSize: 13, color: '#6b7280', marginTop: 4 },
  addButton: {
    backgroundColor: '#6366f1',
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#6366f1',
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 5,
  },
  addIcon: { color: '#fff', fontSize: 22, fontWeight: '600' },
  progressCard: {
    backgroundColor: '#f8fafc',
    borderRadius: 14,
    padding: 12,
    marginTop: 14,
  },
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  progressText: { fontSize: 14, fontWeight: '600', color: '#374151' },
  progressPercent: { fontSize: 15, fontWeight: '700', color: '#6366f1' },
  progressBar: {
    height: 6,
    backgroundColor: '#e5e7eb',
    borderRadius: 3,
    marginTop: 8,
    overflow: 'hidden',
  },
  progressFill: { height: '100%', backgroundColor: '#6366f1' },
  taskCount: { marginTop: 6, fontSize: 12, color: '#6b7280', textAlign: 'right' },
  filters: { marginTop: 12 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#f3f4f6',
    paddingHorizontal: 10,
    marginBottom: 8,
  },
  searchIcon: { fontSize: 15, marginRight: 8, color: '#9ca3af' },
  searchInput: { flex: 1, fontSize: 14, color: '#1f2937' },
  chipsContainer: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  chip: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
  },
  chipText: { fontSize: 13, color: '#374151', fontWeight: '500' },
  dot: { color: '#9ca3af', marginHorizontal: 4, fontWeight: '700' },
});
