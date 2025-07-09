import { PrismaClient } from './generated/client';
import { category } from './seed/categories';

const prisma = new PrismaClient();

async function main() {
  await prisma.category.createMany({
    data: category,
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
