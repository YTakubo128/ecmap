import type { Prisma } from '@prisma/generated/client';
import { z } from 'zod';
import type { itemWithCategory } from './router';

export type ItemWithCategory = Prisma.ItemGetPayload<typeof itemWithCategory>;

/**
 * アイテム（商品）作成用のZodスキーマ
 */
export const CreateItemSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: '商品名を入力してください。' })
    .max(30, { message: '商品名は30文字以内で入力してください' }),
  description: z
    .string()
    .trim()
    .max(180, { message: '商品説明は180文字以内である必要があります。' })
    .optional(),
  price: z
    .number({
      invalid_type_error: '価格を入力してください。',
    })
    .int()
    .min(0, { message: '価格は0以上の整数である必要があります。' })
    .max(999999, { message: '価格は最大999,999円までです。' }),
  categoryId: z
    .string({
      invalid_type_error: 'カテゴリを選択してください。',
    })
    .min(1, { message: 'カテゴリを選択してください。' }),
  latitude: z.number(),
  longitude: z.number(),
  radar_aroma: z.number(),
  radar_sourness: z.number(),
  radar_sweetness: z.number(),
  radar_rich: z.number(),
  radar_bitterness: z.number(),
  image: z.string().trim().nullable().optional(),
});

export type CreateItemInput = z.infer<typeof CreateItemSchema>;

/**
 * アイテム一覧取得用のZodスキーマ
 */
export const SearchItemsSchema = z.object({
  searchWord: z.string().trim().nullable().optional(),
});

/**
 * アイテム1件のZodスキーマ
 */
export const SearchItemSchema = z.number();

/**
 * アイテム削除用ののZodスキーマ
 */
export const DeleteItemSchema = z.number();

/**
 * アイテム（商品）編集用のZodスキーマ
 */
export const EditItemSchema = z.object({
  id: z.number(),
  name: z
    .string()
    .trim()
    .min(1, { message: '商品名を入力してください。' })
    .max(30, { message: '商品名は30文字以内で入力してください' }),
  description: z
    .string()
    .trim()
    .max(180, { message: '商品説明は180文字以内である必要があります。' })
    .optional()
    .nullable(),
  price: z
    .number({
      invalid_type_error: '価格を入力してください。',
    })
    .int()
    .min(0, { message: '価格は0以上の整数である必要があります。' })
    .max(999999, { message: '価格は最大999,999円までです。' }),
  categoryId: z
    .string({
      invalid_type_error: 'カテゴリを選択してください。',
    })
    .min(1, { message: 'カテゴリを選択してください。' }),
  latitude: z.number(),
  longitude: z.number(),
  radar_aroma: z.number(),
  radar_sourness: z.number(),
  radar_sweetness: z.number(),
  radar_rich: z.number(),
  radar_bitterness: z.number(),
  image: z.string().trim().nullable().optional(),
});

export type EditItemInput = z.infer<typeof EditItemSchema>;

/**
 * カート追加用のZodスキーマ
 */
export const AddCartSchema = z.object({
  itemId: z.number(),
  amount: z.number(),
});

export type AddCartInput = z.infer<typeof AddCartSchema>;

/**
 * カート追加用のZodスキーマ
 */
export const DeleteCartSchema = z.number();
