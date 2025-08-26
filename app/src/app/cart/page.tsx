'use client';

import { trpc } from '@/app/_trpc/client-api';
import { TypographyP } from '@/components/ui/typography';
import ItemCart from './item-cart';

export type cartItem = {
  id: number;
  itemId: number;
  amount: number;
};

export default function Home() {
  //カート内アイテム全件取得
  const { data: items, isLoading, isError } = trpc.cartRouter.index.useQuery();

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

      <div className="sticky bottom-0 w-full h-[240px] bg-gray-400/50 backdrop-blur"></div>
    </>
  );
}
