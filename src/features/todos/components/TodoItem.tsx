import type { Todo } from '../types';
import { Button } from '../../../components/ui/Button';
import { formatDateTime } from '../utils';

type Props = {
  todo: Todo;
  onToggleComplete: () => void;
  onEdit: () => void;
  onRemove: () => void;
};

function categoryLabel(v: Todo['category']) {
  if (v === 'work') return '工作';
  if (v === 'study') return '学习';
  return '审核';
}

function priorityLabel(v: Todo['priority']) {
  if (v === 'high') return '高';
  if (v === 'medium') return '中';
  return '低';
}

export function TodoItem({ todo, onToggleComplete, onEdit, onRemove }: Props) {
  const done = Boolean(todo.completedAt);
  return (
    <div className="rounded-2xl border border-border/70 bg-card p-3 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <div className={`text-sm font-semibold tracking-tight ${done ? 'line-through text-fg/50' : ''}`}>
              {todo.title}
            </div>
            <span className="rounded-lg border border-border/70 bg-bg/30 px-2 py-0.5 text-xs text-fg/80">
              {categoryLabel(todo.category)}
            </span>
            <span className="rounded-lg border border-border/70 bg-bg/30 px-2 py-0.5 text-xs text-fg/80">
              优先级：{priorityLabel(todo.priority)}
            </span>
          </div>
          {todo.content ? <div className="mt-1 text-sm text-fg/70">{todo.content}</div> : null}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Button variant="ghost" onClick={onToggleComplete}>
            {done ? '设为未完成' : '完成'}
          </Button>
          <Button variant="ghost" onClick={onEdit}>
            编辑
          </Button>
          <Button variant="ghost" onClick={onRemove}>
            删除
          </Button>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-2 text-xs text-fg/70 sm:grid-cols-3">
        <div className="rounded-xl border border-border/70 bg-bg/30 px-3 py-2">
          创建时间：<span className="text-fg/85">{formatDateTime(todo.createdAt)}</span>
        </div>
        <div className="rounded-xl border border-border/70 bg-bg/30 px-3 py-2">
          到期时间：<span className="text-fg/85">{formatDateTime(todo.dueAt)}</span>
        </div>
        <div className="rounded-xl border border-border/70 bg-bg/30 px-3 py-2">
          完成时间：<span className="text-fg/85">{formatDateTime(todo.completedAt)}</span>
        </div>
      </div>
    </div>
  );
}

