import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
    FlatList,
    SafeAreaView,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { getFavorites } from "../../src/storage/favorites";

export default function FavoritesScreen() {
  const [favorites, setFavorites] = useState<string[]>([]);

  useFocusEffect(
    useCallback(() => {
      async function loadFavorites() {
        const data = await getFavorites();
        setFavorites(data);
      }

      loadFavorites();
    }, [])
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>❤️ Favorite Words</Text>

      <FlatList
        data={favorites}
        keyExtractor={(item) => item}
        ListEmptyComponent={
          <Text style={styles.empty}>
            No favorite words yet.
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
  },

  empty: {
    marginTop: 50,
    textAlign: "center",
    color: "#6B7280",
    fontSize: 18,
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },

  word: {
    fontSize: 20,
    fontWeight: "600",
  },
});