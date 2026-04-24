"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

interface LocationContextType {
  location: { lat: number; lon: number } | null;
  address: string;
  loading: boolean;
  error: string | null;
  retry: () => void;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export function LocationProvider({ children }: { children: React.ReactNode }) {
  const [location, setLocation] = useState<{ lat: number; lon: number } | null>(null);
  const [address, setAddress] = useState<string>("위치 확인 중...");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 📍 카카오 API 호출: 좌표 -> 주소 변환
  const fetchAddress = async (lat: number, lon: number) => {
    try {
      const KAKAO_KEY = process.env.NEXT_PUBLIC_KAKAO_REST_API_KEY;
      
      const response = await fetch(
        `https://dapi.kakao.com/v2/local/geo/coord2address.json?x=${lon}&y=${lat}`,
        {
          headers: {
            Authorization: `KakaoAK ${KAKAO_KEY}`,
          },
        }
      );

      if (!response.ok) throw new Error("카카오 API 응답 실패");

      const data = await response.json();

      if (data.documents && data.documents.length > 0) {
        // '구'와 '동'만 추출하여 깔끔하게 표시
        const addr = data.documents[0].address;
        
        const cityName = addr.region_1depth_name; // '서울특별시' 또는 '경기도'
        const guName = addr.region_2depth_name;   // '중구' 또는 '수원시 팔달구'
        const dongName = addr.region_3depth_name; // '명동'

        // 전체 주소를 다 보여주고 싶다면 이렇게 조합하세요.
        setAddress(`${cityName} ${guName} ${dongName}`);
      } else {
        setAddress("주소 미발견 지역");
      }
    } catch (err) {
      console.error("Address fetch error:", err);
      setAddress("주소 변환 실패");
    }
  };

  const getLocation = useCallback(() => {
    setLoading(true);
    setError(null);

    if (!navigator.geolocation) {
      setError("NOT_SUPPORTED");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setLocation({ lat: latitude, lon: longitude });
        fetchAddress(latitude, longitude); // 좌표 받자마자 주소 요청
        setLoading(false);
      },
      (err) => {
        setError("PERMISSION_DENIED");
        setAddress("위치 권한을 허용해주세요");
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }, []);

  useEffect(() => {
    getLocation();
  }, [getLocation]);

  return (
    <LocationContext.Provider value={{ location, address, loading, error, retry: getLocation }}>
      {children}
    </LocationContext.Provider>
  );
}

export const useLocation = () => {
  const context = useContext(LocationContext);
  if (!context) throw new Error("useLocation must be used within LocationProvider");
  return context;
};