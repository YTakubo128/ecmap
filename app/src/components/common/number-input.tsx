import type { Control, FieldValues, Path } from 'react-hook-form';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { TypographySpan } from '@/components/ui/typography';

type NumberInputProps<TFieldValues extends FieldValues> = {
  control: Control<TFieldValues>;
  name: Path<TFieldValues>;
  label: string;
  placeholder?: string;
  withAsterisk?: boolean;
};

export function NumberInput<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  withAsterisk = false,
}: NumberInputProps<TFieldValues>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>
            {label}
            {withAsterisk && (
              <TypographySpan className="text-red-500">*</TypographySpan>
            )}
          </FormLabel>
          <FormControl>
            <Input
              type="number"
              placeholder={placeholder}
              {...field}
              onChange={(e) => {
                const value = e.target.value;
                field.onChange(value === '' ? '' : Number(value));
              }}
              value={field.value ?? ''}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
