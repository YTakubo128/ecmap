import { Equal, X } from 'lucide-react';
import type { Dispatch, SetStateAction } from 'react';
import React from 'react';
import { toast } from 'sonner';
import { trpc } from '@/app/_trpc/client-api';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { TypographyP } from '@/components/ui/typography';
import type { cartItem } from './page';

interface Props {
  cartItem: cartItem;
}

const ItemCart: React.FC<Props> = ({ cartItem }) => {
  const {
    data: item,
    isLoading,
    isError,
  } = trpc.itemRouter.item.useQuery(cartItem.itemId);

  //合計金額計算
  let isAdded = false;
  if (item && !isAdded) {
    const itemPrice = (item.price / 100) * cartItem.amount;
    //console.log(itemPrice);
    //handleAddTotal((prev) => prev + itemPrice);
    isAdded = !isAdded;
  }

  //アイテム削除
  const mutation = trpc.cartRouter.delete.useMutation({
    onSuccess: () => {
      toast.success('アイテムを削除しました');
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleDeleteClick = () => {
    const id = cartItem.id;
    console.log(id);
    mutation.mutate(id);
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <TypographyP>商品データを読み込み中...</TypographyP>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="container mx-auto px-4 py-8 text-center text-red-500">
        <TypographyP>データの取得に失敗しました</TypographyP>
      </div>
    );
  }

  return (
    <Card className="m-4">
      {item ? (
        <CardContent className="flex gap-10 items-center place-content-between">
          <div className="flex gap-10 items-center">
            <Label className="text-3xl">{`${item.name}`}</Label>
            <X />
            <Label className="text-3xl">{`${cartItem.amount}g`}</Label>
            <Equal />
            <Label className="text-3xl">{`\\${(item.price / 100) * cartItem.amount}`}</Label>
          </div>

          <Button
            className="w-[40px] h-[40px] rounded-full bg-red-600 hover:bg-red-700"
            onClick={handleDeleteClick}
          >
            <X />
          </Button>
        </CardContent>
      ) : (
        <CardContent>
          <Label>取得できませんでした</Label>
        </CardContent>
      )}
    </Card>
  );
};

export default ItemCart;
