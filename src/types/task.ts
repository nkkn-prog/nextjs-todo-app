export interface Task {
  id: string;
  title: string;
  status: 'notStarted' | 'inProgress' | 'completed';
  priority: 'low' | 'medium' | 'high';
  createdAt: Date;
  updatedAt: Date;
}