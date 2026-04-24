import { dfs_xy_conv } from "./utils";

export const getAirQuality = async (addr: string) => {
  const rawKey = process.env.NEXT_PUBLIC_DUST_API_KEY;
  if (!rawKey || !addr || addr.includes("위치 확인 중")) return null;

  try {
    const serviceKey = decodeURIComponent(rawKey);
    const addrParts = addr.split(" ");
    const searchTerms = [...addrParts].reverse(); 

    for (const term of searchTerms) {
      if (!term) continue;
      const baseUrl = "http://apis.data.go.kr/B552584/ArpltnInforInqireSvc/getMsrstnAcctoRltmMesureDnsty";
      const queryParams = `?stationName=${encodeURIComponent(term)}&dataTerm=daily&ver=1.0&returnType=json&serviceKey=${serviceKey}`;

      const response = await fetch(baseUrl + queryParams);
      const resText = await response.text();

      if (resText.includes("API rate limit") || resText.includes("SERVICE_ERROR")) continue;

      try {
        const data = JSON.parse(resText);
        if (data.response?.body?.items?.length > 0) return data.response.body.items[0];
      } catch { continue; }
    }
    return null;
  } catch (error) {
    return null;
  }
};

export const getWeather = async (lat: number, lon: number) => {
  const SERVICE_KEY = process.env.NEXT_PUBLIC_DUST_API_KEY; 
  if (!SERVICE_KEY) return null;

  const { nx, ny } = dfs_xy_conv(lat, lon);
  
  // 💡 [수정] 기상청 API 안전 시간 계산 (매시 45분 갱신 반영)
  const now = new Date();
  const minutes = now.getMinutes();
  let hours = now.getHours();
  
  // 45분 전이면 전 시간 데이터를 요청해야 안전함
  if (minutes < 45) {
    hours -= 1;
  }
  if (hours < 0) hours = 23;
  
  const baseDate = now.toISOString().slice(0, 10).replace(/-/g, "");
  const baseTime = `${hours.toString().padStart(2, "0")}00`;

  try {
    const pureKey = decodeURIComponent(SERVICE_KEY);
    const url = `http://apis.data.go.kr/1360000/VilageFcstInfoService_2.0/getUltraSrtNcst?serviceKey=${pureKey}&pageNo=1&numOfRows=10&dataType=JSON&base_date=${baseDate}&base_time=${baseTime}&nx=${nx}&ny=${ny}`;

    const response = await fetch(url);
    const resText = await response.text();

    // 💡 에러 문구 포함 시 차단
    if (resText.includes("API rate limit") || resText.includes("LIMITED_NUMBER_OF_SERVICE_QUOTA_ERROR")) {
      console.warn("⚠️ 날씨 API 트래픽 초과");
      return null;
    }

    const data = JSON.parse(resText);
    const items = data.response?.body?.items?.item;
    
    return items || null;
    /*
    if (!items) return null;

    // 기온(T1H) 값 추출
    const tempItem = items.find((i: any) => i.category === "T1H");
    return { temp: tempItem ? tempItem.obsrValue : "0" }; */

  } catch (error) {
    console.error("날씨 호출 실패:", error);
    return null;
  }
};