import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';
import type { Project } from '../types/index';

interface ProjectCardProps {
    project: Project;
    onPress: (projectId: string, projectName: string) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onPress }) => {
    const getStatusColor = (status: string) => {
        const colors = {
            'Planning': { bg: '#dbeafe', text: '#1e40af', dot: '#3b82f6' },
            'In Progress': { bg: '#fef3c7', text: '#92400e', dot: '#f59e0b' },
            'Completed': { bg: '#dcfce7', text: '#166534', dot: '#22c55e' },
            'On Hold': { bg: '#fee2e2', text: '#991b1b', dot: '#ef4444' }
        };
        return colors[status as keyof typeof colors] || colors.Planning;
    };

    const getProgressColor = (progress: number) => {
        if (progress === 0) return '#e2e8f0';
        if (progress < 30) return '#ef4444';
        if (progress < 70) return '#f59e0b';
        if (progress < 100) return '#3b82f6';
        return '#10b981';
    };

    const getProgressIcon = (progress: number) => {
        if (progress === 0) return '⏳';
        if (progress === 100) return '🎉';
        if (progress > 70) return '🚀';
        if (progress > 30) return '📈';
        return '🔄';
    };

    const getProgressLabel = (progress: number) => {
        if (progress === 0) return 'Not started';
        if (progress === 100) return 'Completed';
        return `${Math.round(progress)}% done`;
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric'
        });
    };

    const getColorClass = (color: Project['color']) => {
        const classes = {
            blue: '#3b82f6',
            green: '#10b981',
            purple: '#8b5cf6',
            orange: '#f59e0b',
            indigo: '#6366f1',
            red: '#ef4444'
        };
        return classes[color];
    };

    const statusColors = getStatusColor(project.status);
    const progressIcon = getProgressIcon(project.progress);
    const accentColor = getColorClass(project.color);

    return (
        <TouchableOpacity
            style={styles.projectCard}
            onPress={() => onPress(project.id, project.name)}
            activeOpacity={0.7}
        >
            {/* Header with accent bar */}
            <View style={[styles.accentBar, { backgroundColor: accentColor }]} />

            <View style={styles.cardContent}>
                {/* Top Section */}
                <View style={styles.header}>
                    <View style={styles.titleSection}>
                        <View style={styles.titleRow}>
                            <View style={[styles.colorDot, { backgroundColor: accentColor }]} />
                            <Text style={styles.projectName} numberOfLines={1}>
                                {project.name}
                            </Text>
                        </View>
                        <View style={styles.statusBadge}>
                            <View style={[styles.statusDot, { backgroundColor: statusColors.dot }]} />
                            <Text style={[styles.statusText, { color: statusColors.text }]}>
                                {project.status}
                            </Text>
                        </View>
                    </View>

                    {/* <View style={styles.progressIcon}>
                        <Text style={styles.progressIconText}>{progressIcon}</Text>
                    </View> */}
                </View>

                {/* Description */}
                {project.description && (
                    <Text style={styles.projectDescription} numberOfLines={2}>
                        {project.description}
                    </Text>
                )}

                {/* Progress Section */}
                {/* <View style={styles.progressSection}>
                    <View style={styles.progressHeader}>
                        <Text style={styles.progressLabel}>
                            {getProgressLabel(project.progress)}
                        </Text>
                        <Text style={styles.progressPercentage}>
                            {project.progress}%
                        </Text>
                    </View>
                    <View style={styles.progressBar}>
                        <View
                            style={[
                                styles.progressFill,
                                {
                                    width: `${project.progress}%`,
                                    backgroundColor: getProgressColor(project.progress)
                                }
                            ]}
                        />
                    </View>
                </View> */}

                {/* Footer */}
                <View style={styles.footer}>
                    <View style={styles.dateInfo}>
                        <Text style={styles.calendarIcon}>📅</Text>
                        <Text style={styles.dateText}>
                            Updated {formatDate(project.updatedAt)}
                        </Text>
                    </View>

                    <View style={styles.arrowContainer}>
                        <Text style={styles.doubleChevron}>»</Text>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    projectCard: {
        backgroundColor: '#ffffff',
        marginBottom: 16,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
        borderWidth: 1,
        borderColor: '#f1f5f9',
        overflow: 'hidden',
        position: 'relative',
    },
    accentBar: {
        height: 4,
        width: '100%',
    },
    cardContent: {
        padding: 20,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 12,
    },
    titleSection: {
        flex: 1,
        marginRight: 12,
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    colorDot: {
        width: 12,
        height: 12,
        borderRadius: 6,
        marginRight: 8,
    },
    projectName: {
        fontSize: 18,
        fontWeight: '700',
        color: '#0f172a',
        flex: 1,
        letterSpacing: -0.3,
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
        backgroundColor: '#f8fafc',
    },
    statusDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        marginRight: 4,
    },
    statusText: {
        fontSize: 12,
        fontWeight: '600',
        textTransform: 'uppercase',
    },
    progressIcon: {
        backgroundColor: '#f8fafc',
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#e2e8f0',
    },
    progressIconText: {
        fontSize: 16,
    },
    projectDescription: {
        fontSize: 14,
        color: '#64748b',
        lineHeight: 20,
        fontWeight: '400',
        marginBottom: 16,
    },
    progressSection: {
        marginBottom: 16,
    },
    progressHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    progressLabel: {
        fontSize: 13,
        fontWeight: '600',
        color: '#475569',
    },
    progressPercentage: {
        fontSize: 14,
        fontWeight: '700',
        color: '#0f172a',
    },
    progressBar: {
        height: 6,
        backgroundColor: '#f1f5f9',
        borderRadius: 3,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        borderRadius: 3,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    dateInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    calendarIcon: {
        fontSize: 12,
        marginRight: 6,
    },
    dateText: {
        fontSize: 12,
        color: '#94a3b8',
        fontWeight: '500',
    },
    arrowContainer: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: '#f1f5f9',
        justifyContent: 'center',
        alignItems: 'center',
    },
    doubleChevron: {
        fontSize: 16,
        color: '#64748b',
        fontWeight: '300',
    },
});