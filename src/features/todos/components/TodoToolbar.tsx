import type { TodoCategory, TodoPriority } from '../types';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Select } from '../../../components/ui/Select';

export type Filters = {
  q: string;
  category: TodoCategory | 'all';
  priority: TodoPriority | 'all';
};

type Props = {
  filters: Filters;
  onChange: (next: Filters) => void;
  onCreate: () => void;
};

export function TodoToolbar({ filters, onChange, onCreate }: Props) {
  return (
    <div className="grid gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex-1 min-w-[200px]">
          <Input
            value={filters.q}
            onChange={(e) => onChange({ ...filters, q: e.target.value })}
            placeholder="搜索标题 / 内容"
          />
        </div>
        <Button onClick={onCreate}>新增</Button>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <Select
          value={filters.category}
          onChange={(e) => onChange({ ...filters, category: e.target.value as Filters['category'] })}
        >
          <option value="all">全部分类</option>
          <option value="work">工作</option>
          <option value="study">学习</option>
          <option value="review">审核</option>
        </Select>

        <Select
          value={filters.priority}
          onChange={(e) => onChange({ ...filters, priority: e.target.value as Filters['priority'] })}
        >
          <option value="all">全部优先级</option>
          <option value="high">高</option>
          <option value="medium">中</option>
          <option value="low">低</option>
        </Select>

        <Button
          variant="ghost"
          onClick={() => onChange({ q: '', category: 'all', priority: 'all' })}
          className="w-full"
        >
          清除筛选
        </Button>
      </div>
    </div>
  );
}

