import type { InputHTMLAttributes } from 'react';

type Props = InputHTMLAttributes<HTMLInputElement>;

export function Input({ className = '', ...props }: Props) {
  return (
    <input
      className={[
        'w-full rounded-xl border border-border/70 bg-bg/30 px-3 py-2 text-sm text-fg placeholder:text-fg/40',
        'shadow-sm outline-none transition focus:border-border focus:shadow-glow',
        className,
      ].join(' ')}
      {...props}
    />
  );
}

