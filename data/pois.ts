import { Poi } from "@/lib/types";

// サンプルPOIデータ（四国八十八ヶ所 1番〜17番周辺を想定）
// 注意: これはサンプルデータです。実際の情報とは異なる場合があります。
export const pois: Poi[] = [
  // 札所
  {
    id: "temple-1",
    name: "霊山寺（1番札所）",
    category: "temple",
    lat: 34.1594,
    lng: 134.5031,
    address: "徳島県鳴門市大麻町板東126",
    phone: "088-689-1111",
    openingHours: "7:00-17:00",
    reliability: "A",
    sourceType: "official",
    notes: "四国八十八ヶ所第1番札所",
  },
  {
    id: "temple-2",
    name: "極楽寺（2番札所）",
    category: "temple",
    lat: 34.1547,
    lng: 134.5097,
    address: "徳島県鳴門市大麻町桧段の上12",
    phone: "088-689-1112",
    openingHours: "7:00-17:00",
    reliability: "A",
    sourceType: "official",
    notes: "四国八十八ヶ所第2番札所",
  },
  {
    id: "temple-6",
    name: "安楽寺（6番札所）",
    category: "temple",
    lat: 34.1128,
    lng: 134.4642,
    address: "徳島県板野郡上板町引野字寺の西北8",
    phone: "088-694-2046",
    openingHours: "7:00-17:00",
    reliability: "A",
    sourceType: "official",
    notes: "四国八十八ヶ所第6番札所・宿坊あり",
  },
  {
    id: "temple-11",
    name: "藤井寺（11番札所）",
    category: "temple",
    lat: 34.0483,
    lng: 134.4147,
    address: "徳島県吉野川市鴨島町飯尾1525",
    phone: "0883-24-2384",
    openingHours: "7:00-17:00",
    reliability: "A",
    sourceType: "official",
    notes: "四国八十八ヶ所第11番札所",
  },

  // 宿泊施設
  {
    id: "inn-1",
    name: "遍路宿 さくら屋（サンプル）",
    category: "inn",
    lat: 34.1580,
    lng: 134.5050,
    address: "徳島県鳴門市大麻町（サンプル住所）",
    phone: "088-XXX-XXXX",
    reliability: "C",
    sourceType: "manual",
    notes: "サンプルデータ・要確認",
    safetyNotes: "必ず電話で空室確認してください",
  },
  {
    id: "inn-2",
    name: "民宿 へんろ道（サンプル）",
    category: "inn",
    lat: 34.1100,
    lng: 134.4650,
    address: "徳島県板野郡上板町（サンプル住所）",
    phone: "088-XXX-XXXX",
    reliability: "C",
    sourceType: "manual",
    notes: "サンプルデータ・要確認",
  },

  // 駅
  {
    id: "station-1",
    name: "板東駅",
    category: "station",
    lat: 34.1608,
    lng: 134.5067,
    address: "徳島県鳴門市大麻町板東",
    reliability: "A",
    sourceType: "official",
    notes: "JR高徳線",
    safetyNotes: "最終電車の時刻を確認してください",
  },
  {
    id: "station-2",
    name: "鴨島駅",
    category: "station",
    lat: 34.0678,
    lng: 134.3597,
    address: "徳島県吉野川市鴨島町鴨島",
    reliability: "A",
    sourceType: "official",
    notes: "JR徳島線",
  },

  // バス停
  {
    id: "bus-1",
    name: "霊山寺前バス停",
    category: "bus_stop",
    lat: 34.1590,
    lng: 134.5025,
    reliability: "B",
    sourceType: "osm",
    notes: "路線バス",
    safetyNotes: "運行本数が少ないため時刻表を確認してください",
  },

  // コンビニ
  {
    id: "cvs-1",
    name: "ローソン 鳴門大麻店（サンプル）",
    category: "convenience_store",
    lat: 34.1575,
    lng: 134.5080,
    openingHours: "24時間",
    reliability: "B",
    sourceType: "osm",
    notes: "サンプルデータ",
  },
  {
    id: "cvs-2",
    name: "セブンイレブン 板野町店（サンプル）",
    category: "convenience_store",
    lat: 34.1200,
    lng: 134.4700,
    openingHours: "24時間",
    reliability: "B",
    sourceType: "osm",
    notes: "サンプルデータ",
  },
  {
    id: "cvs-3",
    name: "ファミリーマート 鴨島店（サンプル）",
    category: "convenience_store",
    lat: 34.0650,
    lng: 134.3620,
    openingHours: "24時間",
    reliability: "B",
    sourceType: "osm",
    notes: "サンプルデータ",
  },

  // 休憩所
  {
    id: "rest-1",
    name: "へんろ休憩所（1番近く・サンプル）",
    category: "rest_area",
    lat: 34.1560,
    lng: 134.5040,
    reliability: "C",
    sourceType: "user",
    notes: "サンプルデータ・ベンチと屋根あり",
  },
  {
    id: "rest-2",
    name: "道の駅 くるくるなると（サンプル）",
    category: "rest_area",
    lat: 34.1700,
    lng: 134.5200,
    openingHours: "9:00-18:00",
    reliability: "B",
    sourceType: "osm",
    notes: "サンプルデータ・トイレ・休憩スペースあり",
  },

  // おもてなしステーション
  {
    id: "omotenashi-1",
    name: "お遍路交流サロン（サンプル）",
    category: "omotenashi_station",
    lat: 34.1550,
    lng: 134.5060,
    openingHours: "9:00-17:00",
    reliability: "C",
    sourceType: "manual",
    notes: "サンプルデータ・お接待・情報提供",
  },

  // 薬局
  {
    id: "pharmacy-1",
    name: "マツモトキヨシ 鳴門店（サンプル）",
    category: "pharmacy",
    lat: 34.1620,
    lng: 134.5100,
    openingHours: "9:00-21:00",
    reliability: "B",
    sourceType: "osm",
    notes: "サンプルデータ",
  },

  // 病院
  {
    id: "hospital-1",
    name: "鳴門病院（サンプル）",
    category: "hospital",
    lat: 34.1750,
    lng: 134.5150,
    phone: "088-XXX-XXXX",
    reliability: "B",
    sourceType: "osm",
    notes: "サンプルデータ・緊急時は119番",
    safetyNotes: "緊急性が高い場合は119番に連絡してください",
  },

  // 交番
  {
    id: "police-1",
    name: "大麻交番（サンプル）",
    category: "police",
    lat: 34.1600,
    lng: 134.5055,
    reliability: "B",
    sourceType: "osm",
    notes: "サンプルデータ",
  },

  // 公共施設
  {
    id: "public-1",
    name: "鳴門市役所 大麻支所（サンプル）",
    category: "public_office",
    lat: 34.1580,
    lng: 134.5020,
    openingHours: "8:30-17:15（平日）",
    reliability: "B",
    sourceType: "osm",
    notes: "サンプルデータ",
  },
];

// POIカテゴリの日本語名
export const poiCategoryNames: Record<string, string> = {
  temple: "札所・寺院",
  inn: "宿泊施設",
  convenience_store: "コンビニ",
  toilet: "トイレ",
  rest_area: "休憩所",
  station: "駅",
  bus_stop: "バス停",
  pharmacy: "薬局",
  hospital: "病院",
  omotenashi_station: "おもてなしステーション",
  charging_spot: "充電スポット",
  restaurant: "飲食店",
  police: "交番・警察",
  public_office: "公共施設",
};

// 信頼度の説明
export const reliabilityDescriptions: Record<string, string> = {
  A: "公式・現地確認済み",
  B: "公開情報ベース",
  C: "未確認・要確認",
  D: "古い情報・要確認",
};
