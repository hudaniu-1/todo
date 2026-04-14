import type { ButtonHTMLAttributes } from 'react';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'solid' | 'ghost';
};

export function Button({ variant = 'solid', className = '', ...props }: Props) {
  const base =
    'inline-flex items-center justify-center rounded-xl px-3 py-2 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-white/15 disabled:opacity-50 disabled:cursor-not-allowed';

  const styles =
    variant === 'solid'
      ? 'bg-accent text-white shadow-glow hover:opacity-95'
      : 'border border-border/70 bg-card text-fg/90 hover:shadow-glow';

  return <button className={`${base} ${styles} ${className}`} {...props} />;
}

