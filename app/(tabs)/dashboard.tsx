import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";

export default function DashboardScreen() {
  // Dummy data for now
  const stats = {
    searches: 24,
    favorites: 8,
    history: 24,
    quizzes: 15,
    challenges: 5,
    flashcards: 40,
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent} 
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>
          📊 Progress Dashboard
        </Text>

        <View style={styles.card}>
          <Text style={styles.number}>{stats.searches}</Text>
          <Text style={styles.label}>🔍 Total Searches</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.number}>{stats.favorites}</Text>
          <Text style={styles.label}>❤️ Favorite Words</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.number}>{stats.history}</Text>
          <Text style={styles.label}>🕒 Search History</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.number}>{stats.quizzes}</Text>
          <Text style={styles.label}>🧠 Quiz Score</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.number}>{stats.challenges}</Text>
          <Text style={styles.label}>🏆 Challenges Completed</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.number}>{stats.flashcards}</Text>
          <Text style={styles.label}>📚 Flashcards Studied</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2563EB",
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40, // Extra bottom padding prevents text clipping near tab bars
  },
  title: {
    color: "white",
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 20,
  },
  card: {
    backgroundColor: "white",
    borderRadius: 18,
    padding: 20,
    marginBottom: 15,
    alignItems: "center",
  },
  number: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#2563EB",
  },
  label: {
    fontSize: 18,
    color: "#555",
    marginTop: 8,
  },
});
