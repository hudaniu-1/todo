import type { Todo } from './types';

const TODOS_KEY = 'todos:v1';

export function loadTodos(): Todo[] {
  try {
    const raw = localStorage.getItem(TODOS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed as Todo[];
  } catch {
    return [];
  }
}

export function saveTodos(next: Todo[]) {
  try {
    localStorage.setItem(TODOS_KEY, JSON.stringify(next));
  } catch {
    // 忽略写入失败（隐私模式等场景）
  }
}

