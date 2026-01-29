export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[\s_]+/g, '-')
    .replace(/[^\w\u0600-\u06FF-]+/g, '')
    .replace(/--+/g, '-');
}

export function getReadingTime(text: string) {
  const words = text.trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} دقيقة قراءة`;
}

export type TocItem = { id: string; title: string; level: number };

export function getTableOfContents(source: string): TocItem[] {
  const lines = source.split('\n');
  return lines
    .filter((line) => /^#{2,3}\s/.test(line))
    .map((line) => {
      const level = line.startsWith('###') ? 3 : 2;
      const title = line.replace(/^#{2,3}\s/, '').trim();
      return { id: slugify(title), title, level };
    });
}

export function highlightText(text: string, query: string) {
  if (!query) return text;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  return text.replace(regex, '<mark class="bg-brand-100 text-brand-900 px-1 rounded">$1</mark>');
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat('ar-SA', {
    dateStyle: 'medium'
  }).format(new Date(date));
}
