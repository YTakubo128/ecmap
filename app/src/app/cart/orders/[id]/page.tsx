'use client';

import Image from 'next/image';
import Link from 'next/link';
import { use } from 'react';
import { buttonVariants } from '@/components/ui/button';

export default function Home({ params }: { params: Promise<{ id: string }> }) {
  const shopId = use(params);
  return (
    <div className="w-full flex flex-col mt-[50px]">
      <p className="text-center font-black text-4xl mb-5">
        ご購入ありがとうございました
      </p>

      <Image
        src="/images/deliver.png"
        width={300}
        height={300}
        alt="配達員の画像"
        className="mx-auto"
      />

      <p className="text-center mb-20">購入ID: {shopId.id}</p>

      <Link
        href="/"
        className={`w-[200px] h-[50px] rounded-full! mx-auto ${buttonVariants({ variant: 'default' })} bg-orange-300! text-black! hover:bg-orange-400! hover:text-white!`}
      >
        トップに戻る
      </Link>
    </div>
  );
}
