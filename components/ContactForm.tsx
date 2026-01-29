'use client';

import { useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from './Button';
import { FormField } from './FormField';
import { Input } from './Input';
import { PhoneInput } from './PhoneInput';
import { TextArea } from './TextArea';
import { ValidationMessage } from './ValidationMessage';
import { Badge } from './Badge';
import { useToast } from '@/lib/hooks';
import { Toast } from './Toast';

const schema = z.object({
  name: z.string().min(2, 'الاسم مطلوب'),
  email: z.string().email('بريد إلكتروني غير صالح'),
  phone: z.string().optional(),
  subject: z.string().min(2, 'الموضوع مطلوب'),
  message: z.string().min(10, 'الرسالة مطلوبة')
});

type FormValues = z.infer<typeof schema>;

export function ContactForm() {
  const params = useSearchParams();
  const service = params.get('service');
  const toast = useToast();

  const defaultSubject = useMemo(() => (service ? `طلب خدمة: ${service}` : ''), [service]);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      subject: defaultSubject
    }
  });

  const onSubmit = (values: FormValues) => {
    const key = 'inbox';
    const stored = window.localStorage.getItem(key);
    const list = stored ? (JSON.parse(stored) as FormValues[]) : [];
    list.unshift(values);
    window.localStorage.setItem(key, JSON.stringify(list));
    toast.push('تم إرسال رسالتك بنجاح.');
    setValue('name', '');
    setValue('email', '');
    setValue('phone', '');
    setValue('message', '');
  };

  return (
    <div className="space-y-4">
      <Toast messages={toast.messages} />
      {service && <Badge>الخدمة المختارة: {service}</Badge>}
      <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
        <FormField label="الاسم الكامل">
          <Input {...register('name')} />
          <ValidationMessage message={errors.name?.message} />
        </FormField>
        <FormField label="البريد الإلكتروني">
          <Input type="email" {...register('email')} />
          <ValidationMessage message={errors.email?.message} />
        </FormField>
        <FormField label="رقم الهاتف (اختياري)">
          <PhoneInput {...register('phone')} />
          <ValidationMessage message={errors.phone?.message} />
        </FormField>
        <FormField label="الموضوع">
          <Input {...register('subject')} defaultValue={defaultSubject} />
          <ValidationMessage message={errors.subject?.message} />
        </FormField>
        <FormField label="الرسالة">
          <TextArea {...register('message')} />
          <ValidationMessage message={errors.message?.message} />
        </FormField>
        <Button type="submit">إرسال</Button>
      </form>
    </div>
  );
}
