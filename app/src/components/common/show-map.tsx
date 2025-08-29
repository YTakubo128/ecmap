// src/components/GoogleMap.tsx

import iconPin from '@image/icon_pin.png';
import {
  AdvancedMarker,
  APIProvider,
  type MapCameraChangedEvent,
  type MapCameraProps,
  Map as Maps,
} from '@vis.gl/react-google-maps';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useCallback, useState } from 'react';
import { trpc } from '@/app/_trpc/client-api';
import type { ItemWithCategory } from '@/app/api/trpc/[trpc]/items/schema';
import CoffeeChart from '@/components/common/coffee-chart';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { TypographyP } from '@/components/ui/typography';
import FormAddCart from './form-add-cart';

const INITIAL_CAMERA = {
  center: { lat: 35.68238, lng: 139.76556 },
  zoom: 4,
};

const GoogleMap = () => {
  //googleMaps:宣言
  const googleMapsApiKey = process.env.NEXT_PUBLIC_GOOGLE_MAP_API_KEY;
  const path = usePathname();
  const isTop = path === '/';

  //googleMaps:カメラ制御周り
  const [cameraProps, setCameraProps] =
    useState<MapCameraProps>(INITIAL_CAMERA);
  const handleCameraChange = useCallback(
    (ev: MapCameraChangedEvent) => setCameraProps(ev.detail),
    []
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
            <Maps
              {...cameraProps}
              onCameraChanged={handleCameraChange}
              mapId={'map'}
              disableDefaultUI={true}
              backgroundColor={'7b5544'}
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
                        src={iconPin}
                        width={50}
                        height={74.2}
                        alt="icon"
                      />
                    </AdvancedMarker>
                  </DialogTrigger>

                  {/* Contents */}
                  <DialogContent className="">
                    <DialogHeader>
                      <DialogTitle className="font-black text-4xl">
                        {item.name}
                      </DialogTitle>
                      <DialogDescription>{item.description}</DialogDescription>
                    </DialogHeader>
                    {/*infos*/}
                    <div>
                      <CoffeeChart
                        radarAroma={item.radar_aroma}
                        radarSourness={item.radar_sourness}
                        radarSweetness={item.radar_sweetness}
                        radarRich={item.radar_rich}
                        radarBitterness={item.radar_bitterness}
                        className="mb-4"
                      />

                      <Label className="mb-0">価格</Label>
                      <div className="flex items-center gap-4 mb-0">
                        <Label className="text-4xl">\{item.price}</Label>
                        <Label className="text-xl text-gray-400">
                          (100gあたり)
                        </Label>
                      </div>
                    </div>
                    <FormAddCart item={item} />
                  </DialogContent>
                </Dialog>
              ))}
            </Maps>
          </APIProvider>
        </div>
      )}
    </div>
  );
};

export default GoogleMap;
