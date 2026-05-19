import { HistoryItem, RescueResult } from "./types";

const HISTORY_KEY = "ohenro_rescue_history";

// localStorageが使えるかチェック
function isLocalStorageAvailable(): boolean {
  try {
    const test = "__storage_test__";
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch {
    return false;
  }
}

// 履歴を取得
export function getHistory(): HistoryItem[] {
  if (!isLocalStorageAvailable()) {
    return [];
  }

  try {
    const data = localStorage.getItem(HISTORY_KEY);
    if (!data) {
      return [];
    }
    return JSON.parse(data) as HistoryItem[];
  } catch {
    return [];
  }
}

// 履歴を保存
export function saveToHistory(result: RescueResult): void {
  if (!isLocalStorageAvailable()) {
    console.warn("localStorageが利用できないため、履歴を保存できません。");
    return;
  }

  try {
    const history = getHistory();
    const historyItem: HistoryItem = {
      id: result.id,
      createdAt: result.createdAt,
      category: result.category,
      userNote: result.userNote,
      lat: result.lat,
      lng: result.lng,
      severity: result.severity,
      recommendedPois: result.recommendedOptions,
      familyMessage: result.familyMessage,
    };

    // 新しい履歴を先頭に追加（最大50件）
    const newHistory = [historyItem, ...history].slice(0, 50);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
  } catch (error) {
    console.error("履歴の保存に失敗しました:", error);
  }
}

// 履歴を削除
export function deleteHistoryItem(id: string): void {
  if (!isLocalStorageAvailable()) {
    return;
  }

  try {
    const history = getHistory();
    const newHistory = history.filter((item) => item.id !== id);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
  } catch (error) {
    console.error("履歴の削除に失敗しました:", error);
  }
}

// 全履歴を削除
export function clearHistory(): void {
  if (!isLocalStorageAvailable()) {
    return;
  }

  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch (error) {
    console.error("履歴のクリアに失敗しました:", error);
  }
}

// 特定の履歴を取得
export function getHistoryItem(id: string): HistoryItem | undefined {
  const history = getHistory();
  return history.find((item) => item.id === id);
}
