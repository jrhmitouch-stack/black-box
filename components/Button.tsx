import Link from 'next/link';
import { ComponentProps } from 'react';
import { cn } from './utils';

const styles = {
  base: 'inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500',
  primary: 'bg-brand-600 text-white hover:bg-brand-700',
  secondary: 'border border-slate-300 text-slate-700 hover:border-brand-400 hover:text-brand-700 dark:border-slate-700 dark:text-slate-200',
  ghost: 'text-brand-700 hover:bg-brand-50 dark:text-brand-300 dark:hover:bg-slate-800'
};

type ButtonProps = ComponentProps<'button'> & {
  variant?: keyof typeof styles;
  href?: string;
};

export function Button({ variant = 'primary', href, className, ...props }: ButtonProps) {
  const classes = cn(styles.base, styles[variant], className);
  if (href) {
    return (
      <Link href={href} className={classes}>
        {props.children}
      </Link>
    );
  }
  return <button className={classes} {...props} />;
}
