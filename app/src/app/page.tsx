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
    <div className="container w-dvh">
      <GoogleMap/>   
    </div>
  );
}
