'use client';

import { useState } from 'react';
import { Button } from './Button';

export function ShareBar({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="secondary" onClick={onCopy}>
        {copied ? 'تم النسخ' : 'نسخ الرابط'}
      </Button>
      <Button variant="ghost" href={`https://wa.me/?text=${encodeURIComponent(url)}`}>
        مشاركة واتساب
      </Button>
      <Button variant="ghost" href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}`}>
        مشاركة تويتر
      </Button>
    </div>
  );
}
