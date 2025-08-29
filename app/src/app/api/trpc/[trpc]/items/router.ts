import { Prisma } from '@prisma/generated/client';
import { TRPCError } from '@trpc/server';
import { prisma } from '@/lib/prisma';
import { publicProcedure, router } from '@/server/trpc';
import {
  AddCartSchema,
  CreateItemSchema,
  DeleteCartSchema,
  DeleteItemSchema,
  EditItemSchema,
  SearchItemSchema,
  SearchItemsSchema,
} from './schema';

export const itemWithCategory = Prisma.validator<Prisma.ItemDefaultArgs>()({
  include: { category: true },
});

export const itemRouter = router({
  //get all items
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

    //console.log(items);

    return items;
  }),

  //get one item
  item: publicProcedure.input(SearchItemSchema).query(async ({ input }) => {
    try {
      const searchId = input;
      //console.log(input);

      const item = await prisma.item.findUnique({
        where: {
          id: Number(searchId),
        },
      });

      if (!item) {
        return null;
      }

      const updateItem = {
        ...item,
        categoryId: item.categoryId.toString(),
        latitude: Number(item.latitude),
        longitude: Number(item.longitude),
      };

      return updateItem;
    } catch {}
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
  delete: publicProcedure
    .input(DeleteItemSchema)
    .mutation(async ({ input }) => {
      try {
        const id = input;
        const dateDelete = new Date();

        // prismaに送信
        const deleteItem = await prisma.item.update({
          where: {
            id: id,
          },
          data: {
            deleted_at: dateDelete,
          },
        });
        return deleteItem;
      } catch {
        // その他の予期せぬエラー
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message:
            '予期せぬエラーが発生しました。時間をおいて再度お試しください。',
        });
      }
    }),

  //edit item
  edit: publicProcedure.input(EditItemSchema).mutation(async ({ input }) => {
    try {
      const editItem = await prisma.item.update({
        where: {
          id: input.id,
        },
        data: {
          name: input.name,
          description: input.description,
          price: input.price,
          categoryId: parseInt(input.categoryId),
          latitude: input.latitude,
          longitude: input.longitude,
          image: input.image,
        },
      });
      return editItem;
    } catch {}
  }),
});

//カートの処理
export const cartRouter = router({
  //get all cart items
  index: publicProcedure.query(async () => {
    const cartItems = await prisma.cart.findMany({
      where: {
        deleted_at: null,
      },
      include: {
        item: {
          select: {
            name: true,
            price: true,
          },
        },
      },
    });

    return cartItems;
  }),

  //add cart
  add: publicProcedure.input(AddCartSchema).mutation(async ({ input }) => {
    try {
      const addCart = await prisma.cart.create({
        data: {
          ...input,
        },
      });

      return addCart;
    } catch {
      // その他の予期せぬエラー
      throw new TRPCError({
        code: 'INTERNAL_SERVER_ERROR',
        message:
          '予期せぬエラーが発生しました。時間をおいて再度お試しください。',
      });
    }
  }),

  //delete from cart
  delete: publicProcedure
    .input(DeleteCartSchema)
    .mutation(async ({ input }) => {
      try {
        const id = input;
        const dateDelete = new Date();

        // prismaに送信
        const deleteItem = await prisma.cart.update({
          where: {
            id: id,
          },
          data: {
            deleted_at: dateDelete,
          },
        });

        return deleteItem;
      } catch {
        // その他の予期せぬエラー
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message:
            '予期せぬエラーが発生しました。時間をおいて再度お試しください。',
        });
      }
    }),

  //order items
  order: publicProcedure.mutation(async () => {
    try {
      const dateDelete = new Date();

      const orderItems = await prisma.cart.updateMany({
        where: {
          deleted_at: null,
        },
        data: {
          deleted_at: dateDelete,
        },
      });
      return orderItems;
    } catch {
      // その他の予期せぬエラー
      throw new TRPCError({
        code: 'INTERNAL_SERVER_ERROR',
        message:
          '予期せぬエラーが発生しました。時間をおいて再度お試しください。',
      });
    }
  }),
});

export type CartWithItem = Prisma.PromiseReturnType<
  typeof cartRouter.index
>[number];
