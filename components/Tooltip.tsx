import { cn } from './utils';

export function Tooltip({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <span className="group relative inline-flex">
      {children}
      <span
        className={cn(
          'absolute bottom-full left-1/2 mb-2 w-max -translate-x-1/2 rounded-lg bg-slate-900 px-3 py-1 text-xs text-white opacity-0 transition group-hover:opacity-100'
        )}
        role="tooltip"
      >
        {label}
      </span>
    </span>
  );
}
