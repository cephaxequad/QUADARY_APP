import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "QUADARY_FAVORITES";

export async function getFavorites(): Promise<string[]> {
  const data = await AsyncStorage.getItem(KEY);

  if (!data) return [];

  return JSON.parse(data);
}

export async function addFavorite(word: string) {
  const favorites = await getFavorites();

  if (!favorites.includes(word)) {
    favorites.push(word);
    await AsyncStorage.setItem(KEY, JSON.stringify(favorites));
  }
}

export async function removeFavorite(word: string) {
  const favorites = await getFavorites();

  const updated = favorites.filter(item => item !== word);

  await AsyncStorage.setItem(KEY, JSON.stringify(updated));
}