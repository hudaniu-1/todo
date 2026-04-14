import type { HTMLAttributes } from 'react';

type Props = HTMLAttributes<HTMLDivElement> & {
  title?: string;
  subtitle?: string;
};

export function Card({ title, subtitle, className = '', children, ...props }: Props) {
  return (
    <section
      className={`rounded-2xl border border-border/70 bg-card p-4 shadow-sm ${className}`}
      {...props}
    >
      {(title || subtitle) && (
        <header className="flex items-start justify-between gap-3">
          <div>
            {title && <div className="text-sm font-medium">{title}</div>}
            {subtitle && <div className="mt-0.5 text-xs text-fg/70">{subtitle}</div>}
          </div>
          <div className="h-6 w-6 rounded-lg bg-accent/40" aria-hidden="true" />
        </header>
      )}
      <div className={title || subtitle ? 'mt-3' : ''}>{children}</div>
    </section>
  );
}

