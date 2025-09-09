'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { type CreateItemInput, CreateItemSchema } from '@trpc/items/schema';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { trpc } from '@/app/_trpc/client-api';
import { NumberInput } from '@/components/common/number-input';
import { SelectInput } from '@/components/common/select-input';
import { TextAreaInput } from '@/components/common/text-area-input';
import { TextInput } from '@/components/common/text-input';
import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { convertImagesToSelectOptions, images } from '@/constants/image';

export function ItemCreateForm() {
  const form = useForm<CreateItemInput>({
    resolver: zodResolver(CreateItemSchema),
    defaultValues: {
      name: '',
      description: '',
      price: 0,
      categoryId: '',
      latitude: 0,
      longitude: 0,
      image: null,
    },
  });
  const imageSelectOptions = convertImagesToSelectOptions();
  const selectedImageKey = form.watch('image');
  const image = Object.values(images).find(
    (image) => image.key === selectedImageKey
  );

  const router = useRouter();

  const { data: categories } = trpc.categoryRouter.list.useQuery();

  //API送信
  const mutation = trpc.itemRouter.store.useMutation({
    onSuccess: () => {
      toast.success('商品を登録しました');
      form.reset();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  //API実行
  const handleSubmit = (data: CreateItemInput) => {
    mutation.mutate(data);
  };

  const categoryOptions =
    categories?.map((category) => ({
      label: category.name,
      value: String(category.id),
    })) || [];

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className="grid w-full max-w-sm mx-auto items-center gap-4 mt-10"
      >
        <TextInput
          control={form.control}
          name="name"
          label="商品名"
          placeholder="商品名"
          withAsterisk
        />

        <TextAreaInput
          control={form.control}
          name="description"
          label="商品説明"
          placeholder="商品の説明"
        />

        <NumberInput
          control={form.control}
          name="price"
          label="価格"
          placeholder="価格"
          withAsterisk
        />

        <SelectInput
          control={form.control}
          name="categoryId"
          label="カテゴリ"
          placeholder="カテゴリを選択"
          options={categoryOptions}
          withAsterisk
          clearable
        />

        <NumberInput
          control={form.control}
          name="latitude"
          label="緯度"
          placeholder="緯度"
          withAsterisk
        />

        <NumberInput
          control={form.control}
          name="longitude"
          label="緯度"
          placeholder="緯度"
          withAsterisk
        />

        <SelectInput
          control={form.control}
          name="image"
          label="画像"
          placeholder="画像を選択"
          options={imageSelectOptions}
          clearable
        />
        {image && (
          <div className="relative w-full h-[200px] bg-gray-100 flex items-center justify-center flex-shrink-0 overflow-hidden">
            <Image
              src={image.path}
              alt={image.alt}
              layout="fill"
              objectFit="contain"
              className="object-cover"
            />
          </div>
        )}

        <div className="flex items-center space-x-25 mt-4 justify-center">
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() => router.back()}
            className="cursor-pointer"
          >
            戻る
          </Button>
          <Button type="submit" size="lg" className="cursor-pointer">
            登録
          </Button>
        </div>
      </form>
    </Form>
  );
}
