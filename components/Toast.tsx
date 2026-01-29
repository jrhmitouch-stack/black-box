'use client';

export function Toast({ messages }: { messages: { id: number; text: string }[] }) {
  return (
    <div className="fixed bottom-6 left-6 z-50 space-y-3">
      {messages.map((message) => (
        <div
          key={message.id}
          className="rounded-xl bg-slate-900 px-4 py-3 text-sm text-white shadow-soft"
        >
          {message.text}
        </div>
      ))}
    </div>
  );
}
