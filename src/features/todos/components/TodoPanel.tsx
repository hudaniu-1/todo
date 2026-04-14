import { useMemo, useState } from 'react';
import type { Todo } from '../types';
import { useTodos } from '../todosContext';
import { Card } from '../../../components/ui/Card';
import { TodoEditorDrawer } from './TodoEditorDrawer';
import { TodoList } from './TodoList';
import { TodoToolbar, type Filters } from './TodoToolbar';

function matchesQuery(todo: Todo, q: string) {
  const s = q.trim().toLowerCase();
  if (!s) return true;
  return todo.title.toLowerCase().includes(s) || todo.content.toLowerCase().includes(s);
}

export function TodoPanel() {
  const { todos, addTodo, updateTodo, toggleComplete, removeTodo } = useTodos();
  const [filters, setFilters] = useState<Filters>({ q: '', category: 'all', priority: 'all' });

  const [editorOpen, setEditorOpen] = useState(false);
  const [editing, setEditing] = useState<Todo | null>(null);

  const visible = useMemo(() => {
    return todos
      .filter((t) => (filters.category === 'all' ? true : t.category === filters.category))
      .filter((t) => (filters.priority === 'all' ? true : t.priority === filters.priority))
      .filter((t) => matchesQuery(t, filters.q));
  }, [todos, filters]);

  const subtitle = useMemo(() => {
    const parts: string[] = [];
    if (filters.category !== 'all') parts.push(`分类：${filters.category}`);
    if (filters.priority !== 'all') parts.push(`优先级：${filters.priority}`);
    if (filters.q.trim()) parts.push(`关键字：“${filters.q.trim()}”`);
    return parts.length ? `${parts.join('，')}（共 ${visible.length} 条）` : '支持搜索 / 分类 / 优先级筛选';
  }, [filters, visible.length]);

  function openCreate() {
    setEditing(null);
    setEditorOpen(true);
  }

  function openEdit(todo: Todo) {
    setEditing(todo);
    setEditorOpen(true);
  }

  return (
    <Card title="待办明细" subtitle={subtitle}>
      <TodoToolbar filters={filters} onChange={setFilters} onCreate={openCreate} />

      <div className="mt-3 max-h-[55vh] overflow-auto rounded-xl border border-border/70 bg-bg/30 p-3">
        <TodoList todos={visible} onToggleComplete={toggleComplete} onEdit={openEdit} onRemove={removeTodo} />
      </div>

      <TodoEditorDrawer
        open={editorOpen}
        onClose={() => setEditorOpen(false)}
        initial={editing}
        onSubmit={(draft) => {
          if (editing) updateTodo(editing.id, draft);
          else addTodo(draft);
        }}
      />
    </Card>
  );
}

