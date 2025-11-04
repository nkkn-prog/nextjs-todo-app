import '@mantine/core/styles.css';

import React from 'react';
import { MantineProvider, ColorSchemeScript } from '@mantine/core';
import { ModalsProvider } from '@mantine/modals';
import { TaskProvider } from '@/contexts/TaskContext';

export const metadata = {
  title: 'Todo アプリケーション',
  description: 'Next.js と Mantine UI で作成されたTodoアプリケーション',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <head>
        <ColorSchemeScript />
      </head>
      <body>
        <MantineProvider>
          <ModalsProvider>
            <TaskProvider>
              {children}
            </TaskProvider>
          </ModalsProvider>
        </MantineProvider>
      </body>
    </html>
  );
}