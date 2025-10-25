import { PrismaClient } from './generated/client';
import { category } from './seed/categories';
import { items } from './seed/items';

const prisma = new PrismaClient();

async function main() {
  await prisma.category.createMany({
    data: category,
    skipDuplicates: true,
  });
  await prisma.item.createMany({
    data: items,
    skipDuplicates: true,
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
