"use client";

import { useEffect, useState, useCallback } from "react";
import { useLocation } from "@/context/LocationContext";
import { getAirQuality, getWeather } from "@/lib/api";
import Header from "@/components/Header";
import WeatherCard from "@/components/WeatherCard";
import AirQualityCard from "@/components/AirQualityCard";
import { MapPin, Loader2, ChevronRight, AlertCircle, Utensils, Bus } from "lucide-react";
import KakaoMap from "@/components/KakaoMap";

export default function Home() {
  const { address, loading, location } = useLocation();
  const [airData, setAirData] = useState<any>(null);
  const [weatherData, setWeatherData] = useState<any>(null);
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [hasFetched, setHasFetched] = useState(false);

  const fetchAllData = useCallback(async (addr: string, lat: number, lon: number) => {
    if (isDataLoading || hasFetched) return;

    setIsDataLoading(true);
    try {
      // 1. 미세먼지 먼저
      const air = await getAirQuality(addr);
      setAirData(air);

      // 💡 1초 확실히 대기 (429 방어)
      await new Promise(resolve => setTimeout(resolve, 1000));

      // 2. 날씨 호출
      const weather = await getWeather(lat, lon);
      setWeatherData(weather);

      setHasFetched(true);
    } catch (error) {
      console.error("로드 실패:", error);
    } finally {
      setIsDataLoading(false);
    }
  }, [isDataLoading, hasFetched]);

  useEffect(() => {
    if (!location?.lat || !address || address.includes("위치 확인 중")) return;
    if (!hasFetched) {
      fetchAllData(address, location.lat, location.lon);
    }
  }, [address, location?.lat, location?.lon, fetchAllData, hasFetched]);

  return (
    <div className="min-h-screen bg-[#F3F4F6]">
      <Header />
      <main className="max-w-2xl mx-auto p-4 space-y-4">
        
        {/* 위치 표시 카드 */}
        <div className="bg-white rounded-2xl p-4 flex items-center gap-3 shadow-sm border border-gray-50">
          <div className="bg-red-50 p-2.5 rounded-full text-red-500">
            {loading ? <Loader2 className="animate-spin" size={20} /> : <MapPin size={20} />}
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tight">Current Location</p>
            <h2 className="text-sm font-bold text-gray-700">{address}</h2>
          </div>
        </div>

        {/* 날씨 & 미세먼지 그리드 */}
        <div className="grid grid-cols-2 gap-4">
          <WeatherCard data={weatherData} loading={isDataLoading} />
          <AirQualityCard data={airData} loading={isDataLoading} />
        </div>

        {/* 지도 영역 */}
        <div className="h-60 w-full bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden relative">
          {!location && !loading ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400 gap-2">
              <AlertCircle size={32} className="opacity-50" />
              <p>위치 정보가 없습니다.</p>
            </div>
          ) : location ? (
            <KakaoMap lat={location.lat} lon={location.lon} />
          ) : (
            <div className="flex items-center justify-center h-full">
              <Loader2 className="animate-spin text-red-500" />
            </div>
          )}
        </div>

        {/* 하단 리스트 섹션 */}
        <div className="space-y-3 pt-2">
          <h3 className="font-bold text-gray-800 px-1 text-lg">실시간 주변 정보</h3>
          <button className="w-full flex items-center justify-between p-5 bg-white rounded-2xl shadow-sm hover:bg-gray-50 border border-gray-50 group">
            <div className="flex items-center gap-3">
              <div className="bg-orange-100 p-2 rounded-xl text-orange-600">
                <Utensils size={20} />
              </div>
              <span className="font-bold text-gray-700">주변 맛집 찾기</span>
            </div>
            <ChevronRight size={20} className="text-gray-300" />
          </button>
        </div>
      </main>
    </div>
  );
}