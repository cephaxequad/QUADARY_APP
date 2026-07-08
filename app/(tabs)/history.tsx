import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
    Alert,
    FlatList,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import {
    clearHistory,
    getHistory,
} from "../../src/storage/history";

export default function HistoryScreen() {
  const [history, setHistory] = useState<string[]>([]);

  async function loadHistory() {
    const data = await getHistory();
    setHistory(data);
  }

  useFocusEffect(
    useCallback(() => {
      loadHistory();
    }, [])
  );

  async function deleteHistory() {
    await clearHistory();
    setHistory([]);
    Alert.alert("History cleared");
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>🕒 Search History</Text>

      <TouchableOpacity
        style={styles.clearButton}
        onPress={deleteHistory}
      >
        <Text style={styles.clearText}>
          Clear History
        </Text>
      </TouchableOpacity>

      <FlatList
        data={history}
        keyExtractor={(item) => item}
        ListEmptyComponent={
          <Text style={styles.empty}>
            No search history yet.
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.word}>{item}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    padding: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },

  clearButton: {
    backgroundColor: "#2563EB",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  },

  clearText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },

  empty: {
    textAlign: "center",
    marginTop: 50,
    fontSize: 18,
    color: "#6B7280",
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 3,
  },

  word: {
    fontSize: 20,
    fontWeight: "600",
  },
});