import Link from 'next/link';

export function DisclaimerBanner() {
  return (
    <div className="bg-brand-50 py-2 text-center text-xs text-brand-700 dark:bg-slate-800 dark:text-brand-200">
      المحتوى لأغراض معلوماتية ولا يُعد استشارة قانونية ملزمة.{' '}
      <Link href="/legal/terms" className="underline">
        اطلع على الشروط
      </Link>
    </div>
  );
}
