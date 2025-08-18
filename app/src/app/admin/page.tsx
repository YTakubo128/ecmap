'use client';

import Link from 'next/link';
import { AdminItemCardsList } from '@/components/common/item-card-list-admin';
import { buttonVariants } from '@/components/ui/button';
import { pages } from '@/config/site';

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
        <AdminItemCardsList />
      </div>
    </>
  );
}
