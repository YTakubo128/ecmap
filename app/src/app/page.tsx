'use client';

import type { ItemWithCategory } from '@trpc/items/schema';
import { useState } from 'react';
import { trpc } from '@/app/_trpc/client-api';
import { ItemCard } from '@/components/common/item-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { TypographyH1, TypographyP } from '@/components/ui/typography';
import GoogleMap from '@/components/common/google-map';

export default function ItemCardsList() {
  const [searchText, setSearchText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const {
    data: items,
    isLoading,
    isError,
  } = trpc.itemRouter.index.useQuery({
    searchWord: searchQuery,
  });

  const handleSearchClick = () => {
    setSearchQuery(searchText);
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
    <div className="container mx-auto px-4 py-8">
      <TypographyH1 className="text-4xl font-bold mb-8 text-center">
        商品一覧
      </TypographyH1>

      <GoogleMap/>

      <div className="flex items-center justify-center py-4 gap-2">
        <Input
          placeholder="カテゴリー名で検索"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="max-w-sm"
        />
        <Button
          variant="default"
          onClick={handleSearchClick}
          className="cursor-pointer"
        >
          検索
        </Button>
      </div>

      {items && items.length === 0 ? (
        <TypographyP className="text-center text-gray-600">
          表示する商品情報がありません。
        </TypographyP>
      ) : (
        <div
          className="grid
          grid-cols-1
          sm:grid-cols-2
          md:grid-cols-3
          lg:grid-cols-4
          gap-6
          max-w-[1300px]
          mx-auto"
        >
          {items?.map((item: ItemWithCategory) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
