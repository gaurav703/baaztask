import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { ProjectListScreen } from './screens/ProjectListScreen';
import { TaskListScreen } from './screens/TaskListScreen';

export type RootStackParamList = {
  ProjectList: undefined;
  TaskList: { projectId: number };
};

const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="ProjectList" screenOptions={{ headerShown: false }}>
        <Stack.Screen
          name="ProjectList"
          component={ProjectListScreen}
          options={{


            title: 'Projects'
          }}
        />
        <Stack.Screen
          name="TaskList"
          component={TaskListScreen}
          options={{ title: 'Tasks' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}