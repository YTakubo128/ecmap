'use client';

import { buttonVariants } from '@/components/ui/button';
import { pages } from '@/config/site';
import Link from 'next/link';

export default function AdminPage() {
  return (
    <>
      <div className="flex justify-start p-4">
        <Link
          href={pages.itemCreate.routePath}
          className={buttonVariants({ variant: 'default' })}
        >
          商品登録
        </Link>
      </div>
    </>
  );
}
