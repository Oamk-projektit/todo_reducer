import React from 'react';
import {FlatList, StyleSheet} from 'react-native';
import TaskItem from './TaskItem';

interface Task {
  id: string;
  title: string;
  done: boolean;
}

interface TaskListProps {
  tasks: Task[];
  onToggleTask: (id: string) => void;
}

const TaskList: React.FC<TaskListProps> = ({tasks, onToggleTask}) => {
  return (
    <FlatList
      data={tasks}
      keyExtractor={item => item.id}
      renderItem={({item}) => (
        <TaskItem task={item} onToggle={() => onToggleTask(item.id)} />
      )}
      contentContainerStyle={styles.contentContainer}
    />
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    paddingBottom: 32
  }
});

export default TaskList;
