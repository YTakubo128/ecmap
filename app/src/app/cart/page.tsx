'use client';

import { trpc } from '@/app/_trpc/client-api';
import { TypographyP } from '@/components/ui/typography';

type cartItem = {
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
      <p>カート</p>

      {items?.map((item: cartItem) => (
        <TypographyP key={item.id}>{item.amount}</TypographyP>
      ))}
    </>
  );
}
