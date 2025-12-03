import React, {useState} from 'react';
import {StyleSheet, Text, TextInput, TouchableOpacity, View} from 'react-native';

interface TaskInputProps {
  onAddTask: (title: string) => void;
}

const TaskInput: React.FC<TaskInputProps> = ({onAddTask}) => {
  const [value, setValue] = useState('');
  const disabled = value.trim().length === 0;

  const handleSave = () => {
    if (disabled) return;
    onAddTask(value.trim());
    setValue('');
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Enter task"
        placeholderTextColor="rgba(0,0,0,0.3)"
        value={value}
        onChangeText={setValue}
        style={styles.input}
        returnKeyType="done"
        onSubmitEditing={handleSave}
      />
      <TouchableOpacity
        onPress={handleSave}
        disabled={disabled}
        accessibilityRole="button"
      >
        <Text style={[styles.saveText, disabled && styles.disabledText]}>Save</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16
  },
  input: {
    flex: 1,
    marginRight: 12,
    height: 40,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#bbb',
    fontSize: 18
  },
  saveText: {
    fontSize: 18,
    color: '#007AFF'
  },
  disabledText: {
    color: '#A0A0A0'
  }
});

export default TaskInput;
