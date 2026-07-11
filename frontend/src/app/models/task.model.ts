export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Task {
  _id: string;
  title: string;
  description?: string;
  status: 'todo' | 'in-progress' | 'in-review' | 'done';
  priority: 'low' | 'medium' | 'high';
  tags: string[];
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface TaskStats {
  totalTasks: number;
  statusCounts: {
    todo: number;
    'in-progress': number;
    'in-review': number;
    done: number;
  };
  priorityCounts: {
    low: number;
    medium: number;
    high: number;
  };
  overdueCount: number;
  completionRate: number;
  upcomingTasks: Task[];
}
