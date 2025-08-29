import { Equal, X } from 'lucide-react';
import type React from 'react';
import { toast } from 'sonner';
import { trpc } from '@/app/_trpc/client-api';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import type { CartWithItem } from '../api/trpc/[trpc]/items/router';

interface Props {
  cartItem: CartWithItem;
}

const ItemCart: React.FC<Props> = ({ cartItem }) => {
  const utils = trpc.useUtils();

  //アイテム削除
  const mutation = trpc.cartRouter.delete.useMutation({
    onSuccess: () => {
      toast.success('アイテムを削除しました');
      utils.cartRouter.index.invalidate();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleDeleteClick = () => {
    const id = cartItem.id;
    mutation.mutate(id);
  };

  return (
    <Card className="m-4">
      <CardContent className="flex gap-10 items-center place-content-between">
        <div className="flex gap-10 items-center">
          <Label className="text-3xl">{`${cartItem.item.name}`}</Label>
          <X />
          <Label className="text-3xl">{`${cartItem.amount}g`}</Label>
          <Equal />
          <Label className="text-3xl">{`\\${Math.round((cartItem.item.price / 100) * cartItem.amount)}`}</Label>
        </div>

        <Button
          className="w-[40px] h-[40px] rounded-full bg-red-600 hover:bg-red-700"
          onClick={handleDeleteClick}
        >
          <X />
        </Button>
      </CardContent>
    </Card>
  );
};

export default ItemCart;
