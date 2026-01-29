'use client';

import { useEffect, useState } from 'react';
import { Card } from '@/components/Card';
import { EmptyState } from '@/components/EmptyState';

export function OrdersContent() {
  const [orders, setOrders] = useState<{ name: string; email: string; phone: string; message: string }[]>([]);

  useEffect(() => {
    const stored = window.localStorage.getItem('طلبات');
    setOrders(stored ? JSON.parse(stored) : []);
  }, []);

  if (orders.length === 0) {
    return <EmptyState title="لا توجد طلبات" description="لن تظهر الطلبات إلا بعد إرسال نموذج الطلب." />;
  }

  return (
    <div className="space-y-4">
      {orders.map((order, index) => (
        <Card key={`${order.email}-${index}`}>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{order.name}</p>
          <p className="text-xs text-slate-500">{order.email}</p>
          <p className="text-xs text-slate-500">{order.phone}</p>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{order.message}</p>
        </Card>
      ))}
    </div>
  );
}
