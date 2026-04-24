"use client";

import { useEffect, useRef } from "react";

export default function KakaoMap({ lat, lon }: { lat: number; lon: number }) {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { kakao } = window as any;
    
    // layout.tsx에서 로드된 kakao 객체가 있는지 확인
    if (kakao && kakao.maps) {
      kakao.maps.load(() => {
        if (!mapRef.current) return;
        
        // 지도 생성 시 에러 방지를 위해 기존 내용 삭제
        mapRef.current.innerHTML = ""; 

        const options = {
          center: new kakao.maps.LatLng(lat, lon),
          level: 3,
        };
        const map = new kakao.maps.Map(mapRef.current, options);
        
        // 마커 표시
        const marker = new kakao.maps.Marker({
          position: new kakao.maps.LatLng(lat, lon),
        });
        marker.setMap(map);
      });
    }
  }, [lat, lon]);

  return <div ref={mapRef} className="w-full h-full min-h-[240px] bg-gray-100" />;
}