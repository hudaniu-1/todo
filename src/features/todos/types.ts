export type TodoCategory = 'work' | 'study' | 'review';
export type TodoPriority = 'high' | 'medium' | 'low';

export type Todo = {
  id: string;
  title: string;
  content: string;
  category: TodoCategory;
  priority: TodoPriority;
  createdAt: number;
  dueAt?: number;
  completedAt?: number;
};

export type TodoDraft = {
  title: string;
  content: string;
  category: TodoCategory;
  priority: TodoPriority;
  dueAt?: number;
};

