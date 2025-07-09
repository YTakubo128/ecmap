'use client';

import { TypographyP } from '@/components/ui/typography';
import { ItemCreateForm } from './form';

export default function Home() {
  return (
    <>
      <div className="mx-auto w-full max-w-sm mb-2 mt-15">
        <TypographyP className="text-2xl ml-[-150px]">商品新規登録</TypographyP>
      </div>
      <ItemCreateForm />
    </>
  );
}
