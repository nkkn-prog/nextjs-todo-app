'use client';

import React from 'react';
import { TextInput, Select, Button, Group, Paper } from '@mantine/core';
import { useForm } from '@mantine/form';
import { useTask } from '@/contexts/TaskContext';

interface TaskFormData {
  title: string;
  priority: 'low' | 'medium' | 'high';
}

const TaskForm: React.FC = () => {
  const { addTask } = useTask();

  const form = useForm<TaskFormData>({
    initialValues: {
      title: '',
      priority: 'medium',
    },
    validate: {
      title: (value) => (value.trim().length === 0 ? 'タスクのタイトルは必須です' : null),
    },
  });

  const handleSubmit = (values: TaskFormData) => {
    addTask(values.title.trim(), values.priority);
    form.reset();
  };

  const priorityOptions = [
    { value: 'low', label: '低' },
    { value: 'medium', label: '中' },
    { value: 'high', label: '高' },
  ];

  return (
    <Paper shadow="xs" p="md" mb="lg">
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Group grow align="flex-end">
          <TextInput
            label="タスクのタイトル"
            placeholder="新しいタスクを入力してください"
            {...form.getInputProps('title')}
            required
          />
          <Select
            label="優先度"
            data={priorityOptions}
            {...form.getInputProps('priority')}
            required
          />
          <Button type="submit" variant="filled">
            作成
          </Button>
        </Group>
      </form>
    </Paper>
  );
};

export default TaskForm;