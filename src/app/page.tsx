'use client';

import React from 'react';
import { Container, Title, Stack } from '@mantine/core';
import TaskForm from '@/components/TaskForm';
import TaskList from '@/components/TaskList';

export default function HomePage() {
  return (
    <Container size="md" py="xl">
      <Stack gap="xl">
        <Title order={1} ta="center" c="blue">
          Todo アプリケーション
        </Title>
        
        <TaskForm />
        
        <TaskList />
      </Stack>
    </Container>
  );
}