import { ComponentProps } from 'react';
import { cn } from './utils';

export function Select({ className, children, ...props }: ComponentProps<'select'>) {
  return (
    <select
      className={cn(
        'rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm focus:border-brand-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200',
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}
