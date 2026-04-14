import { useMemo } from 'react';
import { Card } from '../../../components/ui/Card';
import { useTodos } from '../todosContext';
import { calcStats } from '../utils';

function percent(rate: number) {
  return `${Math.round(rate * 100)}%`;
}

export function StatsPanel() {
  const { todos } = useTodos();
  const stats = useMemo(() => calcStats(todos), [todos]);

  return (
    <Card title="统计数据" subtitle="总任务数 / 待完成 / 已完成 / 完成率">
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-border/70 bg-bg/30 p-3">
          <div className="text-xs text-fg/70">总任务数</div>
          <div className="mt-1 text-2xl font-semibold">{stats.total}</div>
        </div>
        <div className="rounded-xl border border-border/70 bg-bg/30 p-3">
          <div className="text-xs text-fg/70">待完成</div>
          <div className="mt-1 text-2xl font-semibold">{stats.pending}</div>
        </div>
        <div className="rounded-xl border border-border/70 bg-bg/30 p-3">
          <div className="text-xs text-fg/70">已完成</div>
          <div className="mt-1 text-2xl font-semibold">{stats.completed}</div>
        </div>
        <div className="rounded-xl border border-border/70 bg-bg/30 p-3">
          <div className="text-xs text-fg/70">完成率</div>
          <div className="mt-1 text-2xl font-semibold">{percent(stats.rate)}</div>
        </div>
      </div>

      <div className="mt-4">
        <div className="h-2 overflow-hidden rounded-full border border-border/70 bg-bg/30">
          <div className="h-full bg-accent" style={{ width: percent(stats.rate) }} />
        </div>
      </div>
    </Card>
  );
}

