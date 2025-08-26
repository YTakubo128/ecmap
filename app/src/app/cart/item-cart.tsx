import { Equal, X } from 'lucide-react';
import { trpc } from '@/app/_trpc/client-api';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { TypographyP } from '@/components/ui/typography';
import type { cartItem } from './page';

type Props = {
  cartItem: cartItem;
};

export default function ItemCart({ cartItem }: Props) {
  const searchID = Number(cartItem.itemId);

  const {
    data: item,
    isLoading,
    isError,
  } = trpc.itemRouter.item.useQuery(searchID);

  console.log(item);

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

          <Button className="w-[40px] h-[40px] rounded-full bg-red-600 hover:bg-red-700">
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
}
