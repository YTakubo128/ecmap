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
import { trpc } from '@/app/_trpc/client-api';
import type { ItemWithCategory } from '@/app/api/trpc/[trpc]/items/schema';
import CoffeeChart from '@/components/common/coffee-chart';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { TypographyP } from '@/components/ui/typography';

const INITIAL_CAMERA = {
  center: { lat: 35.68238, lng: 139.76556 },
  zoom: 4,
};

const GoogleMap = () => {
  //DB:カートに入れる周り
  const [inputPurchaseAmount] = useState(100);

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
                  <DialogContent className="sm:max-w-[75%]">
                    <div className="flex gap-10 mx-auto">
                      <div className="relative h-full w-auto border-r-4">
                        <Image
                          src={`/images/${item.image}`}
                          width={3000}
                          height={3000}
                          alt="サムネ"
                          className="object-cover h-full w-auto"
                        />
                      </div>
                      <div>
                        <DialogHeader>
                          <DialogTitle className="font-black text-4xl">
                            {item.name}
                          </DialogTitle>
                          <DialogDescription>
                            {item.description}
                          </DialogDescription>
                        </DialogHeader>
                        {/*infos*/}
                        <div>
                          <CoffeeChart
                            radarAroma={item.radar_aroma}
                            radarSourness={item.radar_sourness}
                            radarSweetness={item.radar_sweetness}
                            radarRich={item.radar_rich}
                            radarBitterness={item.radar_bitterness}
                          />

                          <Label className="mb-0">価格</Label>
                          <div className="flex items-center gap-4 mb-0">
                            <Label className="text-4xl">\{item.price}</Label>
                            <Label className="text-xl text-gray-400">
                              (100gあたり)
                            </Label>
                          </div>

                          {/*set PurchaseAmounts*/}
                          <Label className="mb-0">購入する(g)</Label>
                          <div className="flex gap-4">
                            <Input
                              type="number"
                              defaultValue={inputPurchaseAmount}
                              placeholder="購入量を指定してください(g)"
                            />
                            <Button className="bg-orange-300 text-black hover:bg-orange-400 hover:text-white">
                              カートに入れる
                            </Button>
                          </div>
                        </div>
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
