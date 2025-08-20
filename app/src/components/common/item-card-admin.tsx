'use client';

import { images } from '@constants/image';
import type { ItemWithCategory } from '@trpc/items/schema';
import Image from 'next/image';
import Link from 'next/link';
import { toast } from 'sonner';
import { trpc } from '@/app/_trpc/client-api';
import { Button, buttonVariants } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { pages } from '@/config/site';
import { TypographyP } from '../ui/typography';

type ItemCardProps = {
  item: ItemWithCategory;
};

export const ItemCardAdmin = ({ item }: ItemCardProps) => {
  const mutation = trpc.itemRouter.delete.useMutation({
    onSuccess: () => {
      toast.success('アイテムを削除しました');
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
  //削除ボタン処理
  const handleDeleteClick = () => {
    const id = item.id;
    mutation.mutate(id);
  };

  //編集ボタン処理　TODO:そのうちモーダルにする
  // const handleEditClick = () => {
  //   console.log('handleEditClick');
  // };

  const image = Object.values(images).find((image) => image.key === item.image);

  return (
    <Card
      key={item.id}
      className="max-w-sm w-full h-[500px] grid content-between"
    >
      <div className="">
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
          </div>
        </CardContent>
      </div>
      <div className="flex flex-col px-6 mb-10">
        <Link
          className={`${buttonVariants({ variant: 'default' })} ${'mb-3'}`}
          href={`${pages.itemEdit.routePath}/${item.id}`}
        >
          編集
        </Link>
        <Button onClick={handleDeleteClick}>削除</Button>
      </div>
    </Card>
  );
};
