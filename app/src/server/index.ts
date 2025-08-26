import { categoryRouter } from '@trpc/categories/router';
import { cartRouter, itemRouter } from '@trpc/items/router';
import { router } from '@/server/trpc';

export const appRouter = router({
  itemRouter: itemRouter,
  categoryRouter: categoryRouter,
  cartRouter: cartRouter,
});

export type AppRouter = typeof appRouter;
