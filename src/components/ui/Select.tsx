import type { SelectHTMLAttributes } from 'react';

type Props = SelectHTMLAttributes<HTMLSelectElement>;

export function Select({ className = '', children, ...props }: Props) {
  return (
    <select
      className={[
        'w-full rounded-xl border border-border/70 bg-bg/30 px-3 py-2 text-sm text-fg',
        'shadow-sm outline-none transition focus:border-border focus:shadow-glow',
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </select>
  );
}

