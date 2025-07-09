import { prisma } from '@/lib/prisma';
import { publicProcedure, router } from '@/server/trpc';

export const categoryRouter = router({
  list: publicProcedure.query(async () => {
    const categories = await prisma.category.findMany();
    return categories;
  }),
});
