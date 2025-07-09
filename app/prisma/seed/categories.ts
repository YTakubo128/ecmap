import type { Prisma } from '@prisma/generated/client';

export const category: Prisma.CategoryCreateManyInput[] = [
  {
    id: 1,
    name: 'ココス諸島',
    description: null,
  },
  {
    id: 2,
    name: 'サン・バルテルミー島',
    description: null,
  },
  {
    id: 3,
    name: 'グアム',
    description: null,
  },
  {
    id: 4,
    name: 'ボスニア・ヘルツェゴビナ',
    description: null,
  },
  {
    id: 5,
    name: 'ガイアナ',
    description: null,
  },
];
