import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { trpc } from '@/app/_trpc/client-api';
import {
  type AddCartInput,
  AddCartSchema,
  type ItemWithCategory,
} from '@/app/api/trpc/[trpc]/items/schema';
import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { NumberInput } from './number-input';

type Props = {
  item: ItemWithCategory;
};

export default function FormAddCart({ item }: Props) {
  //DB:カートに入れる周り
  const form = useForm<AddCartInput>({
    resolver: zodResolver(AddCartSchema),
    defaultValues: {
      itemId: item.id,
      amount: 100,
    },
  });

  //API送信
  const mutation = trpc.cartRouter.add.useMutation({
    onSuccess: () => {
      toast.success(`${item.name}をカートに登録しました`);
      form.reset();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleAddCartClick = (data: AddCartInput) => {
    mutation.mutate(data);
  };
  return (
    <div className="flex w-full">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleAddCartClick)}
          className="flex w-full items-end gap-5"
        >
          <NumberInput
            control={form.control}
            name="amount"
            label="購入する(g)"
            placeholder="購入量を指定してください"
            withAsterisk
          />
          <Button
            type="submit"
            className="bg-orange-300 text-black hover:bg-orange-400 hover:text-white"
          >
            カートに入れる
          </Button>
        </form>
      </Form>
    </div>
  );
}
