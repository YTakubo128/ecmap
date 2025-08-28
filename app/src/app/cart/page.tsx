'use client';

import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { v4 as uuidv4 } from 'uuid';
import { trpc } from '@/app/_trpc/client-api';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { TypographyP } from '@/components/ui/typography';
import { pages } from '@/config/site';
import ItemCart from './item-cart';

export type cartItem = {
  id: number;
  itemId: number;
  amount: number;
};

const Home: React.FC = () => {
  //カート内アイテム全件取得
  const {
    data: items = [],
    isLoading,
    isError,
  } = trpc.cartRouter.index.useQuery();

  console.log(items);

  const total = items.reduce(
    (previoustotal, item) =>
      previoustotal + (item.item.price / 100) * item.amount,
    0
  );

  //小数まるめ
  const totalAmount = Math.round(total);

  //購入処理
  const router = useRouter();
  const mutation = trpc.cartRouter.order.useMutation({
    onSuccess: () => {
      toast.success('購入完了!');
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleConfirmClick = () => {
    const uniqueId = uuidv4();

    mutation.mutate();
    router.push(`${pages.confirm.routePath}/${uniqueId}`);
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
    <>
      {items?.map((item: cartItem) => (
        <ItemCart key={item.id} cartItem={item} />
      ))}

      <div className="sticky bottom-0 w-full h-[240px] p-20 bg-gray-400/50 backdrop-blur flex items-center place-content-between">
        <div className="flex gap-10">
          <Label className="text-3xl">合計金額</Label>
          <Label className="text-5xl">\{totalAmount}</Label>
        </div>
        <Button
          size="lg"
          className="w-[200px] h-[50px] rounded-full! bg-orange-300 text-black hover:bg-orange-400 hover:text-white"
          onClick={handleConfirmClick}
        >
          購入を確定する
        </Button>
      </div>
    </>
  );
};

export default Home;
