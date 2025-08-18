'use client';

import { images } from '@constants/image';
import type { ItemWithCategory } from '@trpc/items/schema';
import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { TypographyP } from '../ui/typography';

type ItemCardProps = {
  item: ItemWithCategory;
};

export const ItemCardAdmin = ({ item }: ItemCardProps) => {
  const image = Object.values(images).find((image) => image.key === item.image);

  return (
    <Card key={item.id} className="max-w-sm w-full h-[500px] flex flex-col">
      <CardHeader>
        <CardTitle className="text-lg font-semibold line-clamp-4 break-all whitespace-normal my-2">
          {item.id}:{item.name}
        </CardTitle>
      </CardHeader>
      {image ? (
        <div className="relative w-full h-[200px] bg-gray-100 flex items-center justify-center flex-shrink-0 overflow-hidden">
          <Image
            src={image.path}
            alt={image.alt}
            layout="fill"
            objectFit="contain"
            className="object-cover"
          />
        </div>
      ) : (
        <TypographyP className="w-full h-[200px] bg-gray-200 flex items-center justify-center text-gray-500 flex-shrink-0 overflow-hidden">
          画像なし
        </TypographyP>
      )}
      <CardContent>
        <div className="flex flex-col">
          <div className="flex justify-between items-baseline my-2">
            <TypographyP className="text-sm text-green-600 bg-green-100 rounded-md px-3">
              {item.category.name}
            </TypographyP>
            <TypographyP className="text-lg font-bold">
              {item.price.toLocaleString()}円
            </TypographyP>
          </div>
          <CardDescription className="text-sm line-clamp-10 break-all whitespace-normal">
            {item.description}
          </CardDescription>
          <Link href="">編集</Link>
          <Link href="">削除</Link>
        </div>
      </CardContent>
    </Card>
  );
};
