import type { Control, FieldValues, Path } from 'react-hook-form';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { TypographySpan } from '@/components/ui/typography';

type TextAreaInputProps<TFieldValues extends FieldValues> = {
  control: Control<TFieldValues>;
  name: Path<TFieldValues>;
  label: string;
  placeholder?: string;
  withAsterisk?: boolean;
};

export function TextAreaInput<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  withAsterisk = false,
}: TextAreaInputProps<TFieldValues>) {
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
            <Textarea placeholder={placeholder} {...field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
