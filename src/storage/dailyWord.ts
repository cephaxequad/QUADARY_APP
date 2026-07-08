import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "@last_wotd_date";
const WORD_KEY = "@saved_wotd";

export const getDailyWord = async (words: any[]) => {
  const today = new Date().toDateString(); // e.g., "Tue Jul 07 2026"
  const lastDate = await AsyncStorage.getItem(STORAGE_KEY);

  if (lastDate === today) {
    // Return the cached word
    const cachedWord = await AsyncStorage.getItem(WORD_KEY);
    return cachedWord ? JSON.parse(cachedWord) : null;
  } else {
    // Pick a new word and update cache
    const newWord = words[Math.floor(Math.random() * words.length)];
    await AsyncStorage.setItem(STORAGE_KEY, today);
    await AsyncStorage.setItem(WORD_KEY, JSON.stringify(newWord));
    return newWord;
  }
};