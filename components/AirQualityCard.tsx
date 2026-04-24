// src/components/AirQualityCard.tsx
import { Wind, Loader2 } from "lucide-react";

export default function AirQualityCard({ data, loading }: { data: any, loading: boolean }) {
  // 등급 수치(1~4)를 텍스트와 색상으로 변환
  const getGradeInfo = (grade: string) => {
    switch(grade) {
      case "1": return { label: "좋음", color: "text-blue-500", bg: "bg-blue-50" };
      case "2": return { label: "보통", color: "text-green-500", bg: "bg-green-50" };
      case "3": return { label: "나쁨", color: "text-orange-500", bg: "bg-orange-50" };
      case "4": return { label: "매우나쁨", color: "text-red-500", bg: "bg-red-50" };
      default: return { label: "정보없음", color: "text-gray-400", bg: "bg-gray-50" };
    }
  };

  const grade = getGradeInfo(data?.pm10Grade);

  return (
    <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-50 relative overflow-hidden">
      <div className="flex justify-between items-start">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Dust Info</p>
        <Wind size={16} className="text-gray-300" />
      </div>

      <div className="mt-3">
        {loading ? (
          <Loader2 className="animate-spin text-gray-200" size={24} />
        ) : data ? (
          <>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-black text-gray-800">{data.pm10Value}</span>
              <span className="text-xs font-bold text-gray-400">㎍/㎥</span>
            </div>
            <p className={`inline-block mt-2 px-3 py-1 rounded-full text-[11px] font-bold ${grade.bg} ${grade.color}`}>
              미세먼지 {grade.label}
            </p>
          </>
        ) : (
          <p className="text-sm text-gray-300 font-medium">데이터 없음</p>
        )}
      </div>
    </div>
  );
}