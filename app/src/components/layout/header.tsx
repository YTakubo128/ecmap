'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { buttonVariants } from '@/components/ui/button';
import { TypographyP } from '@/components/ui/typography';
import { pages } from '@/config/site';

export function Header() {
  const pathname = usePathname();

  const isAdminPage = Object.values(pages).some(
    (page) => page.isAdmin && pathname.startsWith(page.routePath)
  );

  return (
    <header className="absolute top-0 z-50 w-full border-b bg-background/50 backdrop-blur">
      <div className="flex h-20 w-full items-center justify-between px-3">
        <TypographyP className="text-lg font-bold">LATETOWN</TypographyP>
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
    </header>
  );
}
