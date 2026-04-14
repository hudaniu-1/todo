import { useEffect, useMemo, useState } from 'react';
import type { Todo, TodoCategory, TodoDraft, TodoPriority } from '../types';
import { Modal } from '../../../components/ui/Modal';
import { Input } from '../../../components/ui/Input';
import { Select } from '../../../components/ui/Select';
import { Button } from '../../../components/ui/Button';

type Props = {
  open: boolean;
  onClose: () => void;
  initial?: Todo | null;
  onSubmit: (draft: TodoDraft) => void;
};

const CATEGORY_OPTIONS: { value: TodoCategory; label: string }[] = [
  { value: 'work', label: '工作' },
  { value: 'study', label: '学习' },
  { value: 'review', label: '审核' },
];

const PRIORITY_OPTIONS: { value: TodoPriority; label: string }[] = [
  { value: 'high', label: '高' },
  { value: 'medium', label: '中' },
  { value: 'low', label: '低' },
];

function toLocalDatetimeValue(ts?: number) {
  if (!ts) return '';
  const d = new Date(ts);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function fromLocalDatetimeValue(value: string) {
  if (!value) return undefined;
  const ts = new Date(value).getTime();
  return Number.isFinite(ts) ? ts : undefined;
}

function twoDaysLaterDefault() {
  const ts = Date.now() + 2 * 24 * 60 * 60 * 1000;
  // 对齐到分钟，避免 datetime-local 显示秒导致体验不一致
  return Math.floor(ts / 60000) * 60000;
}

export function TodoEditorDrawer({ open, onClose, initial, onSubmit }: Props) {
  const title = initial ? '编辑任务' : '新增任务';

  const initialDraft = useMemo<TodoDraft>(() => {
    return {
      title: initial?.title ?? '',
      content: initial?.content ?? '',
      category: initial?.category ?? 'work',
      priority: initial?.priority ?? 'medium',
      dueAt: initial ? initial.dueAt : twoDaysLaterDefault(),
    };
  }, [initial]);

  const [draft, setDraft] = useState<TodoDraft>(initialDraft);

  // 当切换编辑对象/打开时重置表单
  useEffect(() => {
    if (open) setDraft(initialDraft);
  }, [open, initialDraft]);

  const canSubmit = draft.title.trim().length > 0;

  function submit() {
    if (!canSubmit) return;
    onSubmit({
      title: draft.title.trim(),
      content: draft.content.trim(),
      category: draft.category,
      priority: draft.priority,
      dueAt: draft.dueAt,
    });
    onClose();
  }

  return (
    <Modal open={open} onClose={onClose} title={title}>
      <div className="grid gap-3">
        <label className="grid gap-1">
          <div className="text-xs text-fg/70">标题</div>
          <Input
            value={draft.title}
            onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
            placeholder="例如：完成周报"
            autoFocus
          />
        </label>

        <label className="grid gap-1">
          <div className="text-xs text-fg/70">内容</div>
          <Input
            value={draft.content}
            onChange={(e) => setDraft((d) => ({ ...d, content: e.target.value }))}
            placeholder="补充说明（可选）"
          />
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="grid gap-1">
            <div className="text-xs text-fg/70">分类</div>
            <Select
              value={draft.category}
              onChange={(e) => setDraft((d) => ({ ...d, category: e.target.value as TodoCategory }))}
            >
              {CATEGORY_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </Select>
          </label>

          <label className="grid gap-1">
            <div className="text-xs text-fg/70">优先级</div>
            <Select
              value={draft.priority}
              onChange={(e) => setDraft((d) => ({ ...d, priority: e.target.value as TodoPriority }))}
            >
              {PRIORITY_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </Select>
          </label>
        </div>

        <label className="grid gap-1">
          <div className="text-xs text-fg/70">到期时间</div>
          <input
            className="w-full rounded-xl border border-border/70 bg-bg/30 px-3 py-2 text-sm text-fg shadow-sm outline-none transition focus:border-border focus:shadow-glow"
            type="datetime-local"
            value={toLocalDatetimeValue(draft.dueAt)}
            onChange={(e) => setDraft((d) => ({ ...d, dueAt: fromLocalDatetimeValue(e.target.value) }))}
          />
        </label>

        <div className="mt-1 flex items-center justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>
            取消
          </Button>
          <Button onClick={submit} disabled={!canSubmit}>
            保存
          </Button>
        </div>
      </div>
    </Modal>
  );
}

