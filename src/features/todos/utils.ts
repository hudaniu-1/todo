import type { Todo } from './types';

export function isCompleted(todo: Todo) {
  return Boolean(todo.completedAt);
}

export function formatDateTime(ts?: number) {
  if (!ts) return '-';
  try {
    return new Date(ts).toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '-';
  }
}

export function calcStats(todos: Todo[]) {
  const total = todos.length;
  let completed = 0;
  for (const t of todos) if (t.completedAt) completed += 1;
  const pending = total - completed;
  const rate = total === 0 ? 0 : completed / total;
  return { total, pending, completed, rate };
}

