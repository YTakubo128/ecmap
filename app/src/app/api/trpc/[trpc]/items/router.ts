import { Prisma } from '@prisma/generated/client';
import { TRPCError } from '@trpc/server';
import { prisma } from '@/lib/prisma';
import { publicProcedure, router } from '@/server/trpc';
import { CreateItemSchema, SearchItemsSchema } from './schema';

export const itemWithCategory = Prisma.validator<Prisma.ItemDefaultArgs>()({
  include: { category: true },
});

export const itemRouter = router({
  //show item
  index: publicProcedure.input(SearchItemsSchema).query(async ({ input }) => {
    const { searchWord } = input;

    const where: Prisma.ItemWhereInput = {};
    // 検索ワードがあった時の処理
    if (searchWord) {
      where.category = {
        name: { contains: searchWord, mode: 'insensitive' },
      };
    }

    const orderBy: Prisma.ItemOrderByWithRelationInput[] = [
      { id: Prisma.SortOrder.asc },
    ];

    const items = await prisma.item.findMany({
      where: {
        deleted_at: null,
      },
      ...itemWithCategory,
      orderBy,
    });

    return items;
  }),

  //store item
  store: publicProcedure.input(CreateItemSchema).mutation(async ({ input }) => {
    try {
      const newItem = await prisma.item.create({
        data: {
          ...input,
          categoryId: Number(input.categoryId),
        },
      });
      return newItem;
    } catch {
      // その他の予期せぬエラー
      throw new TRPCError({
        code: 'INTERNAL_SERVER_ERROR',
        message:
          '予期せぬエラーが発生しました。時間をおいて再度お試しください。',
      });
    }
  }),

  //delete item
  // delete: publicProcedure.input(DeleteItem).mutation(async ({ input }) => {

  // });

  //edit item
  //edit:
});
