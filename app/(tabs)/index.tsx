import { Audio } from "expo-av";
import { useEffect, useState } from "react";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import SearchBar from "../../src/components/SearchBar";
import { searchWord } from "../../src/services/dictionaryAPI";
import { addFavorite } from "../../src/storage/favorites";
import { addHistory } from "../../src/storage/history";

// Your word list
export const words = [
  { word: "Resilience", definition: "The ability to recover quickly from difficulties." },
  { word: "Serenity", definition: "The state of being calm and peaceful." },
  { word: "Innovation", definition: "The process of introducing new ideas." },
  { word: "Ambition", definition: "A strong desire to achieve something." },
  { word: "Harmony", definition: "Agreement and peaceful coexistence." },
  { word: "Integrity", definition: "The quality of being honest and having strong moral principles." },
  { word: "Gratitude", definition: "The quality of being thankful." },
  { word: "Curiosity", definition: "A strong desire to know or learn something." },
];

export default function HomeScreen() {
  const [search, setSearch] = useState("");
  const [word, setWord] = useState("");
  const [phonetic, setPhonetic] = useState("");
  const [partOfSpeech, setPartOfSpeech] = useState("");
  const [meaning, setMeaning] = useState("");
  const [example, setExample] = useState("");
  const [synonyms, setSynonyms] = useState<string[]>([]);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isWordOfTheDay, setIsWordOfTheDay] = useState(false);

  async function loadWordData(wordToFetch: string, isDaily = false) {
    const data = await searchWord(wordToFetch);
    const result = data?.[0];

    if (!result) {
      if (!isDaily) Alert.alert("Word not found.");
      return;
    }

    setWord(result.word);
    setPhonetic(result.phonetic || "");
    setPartOfSpeech(result.meanings?.[0]?.partOfSpeech || "Unknown");
    setMeaning(result.meanings?.[0]?.definitions?.[0]?.definition || "No definition available.");
    setExample(result.meanings?.[0]?.definitions?.[0]?.example || "");
    setSynonyms(result.meanings?.[0]?.synonyms || []);
    setAudioUrl(result.phonetics?.find((p: any) => p.audio)?.audio || null);
    setIsWordOfTheDay(isDaily);
  }

  // Set the word of the day based on the current date
  useEffect(() => {
    const dayOfYear = Math.floor((new Date().getTime() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
    const dailyWordObj = words[dayOfYear % words.length];
    loadWordData(dailyWordObj.word, true);
  }, []);

  async function playSound() {
    if (!audioUrl) return;
    try {
      const { sound } = await Audio.Sound.createAsync({ uri: audioUrl });
      await sound.playAsync();
      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded && status.didJustFinish) sound.unloadAsync();
      });
    } catch (error) {
      Alert.alert("Error", "Could not play audio.");
    }
  }

  async function handleSearch() {
    if (!search.trim()) {
      Alert.alert("Please enter a word.");
      return;
    }
    await loadWordData(search, false);
    await addHistory(search);
  }

  async function saveFavorite() {
    if (!word) return;
    await addFavorite(word);
    Alert.alert("Success", `"${word}" has been added to Favorites ❤️`);
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.logo}>📖</Text>
      <Text style={styles.title}>QUADARY APP</Text>

      <SearchBar value={search} onChangeText={setSearch} />

      <TouchableOpacity style={styles.button} onPress={handleSearch}>
        <Text style={styles.buttonText}>SEARCH</Text>
      </TouchableOpacity>

      <ScrollView style={{ marginTop: 20 }} showsVerticalScrollIndicator={false}>
        {word !== "" && (
          <View style={styles.card}>
            {isWordOfTheDay && <Text style={styles.dailyBadge}>✨ Word of the Day</Text>}
            <Text style={styles.word}>{word}</Text>
            
            <View style={styles.phoneticRow}>
              {phonetic !== "" && <Text style={styles.phonetic}>{phonetic}</Text>}
              {audioUrl && (
                <TouchableOpacity onPress={playSound} style={styles.audioButton}>
                  <Text>🔊 Play Audio</Text>
                </TouchableOpacity>
              )}
            </View>

            <Text style={styles.heading}>Part of Speech</Text>
            <Text style={styles.definition}>{partOfSpeech}</Text>
            <Text style={styles.heading}>Definition</Text>
            <Text style={styles.definition}>{meaning}</Text>

            {example !== "" && (
              <>
                <Text style={styles.heading}>Example</Text>
                <Text style={styles.definition}>"{example}"</Text>
              </>
            )}

            {synonyms.length > 0 && (
              <>
                <Text style={styles.heading}>Synonyms</Text>
                <Text style={styles.definition}>{synonyms.join(", ")}</Text>
              </>
            )}

            <TouchableOpacity style={styles.favoriteButton} onPress={saveFavorite}>
              <Text style={styles.favoriteText}>❤️ Add to Favorites</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  dailyBadge: { color: "#F59E0B", fontWeight: "bold", marginBottom: 5 },
  phoneticRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 5 },
  audioButton: { backgroundColor: '#E5E7EB', padding: 8, borderRadius: 8 },
  container: { flex: 1, backgroundColor: "#2563EB", padding: 20 },
  logo: { fontSize: 70, textAlign: "center", marginTop: 40, marginBottom: 10 },
  title: { color: "#FFFFFF", fontSize: 32, fontWeight: "bold", textAlign: "center", marginBottom: 30 },
  button: { backgroundColor: "#F59E0B", height: 50, justifyContent: "center", alignItems: "center", borderRadius: 15, marginTop: 15 },
  buttonText: { color: "#FFFFFF", fontSize: 18, fontWeight: "bold" },
  card: { backgroundColor: "#FFFFFF", borderRadius: 20, padding: 20, marginBottom: 30, elevation: 5 },
  word: { fontSize: 34, fontWeight: "bold", color: "#2563EB" },
  phonetic: { fontSize: 18, color: "#6B7280", fontStyle: "italic" },
  heading: { marginTop: 20, fontSize: 18, fontWeight: "bold", color: "#111827" },
  definition: { marginTop: 8, fontSize: 17, lineHeight: 28, color: "#374151" },
  favoriteButton: { backgroundColor: "#EF4444", marginTop: 25, paddingVertical: 14, borderRadius: 12, alignItems: "center" },
  favoriteText: { color: "#FFFFFF", fontSize: 18, fontWeight: "bold" },
});