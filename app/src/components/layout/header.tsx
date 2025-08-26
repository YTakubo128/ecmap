'use client';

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
        <Link href={pages.cart.routerPath}>
          カート
          {/* <Image
            src="/images/icon_cart.png"
            width={75}
            height={66}
            alt="cart"
          /> */}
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
    </header>
  );
}
