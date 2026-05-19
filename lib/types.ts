// POIカテゴリ
export type PoiCategory =
  | "temple"
  | "inn"
  | "convenience_store"
  | "toilet"
  | "rest_area"
  | "station"
  | "bus_stop"
  | "pharmacy"
  | "hospital"
  | "omotenashi_station"
  | "charging_spot"
  | "restaurant"
  | "police"
  | "public_office";

// POI信頼度
export type Reliability = "A" | "B" | "C" | "D";

// POIデータ型
export type Poi = {
  id: string;
  name: string;
  category: PoiCategory;
  lat: number;
  lng: number;
  address?: string;
  phone?: string;
  openingHours?: string;
  reliability: Reliability;
  sourceType?: "manual" | "official" | "osm" | "user";
  sourceUrl?: string;
  notes?: string;
  safetyNotes?: string;
  lastVerifiedAt?: string;
};

// 距離情報付きPOI
export type PoiWithDistance = Poi & {
  distanceMeters: number;
};

// 困りごとカテゴリ
export type RescueCategory =
  | "no_accommodation"
  | "path_anxiety"
  | "physical_trouble"
  | "weather_trouble"
  | "no_battery"
  | "ritual_anxiety";

// 緊急度
export type Severity = "red" | "yellow" | "green";

// 推奨候補
export type RecommendedOption = {
  rank: number;
  poiId: string;
  name: string;
  category: string;
  distanceMeters: number;
  reliability: Reliability;
  reason: string;
  checkBeforeGo: string;
  riskNote: string;
};

// レスキュー結果
export type RescueResult = {
  id: string;
  createdAt: string;
  category: RescueCategory;
  severity: Severity;
  situationSummary: string;
  safetyFirst: string;
  recommendedOptions: RecommendedOption[];
  nextAction: string;
  familyMessage: string;
  disclaimer: string;
  userNote?: string;
  lat?: number;
  lng?: number;
};

// 位置情報
export type Location = {
  lat: number;
  lng: number;
  isManual?: boolean;
  memo?: string;
};

// カテゴリ情報
export type CategoryInfo = {
  id: RescueCategory;
  title: string;
  description: string;
  icon: string;
};

// 履歴アイテム
export type HistoryItem = {
  id: string;
  createdAt: string;
  category: RescueCategory;
  userNote?: string;
  lat?: number;
  lng?: number;
  severity: Severity;
  recommendedPois: RecommendedOption[];
  familyMessage: string;
};
