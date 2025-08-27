'use client';

import Link from 'next/link';
import { use } from 'react';
import { buttonVariants } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

export default function Home({ params }: { params: Promise<{ id: string }> }) {
  const shopId = use(params);
  return (
    <div>
      <Label>ご購入ありがとうございました</Label>
      <Label>購入ID: {shopId.id}</Label>

      <Link
        href="/"
        className={`${buttonVariants({ variant: 'default' })} bg-orange-300 text-black hover:bg-orange-400 hover:text-white`}
      >
        トップに戻る
      </Link>
    </div>
  );
}
