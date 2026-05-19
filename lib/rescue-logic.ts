import {
  Poi,
  PoiCategory,
  PoiWithDistance,
  RescueCategory,
  Severity,
  RecommendedOption,
  RescueResult,
  Location,
} from "./types";
import { poiCategoryNames, reliabilityDescriptions } from "@/data/pois";

// 緊急キーワード（赤判定）
const RED_KEYWORDS = [
  "意識がもうろう",
  "呼吸困難",
  "胸が痛い",
  "胸痛",
  "出血",
  "骨折",
  "動けない",
  "熱中症",
  "脱水",
  "山中で迷った",
  "暗くなって道がわからない",
  "電池が切れそう",
  "けが",
  "倒れた",
  "助けて",
  "意識",
  "呼吸",
  "胸",
  "血",
  "折れ",
  "痙攣",
  "けいれん",
];

// カテゴリ別の優先POIカテゴリ
const PRIORITY_POI_CATEGORIES: Record<RescueCategory, PoiCategory[]> = {
  no_accommodation: [
    "inn",
    "station",
    "bus_stop",
    "convenience_store",
    "omotenashi_station",
    "public_office",
  ],
  path_anxiety: [
    "temple",
    "station",
    "bus_stop",
    "convenience_store",
    "police",
    "rest_area",
  ],
  physical_trouble: [
    "rest_area",
    "convenience_store",
    "bus_stop",
    "station",
    "pharmacy",
    "hospital",
  ],
  weather_trouble: [
    "convenience_store",
    "rest_area",
    "station",
    "bus_stop",
    "omotenashi_station",
    "inn",
  ],
  no_battery: [
    "convenience_store",
    "station",
    "omotenashi_station",
    "rest_area",
    "public_office",
  ],
  ritual_anxiety: ["temple", "rest_area"],
};

// カテゴリの日本語名
export const categoryNames: Record<RescueCategory, string> = {
  no_accommodation: "宿がない",
  path_anxiety: "道が不安",
  physical_trouble: "足・体調がつらい",
  weather_trouble: "雨・暑さ・寒さ",
  no_battery: "充電・通信がない",
  ritual_anxiety: "作法・参拝が不安",
};

// 緊急度を判定
export function getSeverity(
  category: RescueCategory,
  userNote?: string
): Severity {
  // 赤判定: 緊急キーワードが含まれる場合
  if (userNote) {
    const lowerNote = userNote.toLowerCase();
    for (const keyword of RED_KEYWORDS) {
      if (lowerNote.includes(keyword)) {
        return "red";
      }
    }
  }

  // 緑判定: 作法・参拝が不安
  if (category === "ritual_anxiety") {
    return "green";
  }

  // 黄判定: その他のカテゴリ
  return "yellow";
}

// カテゴリ別の優先POIカテゴリを取得
export function getPriorityPoiCategories(
  category: RescueCategory
): PoiCategory[] {
  return PRIORITY_POI_CATEGORIES[category] || [];
}

// Haversine formulaで距離を計算（メートル）
export function calculateDistanceMeters(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371000; // 地球の半径（メートル）
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}

function toRad(deg: number): number {
  return deg * (Math.PI / 180);
}

// 近くのPOIを検索
export function findNearbyPois(
  lat: number,
  lng: number,
  category: RescueCategory,
  pois: Poi[],
  maxResults: number = 8
): PoiWithDistance[] {
  const priorityCategories = getPriorityPoiCategories(category);

  // 優先カテゴリでフィルタリング
  const filteredPois = pois.filter((poi) =>
    priorityCategories.includes(poi.category)
  );

  // 距離を計算してソート
  const poisWithDistance: PoiWithDistance[] = filteredPois.map((poi) => ({
    ...poi,
    distanceMeters: calculateDistanceMeters(lat, lng, poi.lat, poi.lng),
  }));

  // 距離順にソート
  poisWithDistance.sort((a, b) => a.distanceMeters - b.distanceMeters);

  // 最大件数で切る
  return poisWithDistance.slice(0, maxResults);
}

// 安全確認メッセージを生成
export function generateSafetyFirstMessage(
  severity: Severity,
  category: RescueCategory,
  userNote?: string
): string {
  if (severity === "red") {
    return `⚠️ 【緊急】安全な場所で立ち止まってください。

緊急性がある場合は119（救急）または110（警察）に連絡してください。

住所がわからない場合は、近くの建物・道路名・交差点・目印を伝えてください。

無理に移動しないでください。近くに人がいれば助けを求めてください。`;
  }

  if (severity === "yellow") {
    let message = `⚠️ 【注意】無理に進まず、まず休憩・退避・確認を優先してください。

暗い道、山道、悪天候、体調不良の場合は、前に進むより安全な場所に移動する判断を優先してください。`;

    if (category === "no_accommodation") {
      message += `\n\n宿が見つからない場合、暗くなる前に駅・バス停・コンビニなど人のいる場所へ退避することを検討してください。`;
    } else if (category === "path_anxiety") {
      message += `\n\n迷った状態で進み続けると危険です。明るい道・大きな道・人のいる場所を優先してください。`;
    } else if (category === "physical_trouble") {
      message += `\n\n痛みや体調不良が強い場合は、無理に歩かず周囲の人や施設に助けを求めてください。`;
    }

    return message;
  }

  // green
  return `✅ 落ち着いて確認すれば大丈夫です。

初心者向けに順番に整理します。焦らず、一つずつ確認していきましょう。`;
}

// 次の一手を生成
export function generateNextAction(
  category: RescueCategory,
  severity: Severity
): string {
  if (severity === "red") {
    return "まず安全な場所で立ち止まり、緊急性があれば119/110に連絡してください。近くに人がいれば助けを求めてください。";
  }

  const actions: Record<RescueCategory, string> = {
    no_accommodation:
      "まず近い宿候補に電話確認してください。難しければ、駅・バス停・コンビニなど人のいる場所に退避してください。",
    path_anxiety:
      "無理に進まず、明るい道・大きな道・人のいる施設を優先してください。迷った状態で進み続けないでください。",
    physical_trouble:
      "まず座って休み、水分を取り、無理に歩き続けないでください。痛みが強い場合は周囲の人や施設に助けを求めてください。",
    weather_trouble:
      "屋内や屋根のある場所に退避し、天候が落ち着くまで無理に進まないでください。",
    no_battery:
      "充電できる可能性のある施設に向かう前に、家族や知人へ現在地を共有してください。電池が切れる前に行動しましょう。",
    ritual_anxiety:
      "完璧でなくても大丈夫です。山門で一礼し、手水、本堂、大師堂の順に落ち着いて参拝してください。",
  };

  return actions[category];
}

// カテゴリ別の候補理由を生成
function generatePoiReasonInfo(
  category: RescueCategory,
  poi: PoiWithDistance
): { reason: string; checkBeforeGo: string; riskNote: string } {
  const reasonTemplates: Record<
    RescueCategory,
    { reason: string; checkBeforeGo: string; riskNote: string }
  > = {
    no_accommodation: {
      reason:
        "宿・駅・バス停・コンビニは、今夜の宿探しや市街地への退避判断に使いやすいためです。",
      checkBeforeGo:
        "宿は必ず空き状況を電話などで確認してください。駅・バス停は最終便を確認してください。",
      riskNote: "暗くなってから長距離や山道を歩くのは避けてください。",
    },
    path_anxiety: {
      reason:
        "人がいる場所、交通手段がある場所、目印になる場所を優先しています。",
      checkBeforeGo:
        "現在地と進行方向を確認し、無理に細い道へ入らないでください。",
      riskNote:
        "迷った状態で進み続けると危険です。明るい道・大きな道・人のいる場所を優先してください。",
    },
    physical_trouble: {
      reason:
        "休憩・移動中断・薬や医療相談につながる可能性がある場所を優先しています。",
      checkBeforeGo:
        "痛みや体調不良が強い場合は、無理に歩かず周囲の人や施設に助けを求めてください。",
      riskNote:
        "医療診断はできません。強い痛み、しびれ、意識の違和感がある場合は119などを検討してください。",
    },
    weather_trouble: {
      reason: "屋内・屋根・人がいる可能性のある場所を優先しています。",
      checkBeforeGo: "営業時間や利用可能かを確認してください。",
      riskNote:
        "悪天候時は予定通り進むより、安全な場所で待つ判断を優先してください。",
    },
    no_battery: {
      reason: "充電・連絡・退避に使える可能性がある場所を優先しています。",
      checkBeforeGo:
        "充電できるかは保証できません。早めに家族や知人へ現在地を共有してください。",
      riskNote:
        "電池が切れる前に、現在地・今後の予定・困っている内容を誰かに送ってください。",
    },
    ritual_anxiety: {
      reason: "札所や休憩場所に近い候補を表示しています。",
      checkBeforeGo: "参拝時間や納経時間は事前に確認してください。",
      riskNote:
        "作法は完璧でなくても大丈夫です。周囲に配慮し、落ち着いて参拝してください。",
    },
  };

  const template = reasonTemplates[category];

  // POIカテゴリに応じた追加情報
  let specificReason = template.reason;
  if (poi.category === "station" || poi.category === "bus_stop") {
    specificReason =
      "人がいる可能性があり、移動手段を確認できます。" + specificReason;
  } else if (poi.category === "convenience_store") {
    specificReason =
      "24時間営業の可能性があり、人がいて安心できます。" + specificReason;
  } else if (poi.category === "temple") {
    specificReason =
      "お遍路さんに理解がある場所で、相談できる可能性があります。" +
      specificReason;
  }

  return {
    reason: specificReason,
    checkBeforeGo: template.checkBeforeGo,
    riskNote: template.riskNote,
  };
}

// 家族に送る文面を生成
export function generateFamilyMessage(params: {
  category: RescueCategory;
  lat?: number;
  lng?: number;
  nearestPoi?: PoiWithDistance;
  userNote?: string;
}): string {
  const { category, lat, lng, nearestPoi, userNote } = params;
  const categoryName = categoryNames[category];
  const now = new Date();
  const timeStr = `${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}`;

  let locationInfo = "";
  if (lat && lng) {
    locationInfo = `\n現在地: https://www.google.com/maps?q=${lat},${lng}`;
  }

  let poiInfo = "";
  if (nearestPoi) {
    poiInfo = `\nこれから「${nearestPoi.name}」方面（約${Math.round(nearestPoi.distanceMeters)}m）に移動して確認します。`;
  }

  let noteInfo = "";
  if (userNote) {
    noteInfo = `\n状況: ${userNote}`;
  }

  return `【お遍路中の連絡】${timeStr}

今、四国を歩いています。
「${categoryName}」ことで困っています。${noteInfo}${locationInfo}${poiInfo}

到着したらまた連絡します。
もし連絡が取れなくなったら、この現在地を確認してください。

※ このメッセージはお遍路AIレスキューで作成しました`;
}

// 結果を生成
export function generateResult(params: {
  category: RescueCategory;
  userNote?: string;
  location?: Location;
  nearbyPois: PoiWithDistance[];
}): RescueResult {
  const { category, userNote, location, nearbyPois } = params;
  const severity = getSeverity(category, userNote);
  const now = new Date();

  // 推奨候補を生成（最大3件）
  const recommendedOptions: RecommendedOption[] = nearbyPois
    .slice(0, 3)
    .map((poi, index) => {
      const reasonInfo = generatePoiReasonInfo(category, poi);
      return {
        rank: index + 1,
        poiId: poi.id,
        name: poi.name,
        category: poiCategoryNames[poi.category] || poi.category,
        distanceMeters: poi.distanceMeters,
        reliability: poi.reliability,
        reason: reasonInfo.reason,
        checkBeforeGo: reasonInfo.checkBeforeGo,
        riskNote: reasonInfo.riskNote,
      };
    });

  // 状況サマリーを生成
  const locationStatus = location
    ? location.isManual
      ? "手動入力"
      : "GPS取得済み"
    : "位置情報なし";
  const situationSummary = `困りごと: ${categoryNames[category]}
緊急度: ${severity === "red" ? "🔴 高" : severity === "yellow" ? "🟡 注意" : "🟢 通常"}
現在地: ${locationStatus}
時刻: ${now.toLocaleString("ja-JP")}${userNote ? `\n入力内容: ${userNote}` : ""}`;

  // 家族用メッセージを生成
  const familyMessage = generateFamilyMessage({
    category,
    lat: location?.lat,
    lng: location?.lng,
    nearestPoi: nearbyPois[0],
    userNote,
  });

  return {
    id: `rescue-${now.getTime()}`,
    createdAt: now.toISOString(),
    category,
    severity,
    situationSummary,
    safetyFirst: generateSafetyFirstMessage(severity, category, userNote),
    recommendedOptions,
    nextAction: generateNextAction(category, severity),
    familyMessage,
    disclaimer:
      "この案内は安全を保証するものではありません。危険を感じる場合、体調不良が強い場合、道に迷った場合は、119/110や近くの人・施設に助けを求めてください。",
    userNote,
    lat: location?.lat,
    lng: location?.lng,
  };
}

// 参拝ガイド
export const PILGRIMAGE_GUIDE = [
  { step: 1, title: "山門で一礼", description: "境内に入る前に一礼します。" },
  {
    step: 2,
    title: "手水で清める",
    description: "手水舎で手と口を清めます。水がない場合は省略可。",
  },
  {
    step: 3,
    title: "本堂で参拝",
    description:
      "ろうそく・線香をあげ、納札を入れ、お経（般若心経など）を唱えます。",
  },
  {
    step: 4,
    title: "大師堂で参拝",
    description: "本堂と同様に参拝します。",
  },
  {
    step: 5,
    title: "納経所へ",
    description:
      "納経を希望する場合は納経所で御朱印をいただきます。（7:00-17:00が目安）",
  },
  {
    step: 6,
    title: "山門で一礼",
    description: "境内を出る時も一礼します。",
  },
];

// 信頼度の説明を取得
export function getReliabilityDescription(reliability: string): string {
  return reliabilityDescriptions[reliability] || "不明";
}
