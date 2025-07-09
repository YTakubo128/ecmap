import { XIcon } from 'lucide-react';
import type { Control, FieldValues, Path } from 'react-hook-form';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { TypographySpan } from '@/components/ui/typography';
import { cn } from '@/lib/utils';

export type SelectOption = {
  value: string;
  label: string;
};

type SelectInputProps<TFieldValues extends FieldValues> = {
  control: Control<TFieldValues>;
  name: Path<TFieldValues>;
  label: string;
  placeholder?: string;
  options: readonly SelectOption[];
  withAsterisk?: boolean;
  clearable?: boolean;
};

export function SelectInput<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  options,
  withAsterisk = false,
  clearable = false,
}: SelectInputProps<TFieldValues>) {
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
          <div className="relative flex items-center">
            <Select
              onValueChange={(value) => {
                field.onChange(value);
              }}
              value={field.value || ''}
            >
              <FormControl>
                <SelectTrigger
                  className={cn('w-full')}
                  hideArrowIcon={clearable && !!field.value}
                >
                  <SelectValue placeholder={placeholder} />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {options.map((option) => (
                  <SelectItem
                    key={option.value}
                    value={option.value}
                    onSelect={(e) => {
                      if (field.value === option.value) {
                        e.preventDefault();
                      }
                    }}
                  >
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {clearable && !!field.value && (
              <XIcon
                onClick={() => field.onChange(null)}
                className="absolute right-3 top-1/2 -translate-y-1/2 pr-0 bg-transparent hover:bg-transparent text-muted-foreground transition-colors duration-200 hover:text-foreground size-4"
              />
            )}
          </div>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
