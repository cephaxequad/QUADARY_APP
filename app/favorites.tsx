import { SafeAreaView, StyleSheet, Text } from "react-native";

export default function FavoritesScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>❤️ Favorites</Text>

      <Text style={styles.text}>
        You haven't added any favorite words yet.
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F7FA",
    padding: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 20,
  },

  text: {
    fontSize: 18,
    color: "#6B7280",
    textAlign: "center",
  },
});