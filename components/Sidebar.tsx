"use client";
import { X, CloudSun, Utensils, Bus, Car } from "lucide-react";

interface Props { isOpen: boolean; onClose: () => void; }

export default function Sidebar({ isOpen, onClose }: Props) {
  return (
    <div className={`fixed inset-0 z-50 transition-all ${isOpen ? "visible" : "invisible"}`}>
      <div className={`absolute inset-0 bg-black/30 backdrop-blur-sm transition-opacity ${isOpen ? "opacity-100" : "opacity-0"}`} onClick={onClose} />
      <aside className={`absolute right-0 h-full w-72 bg-white shadow-2xl transition-transform duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
        <div className="p-6 flex justify-between items-center border-b">
          <span className="font-bold text-lg">전체 메뉴</span>
          <button onClick={onClose}><X size={24} /></button>
        </div>
        <nav className="p-6 space-y-6">
          <div className="flex items-center gap-3 text-blue-600 font-bold"><CloudSun size={20}/> 날씨 및 미세먼지</div>
          <div className="flex items-center gap-3 hover:text-blue-600 cursor-pointer"><Utensils size={20}/> 주변 맛집 정보</div>
          <div className="flex items-center gap-3 hover:text-blue-600 cursor-pointer"><Bus size={20}/> 대중교통 안내</div>
          <div className="flex items-center gap-3 hover:text-blue-600 cursor-pointer"><Car size={20}/> 실시간 주차 정보</div>
        </nav>
      </aside>
    </div>
  );
}