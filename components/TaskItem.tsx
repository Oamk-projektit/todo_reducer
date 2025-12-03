import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';

interface Task {
  id: string;
  title: string;
  done: boolean;
}

interface TaskItemProps {
  task: Task;
  onToggle: () => void;
}

const TaskItem: React.FC<TaskItemProps> = ({task, onToggle}) => {
  return (
    <TouchableOpacity onPress={onToggle} activeOpacity={0.6}>
      <View style={styles.row}>
        <Text
          style={[styles.text, task.done && styles.completed]}
          accessibilityRole="text"
        >
          {task.title}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  row: {
    paddingVertical: 12
  },
  text: {
    fontSize: 18
  },
  completed: {
    textDecorationLine: 'line-through',
    color: '#666'
  }
});

export default TaskItem;
