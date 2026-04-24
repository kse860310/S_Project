// components/WeatherCard.tsx

import { Sun, CloudRain, Cloud, Loader2 } from "lucide-react";

export default function WeatherCard({ data, loading }: { data: any; loading: boolean }) {
  // 💡 데이터가 배열인지 확인하는 방어 로직 추가
  const getValue = (category: string) => {
    if (!data || !Array.isArray(data)) return null;
    return data.find((item: any) => item.category === category)?.obsrValue;
  };

  const temp = getValue("T1H"); // 기온
  const pty = getValue("PTY"); // 강수형태

  return (
    <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-50 relative overflow-hidden group">
      <div className="flex justify-between items-start mb-4">
        <div className="bg-blue-50 p-2 rounded-xl text-blue-500">
           {/* 날씨 아이콘 로직... */}
        </div>
        {loading && <Loader2 className="animate-spin text-blue-200" size={16} />}
      </div>
      
      <div>
        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Temperature</p>
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-black text-gray-800">
            {temp ? `${temp}°` : "--"}
          </span>
        </div>
      </div>
    </div>
  );
}