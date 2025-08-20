'use client';

import { use } from 'react';
import { ItemEditForm } from '@/components/common/edit';
import { TypographyP } from '@/components/ui/typography';

export default function Home({ params }: { params: Promise<{ id: number }> }) {
  const editId = use(params);
  return (
    <>
      <div className="mx-auto w-full max-w-sm mb-2 mt-15">
        <TypographyP className="text-center text-2xl ">商品編集</TypographyP>
      </div>
      <ItemEditForm editId={editId.id} />
    </>
  );
}
