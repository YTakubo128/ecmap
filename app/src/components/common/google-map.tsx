// src/components/GoogleMap.tsx
import React, { useEffect, useRef, useState } from 'react';
import { TypographyP } from '../ui/typography';
import { trpc } from '@/app/_trpc/client-api';
import { ItemWithCategory } from '@/app/api/trpc/[trpc]/items/schema';

// 初期化用の定数
const INITIALIZE_LAT  = 35.68238;  // 緯度
const INITIALIZE_LNG  = 139.76556; // 経度
const INITIALIZE_ZOOM = 4;        // ズームレベル

const INITIALIZE_MAP_WIDTH  = '100vw';  // 地図の幅
const INITIALIZE_MAP_HEIGHT = '100vh'; // 地図の高さ

const GoogleMap: React.FC = () => {
    const mapRef        = useRef<HTMLDivElement>(null);
    const [map, setMap] = useState<google.maps.Map | null>(null);
    const [AdvancedMarkerElement, setAdvancedMarkerElement] = useState<google.maps.MarkerLabel | null>(null);


    const [searchText, setSearchText] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const {
    data: items,
    isLoading,
    isError,
    } = trpc.itemRouter.index.useQuery({
    searchWord: searchQuery,
    });

    useEffect(() => {
        if (!mapRef.current) return;

        const initializedMap  = new google.maps.Map(mapRef.current, {
          center: { lat: INITIALIZE_LAT, lng: INITIALIZE_LNG },
          zoom: INITIALIZE_ZOOM,
          mapId: 'MAP_PRODUCTION'
        });

        setMap(initializedMap);
    }, []);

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
            <div ref={mapRef} style={{ width: INITIALIZE_MAP_WIDTH, height: INITIALIZE_MAP_HEIGHT }} />
        </div>
    )
}

export default GoogleMap;