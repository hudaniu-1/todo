import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { applyThemeToDom, detectInitialTheme, setStoredTheme, type ThemeMode } from './app/theme';
import { TodosProvider } from './features/todos/todosContext';
import { StatsPanel } from './features/todos/components/StatsPanel';
import { Card } from './components/ui/Card';
import { TodoPanel } from './features/todos/components/TodoPanel';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => detectInitialTheme());

  const themeLabel = useMemo(() => (theme === 'dark' ? '深色' : '浅色'), [theme]);

  function toggleTheme() {
    const next: ThemeMode = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    applyThemeToDom(next);
    setStoredTheme(next);
  }

  return (
    <TodosProvider>
      <div className="min-h-dvh bg-bg text-fg">
      <header className="sticky top-0 z-10 border-b border-border/70 bg-bg/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-accent shadow-glow" aria-hidden="true" />
            <div>
              <div className="text-lg font-semibold tracking-tight">老牛的待办清单</div>
              <div className="text-xs text-fg/70">简洁、快速、可筛选</div>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-xl border border-border/70 bg-card px-3 py-2 text-sm text-fg/90 shadow-sm transition hover:shadow-glow"
            aria-label="切换主题"
          >
            当前：{themeLabel}（点击切换）
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="grid grid-cols-1 gap-4 md:grid-cols-12"
        >
          <section className="md:col-span-4">
            <StatsPanel />
          </section>

          <section className="md:col-span-8">
            <TodoPanel />
          </section>
        </motion.div>
      </main>
      </div>
    </TodosProvider>
  );
}

