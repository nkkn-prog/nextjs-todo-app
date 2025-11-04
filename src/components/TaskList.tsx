'use client';

import React, { useState, useMemo } from 'react';
import { Stack, Text, Select, Group } from '@mantine/core';
import { useTask } from '@/contexts/TaskContext';
import TaskItem from './TaskItem';
import { Task } from '@/types/task';

const TaskList: React.FC = () => {
  const { tasks } = useTask();
  const [statusFilter, setStatusFilter] = useState<string | null>('all');
  const [priorityFilter, setPriorityFilter] = useState<string | null>('all');
  const [sortBy, setSortBy] = useState<string | null>('createdAt');

  const statusOptions = [
    { value: 'all', label: 'すべて' },
    { value: 'notStarted', label: '未着手' },
    { value: 'inProgress', label: '作業中' },
    { value: 'completed', label: '完了' },
  ];

  const priorityOptions = [
    { value: 'all', label: 'すべて' },
    { value: 'high', label: '高' },
    { value: 'medium', label: '中' },
    { value: 'low', label: '低' },
  ];

  const sortOptions = [
    { value: 'createdAt', label: '作成日時（新しい順）' },
    { value: 'updatedAt', label: '更新日時（新しい順）' },
    { value: 'priority', label: '優先度（高い順）' },
    { value: 'title', label: 'タイトル（昇順）' },
  ];

  const filteredAndSortedTasks = useMemo(() => {
    let filtered = tasks;

    // ステータスでフィルタ
    if (statusFilter && statusFilter !== 'all') {
      filtered = filtered.filter(task => task.status === statusFilter);
    }

    // 優先度でフィルタ
    if (priorityFilter && priorityFilter !== 'all') {
      filtered = filtered.filter(task => task.priority === priorityFilter);
    }

    // ソート
    const sorted = [...filtered].sort((a: Task, b: Task) => {
      switch (sortBy) {
        case 'createdAt':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'updatedAt':
          return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
        case 'priority':
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          return priorityOrder[b.priority] - priorityOrder[a.priority];
        case 'title':
          return a.title.localeCompare(b.title, 'ja');
        default:
          return 0;
      }
    });

    return sorted;
  }, [tasks, statusFilter, priorityFilter, sortBy]);

  return (
    <Stack>
      {/* フィルタとソートのコントロール */}
      <Group align="flex-end">
        <Select
          label="ステータス"
          value={statusFilter}
          onChange={setStatusFilter}
          data={statusOptions}
          w={150}
        />
        <Select
          label="優先度"
          value={priorityFilter}
          onChange={setPriorityFilter}
          data={priorityOptions}
          w={150}
        />
        <Select
          label="並び順"
          value={sortBy}
          onChange={setSortBy}
          data={sortOptions}
          w={200}
        />
      </Group>

      {/* タスク一覧 */}
      {filteredAndSortedTasks.length === 0 ? (
        <Text ta="center" c="dimmed" py="xl">
          {tasks.length === 0 
            ? 'タスクがありません。新しいタスクを作成してください。'
            : 'フィルタ条件に一致するタスクがありません。'
          }
        </Text>
      ) : (
        <Stack gap="sm">
          {filteredAndSortedTasks.map((task) => (
            <TaskItem key={task.id} task={task} />
          ))}
        </Stack>
      )}

      {/* タスク数の表示 */}
      <Text size="sm" c="dimmed" ta="center">
        {filteredAndSortedTasks.length !== tasks.length
          ? `${filteredAndSortedTasks.length} / ${tasks.length} 件のタスクを表示`
          : `${tasks.length} 件のタスク`
        }
      </Text>
    </Stack>
  );
};

export default TaskList;