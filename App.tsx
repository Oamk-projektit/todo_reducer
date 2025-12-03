import React from 'react';
import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import {useTodos} from './hooks/useTodos';

export default function App() {
  const {tasks, addTask, toggleTask} = useTodos();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.header}>Todo list</Text>
        <TaskInput onAddTask={addTask} />
        {tasks.length === 0 ? (
          <Text style={styles.emptyText}>Tap Save to add your first task</Text>
        ) : (
          <TaskList tasks={tasks} onToggleTask={toggleTask} />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff'
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16
  },
  header: {
    fontSize: 28,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 24
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center'
  }
});
