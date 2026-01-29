'use client';

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from './Button';
import { FormField } from './FormField';
import { Input } from './Input';
import { PhoneInput } from './PhoneInput';
import { TextArea } from './TextArea';
import { ValidationMessage } from './ValidationMessage';
import { useToast } from '@/lib/hooks';
import { Toast } from './Toast';

const schema = z.object({
  name: z.string().min(2, 'الاسم مطلوب'),
  email: z.string().email('بريد إلكتروني غير صالح'),
  phone: z.string().min(8, 'رقم الهاتف غير صالح'),
  message: z.string().min(10, 'الرسالة مطلوبة')
});

type FormValues = z.infer<typeof schema>;

export function OrderForm({ product }: { product: string }) {
  const toast = useToast();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<FormValues>({
    resolver: zodResolver(schema)
  });

  const onSubmit = (values: FormValues) => {
    const key = 'طلبات';
    const stored = window.localStorage.getItem(key);
    const list = stored ? (JSON.parse(stored) as FormValues[]) : [];
    list.unshift({ ...values, message: `${values.message} (المنتج: ${product})` });
    window.localStorage.setItem(key, JSON.stringify(list));
    toast.push('تم إرسال طلبك بنجاح.');
    reset();
  };

  return (
    <div className="space-y-4">
      <Toast messages={toast.messages} />
      <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
        <FormField label="الاسم الكامل">
          <Input {...register('name')} />
          <ValidationMessage message={errors.name?.message} />
        </FormField>
        <FormField label="البريد الإلكتروني">
          <Input type="email" {...register('email')} />
          <ValidationMessage message={errors.email?.message} />
        </FormField>
        <FormField label="رقم الهاتف">
          <PhoneInput {...register('phone')} />
          <ValidationMessage message={errors.phone?.message} />
        </FormField>
        <FormField label="الرسالة">
          <TextArea {...register('message')} />
          <ValidationMessage message={errors.message?.message} />
        </FormField>
        <Button type="submit">إرسال الطلب</Button>
      </form>
    </div>
  );
}
