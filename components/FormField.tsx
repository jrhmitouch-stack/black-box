import { cn } from './utils';

export function FormField({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={cn('flex flex-col gap-2 text-sm font-medium text-slate-700 dark:text-slate-200', className)}>
      <span>{label}</span>
      {children}
    </label>
  );
}
