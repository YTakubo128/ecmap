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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { TypographyP } from '@/components/ui/typography';

const INITIAL_CAMERA = {
  center: { lat: 35.68238, lng: 139.76556 },
  zoom: 4,
};

const GoogleMap = () => {
  const googleMapsApiKey = process.env.NEXT_PUBLIC_GOOGLE_MAP_API_KEY;
  const path = usePathname();
  const isTop = path === '/';

  const [searchQuery] = useState('');
  const {
    data: items,
    isLoading,
    isError,
  } = trpc.itemRouter.index.useQuery({
    searchWord: searchQuery,
  });

  //カメラ制御周り
  const [cameraProps, setCameraProps] =
    useState<MapCameraProps>(INITIAL_CAMERA);
  const handleCameraChange = useCallback((ev: MapCameraChangedEvent) =>
    setCameraProps(ev.detail)
  );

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
