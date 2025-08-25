// src/components/GoogleMap.tsx

import iconCoffee from '@image/icon_coffee.png';
import {
  AdvancedMarker,
  APIProvider,
  Map,
  type MapCameraChangedEvent,
  type MapCameraProps,
} from '@vis.gl/react-google-maps';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useCallback, useState } from 'react';
import { PolarAngleAxis, PolarGrid, Radar, RadarChart } from 'recharts';
import { trpc } from '@/app/_trpc/client-api';
import type { ItemWithCategory } from '@/app/api/trpc/[trpc]/items/schema';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { TypographyP } from '@/components/ui/typography';

const INITIAL_CAMERA = {
  center: { lat: 35.68238, lng: 139.76556 },
  zoom: 4,
};

const GoogleMap = () => {
  //DB:カートに入れる周り
  const [inputPurchaseAmount, setInputPurchaseAmount] = useState(100);

  //googleMaps:宣言
  const googleMapsApiKey = process.env.NEXT_PUBLIC_GOOGLE_MAP_API_KEY;
  const path = usePathname();
  const isTop = path === '/';

  //googleMaps:カメラ制御周り
  const [cameraProps, setCameraProps] =
    useState<MapCameraProps>(INITIAL_CAMERA);
  const handleCameraChange = useCallback((ev: MapCameraChangedEvent) =>
    setCameraProps(ev.detail)
  );

  //DB:データ全件取得
  const [searchQuery] = useState('');
  const {
    data: items,
    isLoading,
    isError,
  } = trpc.itemRouter.index.useQuery({
    searchWord: searchQuery,
  });

  //チャート回りの宣言
  //TODO:後でコンポーネント化そろそろ冗長になってきた
  const chartData = [
    { name: '香り', state: 3 },
    { name: '酸み', state: 2 },
    { name: '甘み', state: 5 },
    { name: 'コク', state: 5 },
    { name: '苦み', state: 4 },
  ];
  const chartConfig = {
    state: {
      label: 'State',
      color: 'var(--chart-1)',
    },
  } satisfies ChartConfig;

  //front:DBデータ取得中のローディング
  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <TypographyP>商品データを読み込み中...</TypographyP>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="container mx-auto px-4 py-8 text-center text-red-500">
        <TypographyP>データの取得に失敗しました</TypographyP>
      </div>
    );
  }

  return (
    <div>
      {googleMapsApiKey && isTop && (
        <div className="w-dvw h-dvh">
          <APIProvider apiKey={googleMapsApiKey}>
            <Map
              {...cameraProps}
              onCameraChanged={handleCameraChange}
              mapId={'map'}
            >
              {items?.map((item: ItemWithCategory) => (
                <Dialog key={item.id}>
                  {/* Trigger */}
                  <DialogTrigger>
                    <AdvancedMarker
                      position={{
                        lat: Number(item.latitude),
                        lng: Number(item.longitude),
                      }}
                    >
                      <Image
                        src={iconCoffee}
                        width={30}
                        height={30}
                        alt="icon"
                      />
                    </AdvancedMarker>
                  </DialogTrigger>

                  {/* Contents */}
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>{item.name}</DialogTitle>
                      <DialogDescription>{item.description}</DialogDescription>
                    </DialogHeader>
                    {/*infos*/}
                    <div>
                      <Card className="mb-4">
                        <CardHeader className="items-center pb-4">
                          <CardTitle>コーヒーの特徴</CardTitle>
                          <CardDescription>
                            数値が高くなるほどクセが強いです
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="pb-0">
                          <ChartContainer
                            config={chartConfig}
                            className="mx-auto aspect-square max-h-[250px]"
                          >
                            <RadarChart data={chartData}>
                              <ChartTooltip
                                cursor={false}
                                content={<ChartTooltipContent />}
                              />
                              <PolarAngleAxis dataKey="name" domain={[0, 5]} />
                              <PolarGrid />
                              <Radar
                                dataKey="state"
                                fill="var(--color-desktop)"
                                fillOpacity={0.6}
                              />
                            </RadarChart>
                          </ChartContainer>
                        </CardContent>
                      </Card>
                      {/*set PurchaseAmounts*/}
                      <div className="flex gap-4">
                        <Input
                          type="number"
                          defaultValue={inputPurchaseAmount}
                          placeholder="購入量を指定してください"
                        />
                        <Button>カートに入れる</Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              ))}
            </Map>
          </APIProvider>
        </div>
      )}
    </div>
  );
};

export default GoogleMap;
