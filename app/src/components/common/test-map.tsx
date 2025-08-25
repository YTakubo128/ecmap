// src/components/GoogleMap.tsx

import {
  AdvancedMarker,
  APIProvider,
  Map,
  MapCameraChangedEvent,
  MapCameraProps,
} from '@vis.gl/react-google-maps';
import { usePathname } from 'next/navigation';
import { useCallback, useState } from 'react';
import { trpc } from '@/app/_trpc/client-api';
import { ItemWithCategory } from '@/app/api/trpc/[trpc]/items/schema';
import { TypographyP } from '../ui/typography';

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

  //console.log(items?.at(0)?.latitude);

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
                <AdvancedMarker
                  key={item.id}
                  position={{
                    lat: Number(item.latitude),
                    lng: Number(item.longitude),
                  }}
                />
              ))}
            </Map>
          </APIProvider>
        </div>
      )}
    </div>
  );
};

export default GoogleMap;
