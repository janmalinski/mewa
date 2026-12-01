import type { ComponentProps } from 'react';

type Props = {
  type: ComponentProps<'input'>['type'];
  id: ComponentProps<'input'>['id'];
  name: ComponentProps<'input'>['name'];
  value: ComponentProps<'input'>['value'];
}

export function Input({...props}: Props) {
  return (
    <input {...props} />
  )
}
