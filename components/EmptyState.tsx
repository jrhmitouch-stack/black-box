import { Button } from './Button';

export function EmptyState({ title, description, action }: { title: string; description: string; action?: { label: string; href: string } }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center dark:border-slate-700 dark:bg-slate-900">
      <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{title}</h3>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{description}</p>
      {action && (
        <div className="mt-4 flex justify-center">
          <Button href={action.href} variant="secondary">
            {action.label}
          </Button>
        </div>
      )}
    </div>
  );
}
