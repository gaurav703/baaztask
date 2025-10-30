import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  useWindowDimensions,
  Easing,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Task, TaskStatus, Priority } from '../types';

interface TaskCardProps {
  task: Task;
  onStatusChange: (taskId: string, newStatus: TaskStatus) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, onStatusChange }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current; // for chevron rotation
  const { width: screenWidth } = useWindowDimensions();

  const cardWidth = screenWidth - 32;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, { toValue: 0.97, useNativeDriver: true }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true }).start();
  };

  const toggleDropdown = () => {
    setShowDropdown((prev) => !prev);
    Animated.timing(rotateAnim, {
      toValue: showDropdown ? 0 : 1,
      duration: 200,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start();
  };

  const rotation = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  const getStatusColor = (status: TaskStatus) => {
    switch (status) {
      case 'Done': return '#22c55e';
      case 'In Progress': return '#f59e0b';
      default: return '#3b82f6';
    }
  };

  const getStatusIcon = (status: TaskStatus) => {
    switch (status) {
      case 'Done': return '✅';
      case 'In Progress': return '🔄';
      default: return '⏳';
    }
  };

  const getPriorityColor = (priority: Priority) => {
    switch (priority) {
      case 'High': return '#ef4444';
      case 'Medium': return '#f59e0b';
      default: return '#10b981';
    }
  };

  const getPriorityIcon = (priority: Priority) => {
    switch (priority) {
      case 'High': return '🔥';
      case 'Medium': return '⚡';
      default: return '💤';
    }
  };

  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  const handleStatusSelect = (status: TaskStatus) => {
    onStatusChange(task.id, status);
    setShowDropdown(false);
    Animated.timing(rotateAnim, {
      toValue: 0,
      duration: 150,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View
      style={[{ transform: [{ scale: scaleAnim }] }, styles.animatedContainer]}
    >
      <TouchableOpacity
        style={[styles.taskCard, { width: cardWidth }]}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.95}
      >
        <View
          style={[styles.priorityIndicator, { backgroundColor: getPriorityColor(task.priority) }]}
        />
        <View style={styles.taskContent}>
          {/* Header */}
          <View style={styles.taskHeader}>
            <View style={styles.titleSection}>
              <Text style={styles.taskName}>{task.name}</Text>
              {task.description && (
                <Text style={styles.taskDescription} numberOfLines={2}>
                  {task.description}
                </Text>
              )}
            </View>
            <View
              style={[
                styles.priorityBadge,
                { backgroundColor: `${getPriorityColor(task.priority)}22` },
              ]}
            >
              <Text style={styles.priorityIcon}>{getPriorityIcon(task.priority)}</Text>
            </View>
          </View>

          {/* Metadata */}
          <View style={styles.taskMeta}>
            {task.assignee ? (
              <View style={styles.assigneeSection}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>
                    {task.assignee
                      .split(' ')
                      .map((n) => n[0])
                      .join('')
                      .toUpperCase()}
                  </Text>
                </View>
                <Text style={styles.assigneeName}>{task.assignee}</Text>
              </View>
            ) : (
              <View style={styles.unassigned}>
                <Text style={styles.unassignedText}>Unassigned</Text>
              </View>
            )}

            <View style={styles.datesSection}>
              <Ionicons name="calendar-outline" size={14} color="#6b7280" />
              <Text style={styles.dateText}>
                {formatDate(task.startDate)} - {formatDate(task.endDate)}
              </Text>
            </View>
          </View>

          {/* Status Dropdown */}
          <View style={styles.statusSection}>
            <TouchableOpacity
              style={[styles.statusButton, { backgroundColor: getStatusColor(task.status) }]}
              onPress={toggleDropdown}
            >
              <View style={styles.statusButtonContent}>
                <Text style={styles.statusButtonText}>
                  {getStatusIcon(task.status)} {task.status}
                </Text>
                <Animated.View style={{ transform: [{ rotate: rotation }] }}>
                  <Ionicons name="chevron-down" size={18} color="#fff" />
                </Animated.View>
              </View>
            </TouchableOpacity>

            {showDropdown && (
              <View style={styles.inlineDropdown}>
                {(['Todo', 'In Progress', 'Done'] as TaskStatus[]).map((status) => (
                  <TouchableOpacity
                    key={status}
                    style={[
                      styles.dropdownItem,
                      task.status === status && styles.dropdownItemActive,
                    ]}
                    onPress={() => handleStatusSelect(status)}
                  >
                    <View
                      style={[
                        styles.statusDot,
                        { backgroundColor: getStatusColor(status) },
                      ]}
                    />
                    <Text
                      style={[
                        styles.dropdownItemText,
                        task.status === status && styles.dropdownItemTextActive,
                      ]}
                    >
                      {getStatusIcon(status)} {status}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  animatedContainer: {
    marginBottom: 14,
    alignSelf: 'center',
  },
  taskCard: {
    backgroundColor: '#fff',
    borderRadius: 18,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 10,
    elevation: 5,
    borderColor: '#e5e7eb',
    borderWidth: 1,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  priorityIndicator: { width: 6 },
  taskContent: { flex: 1, padding: 18 },
  taskHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  titleSection: { flex: 1, marginRight: 10 },
  taskName: { fontSize: 17, fontWeight: '700', color: '#111827', marginBottom: 4 },
  taskDescription: { fontSize: 14, color: '#6b7280', lineHeight: 20 },
  priorityBadge: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
  },
  priorityIcon: { fontSize: 17 },
  taskMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
    paddingBottom: 10,
    marginBottom: 10,
  },
  assigneeSection: { flexDirection: 'row', alignItems: 'center' },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#6366f1',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  avatarText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  assigneeName: { fontSize: 14, color: '#374151', fontWeight: '600' },
  unassigned: {
    backgroundColor: '#f3f4f6',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  unassignedText: { fontSize: 12, color: '#9ca3af' },
  datesSection: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  dateText: { fontSize: 13, color: '#6b7280' },
  statusSection: { marginTop: 4 },
  statusButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  statusButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  statusButtonText: { color: '#fff', fontSize: 14, fontWeight: '600' },
  inlineDropdown: {
    marginTop: 8,
    backgroundColor: '#fff',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  dropdownItemActive: { backgroundColor: '#f9fafb' },
  statusDot: { width: 8, height: 8, borderRadius: 4, marginRight: 8 },
  dropdownItemText: { fontSize: 15, color: '#374151' },
  dropdownItemTextActive: { color: '#2563eb', fontWeight: '600' },
});
