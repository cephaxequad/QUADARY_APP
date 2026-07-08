import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "QUADARY_HISTORY";

export async function getHistory(): Promise<string[]> {
  const data = await AsyncStorage.getItem(KEY);

  if (!data) return [];

  return JSON.parse(data);
}

export async function addHistory(word: string) {
  let history = await getHistory();

  history = history.filter(item => item !== word);

  history.unshift(word);

  history = history.slice(0, 20);

  await AsyncStorage.setItem(KEY, JSON.stringify(history));
}

export async function clearHistory() {
  await AsyncStorage.removeItem(KEY);
}