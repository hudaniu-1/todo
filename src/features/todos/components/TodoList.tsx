import type { Todo } from '../types';
import { TodoItem } from './TodoItem';

type Props = {
  todos: Todo[];
  onToggleComplete: (id: string) => void;
  onEdit: (todo: Todo) => void;
  onRemove: (id: string) => void;
};

export function TodoList({ todos, onToggleComplete, onEdit, onRemove }: Props) {
  if (todos.length === 0) {
    return (
      <div className="rounded-xl border border-border/70 bg-bg/30 p-6 text-center text-sm text-fg/70">
        暂无任务。点击右上角“新增”开始吧。
      </div>
    );
  }

  return (
    <div className="grid gap-3">
      {todos.map((t) => (
        <TodoItem
          key={t.id}
          todo={t}
          onToggleComplete={() => onToggleComplete(t.id)}
          onEdit={() => onEdit(t)}
          onRemove={() => onRemove(t.id)}
        />
      ))}
    </div>
  );
}

