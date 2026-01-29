import { Button } from './Button';

export function CTASection({ title, description, actionLabel, actionHref }: { title: string; description: string; actionLabel: string; actionHref: string }) {
  return (
    <div className="rounded-2xl bg-brand-600 p-8 text-white shadow-soft">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-2xl font-semibold">{title}</h3>
          <p className="mt-2 text-sm text-brand-100">{description}</p>
        </div>
        <Button href={actionHref} variant="secondary" className="bg-white text-brand-700 hover:text-brand-800">
          {actionLabel}
        </Button>
      </div>
    </div>
  );
}
