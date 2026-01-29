import { Input } from './Input';

export function PhoneInput(props: React.ComponentProps<'input'>) {
  return <Input type="tel" placeholder="+966 5xxxxxxxx" {...props} />;
}
