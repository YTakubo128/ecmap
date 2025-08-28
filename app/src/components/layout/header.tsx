'use client';

import { ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { buttonVariants } from '@/components/ui/button';
import { TypographyP } from '@/components/ui/typography';
import { pages } from '@/config/site';

export function Header() {
  const pathname = usePathname();
  const isTop = pathname === '/';

  const isAdminPage = Object.values(pages).some(
    (page) => page.isAdmin && pathname.startsWith(page.routePath)
  );

  return (
    <header
      className={
        isTop
          ? 'absolute top-0 z-50 w-full border-b bg-background/50 backdrop-blur'
          : 'top-0 z-50 w-full border-b bg-background/50 backdrop-blur'
      }
    >
      <div className="flex h-20 w-full items-center justify-between px-3">
        <Link href="/">
          <TypographyP className="text-lg font-bold">LATETOWN</TypographyP>
        </Link>
        <div className="flex items-center gap-10">
          <Link
            href={pages.cart.routePath}
            className={`${buttonVariants({ variant: 'default' })} rounded-full!`}
          >
            <ShoppingCart />
          </Link>
          {isAdminPage ? (
            <Link
              href={pages.itemList.routePath}
              className={buttonVariants({ variant: 'default' })}
            >
              商品一覧
            </Link>
          ) : (
            <Link
              href={pages.admin.routePath}
              className={buttonVariants({ variant: 'default' })}
            >
              管理者
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
