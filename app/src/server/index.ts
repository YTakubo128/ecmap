import { itemRouter } from '@trpc/items/router';
import { categoryRouter } from '@trpc/categories/router';
import { router } from '@/server/trpc';

export const appRouter = router({
  itemRouter: itemRouter,
  categoryRouter: categoryRouter,
});

export type AppRouter = typeof appRouter;
