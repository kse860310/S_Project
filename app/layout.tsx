import { LocationProvider } from "@/context/LocationContext";
import "./globals.css";
import Script from "next/script";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <LocationProvider>
          {children}
        </LocationProvider>

        {/* 💡 카카오맵 SDK (전역 로드) */}
        <Script
          src={`https://dapi.kakao.com/v2/maps/sdk.js?appkey=${process.env.NEXT_PUBLIC_KAKAO_JS_KEY}&libraries=services&autoload=false`}
          strategy="beforeInteractive"
          referrerPolicy="no-referrer-when-downgrade" // 401 인증 에러 해결용
        />
      </body>
    </html>
  );
}