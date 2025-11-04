'use client';

import React, { useState } from 'react';
import {
  Paper,
  Text,
  Badge,
  Select,
  Button,
  Group,
  Stack,
  Modal,
  TextInput,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { IconEdit, IconTrash } from '@tabler/icons-react';
import { Task } from '@/types/task';
import { useTask } from '@/contexts/TaskContext';

interface TaskItemProps {
  task: Task;
}

const TaskItem: React.FC<TaskItemProps> = ({ task }) => {
  const { updateTask, deleteTask, toggleTaskStatus } = useTask();
  const [editModalOpened, setEditModalOpened] = useState(false);

  const form = useForm({
    initialValues: {
      title: task.title,
      priority: task.priority,
    },
    validate: {
      title: (value) => (value.trim().length === 0 ? 'タスクのタイトルは必須です' : null),
    },
  });

  const handleEdit = (values: { title: string; priority: 'low' | 'medium' | 'high' }) => {
    updateTask(task.id, {
      title: values.title.trim(),
      priority: values.priority,
    });
    setEditModalOpened(false);
  };

  const handleDelete = () => {
    if (window.confirm('このタスクを削除しますか？')) {
      deleteTask(task.id);
    }
  };

  const handleStatusChange = (value: string | null) => {
    if (value && (value === 'notStarted' || value === 'inProgress' || value === 'completed')) {
      toggleTaskStatus(task.id, value);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'red';
      case 'medium': return 'yellow';
      case 'low': return 'blue';
      default: return 'gray';
    }
  };

  const getPriorityLabel = (priority: string) => {
    switch (priority) {
      case 'high': return '高';
      case 'medium': return '中';
      case 'low': return '低';
      default: return priority;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'notStarted': return '未着手';
      case 'inProgress': return '作業中';
      case 'completed': return '完了';
      default: return status;
    }
  };

  const statusOptions = [
    { value: 'notStarted', label: '未着手' },
    { value: 'inProgress', label: '作業中' },
    { value: 'completed', label: '完了' },
  ];

  const priorityOptions = [
    { value: 'low', label: '低' },
    { value: 'medium', label: '中' },
    { value: 'high', label: '高' },
  ];

  return (
    <>
      <Paper shadow="xs" p="md" mb="sm">
        <Stack gap="sm">
          <Group justify="space-between" align="flex-start">
            <Text size="lg" fw={500}>{task.title}</Text>
            <Group gap="xs">
              <Badge color={getPriorityColor(task.priority)}>
                {getPriorityLabel(task.priority)}
              </Badge>
              <Badge variant="outline">
                {getStatusLabel(task.status)}
              </Badge>
            </Group>
          </Group>

          <Group justify="space-between" align="center">
            <Select
              value={task.status}
              onChange={handleStatusChange}
              data={statusOptions}
              w={120}
            />
            <Group gap="xs">
              <Button
                variant="light"
                size="xs"
                leftSection={<IconEdit size={14} />}
                onClick={() => setEditModalOpened(true)}
              >
                編集
              </Button>
              <Button
                variant="light"
                color="red"
                size="xs"
                leftSection={<IconTrash size={14} />}
                onClick={handleDelete}
              >
                削除
              </Button>
            </Group>
          </Group>

          <Text size="xs" c="dimmed">
            作成: {task.createdAt.toLocaleDateString('ja-JP')} | 
            更新: {task.updatedAt.toLocaleDateString('ja-JP')}
          </Text>
        </Stack>
      </Paper>

      <Modal
        opened={editModalOpened}
        onClose={() => setEditModalOpened(false)}
        title="タスクの編集"
      >
        <form onSubmit={form.onSubmit(handleEdit)}>
          <Stack>
            <TextInput
              label="タイトル"
              placeholder="タスクのタイトル"
              {...form.getInputProps('title')}
              required
            />
            <Select
              label="優先度"
              data={priorityOptions}
              {...form.getInputProps('priority')}
              required
            />
            <Group justify="flex-end">
              <Button
                variant="subtle"
                onClick={() => setEditModalOpened(false)}
              >
                キャンセル
              </Button>
              <Button type="submit">更新</Button>
            </Group>
          </Stack>
        </form>
      </Modal>
    </>
  );
};

export default TaskItem;