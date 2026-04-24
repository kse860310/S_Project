"use client";
import { Menu } from "lucide-react";
import { useState } from "react";
// 경로를 @/components/Sidebar로 수정하거나, 같은 폴더에 있다면 ./Sidebar 가 맞습니다.
import Sidebar from "@/components/Sidebar"; 

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur-md">
        <div className="max-w-2xl mx-auto flex h-16 items-center justify-between px-4">
          <h1 className="text-xl font-bold text-blue-600 tracking-tight">PublicData API</h1>
          <button onClick={() => setIsOpen(true)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Menu size={24} />
          </button>
        </div>
      </header>
      <Sidebar isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}