import { ComponentProps } from 'react';
import { cn } from './utils';

export function Checkbox({ className, ...props }: ComponentProps<'input'>) {
  return <input type="checkbox" className={cn('h-4 w-4 rounded border-slate-300 text-brand-600', className)} {...props} />;
}
