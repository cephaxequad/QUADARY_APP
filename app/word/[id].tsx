import { Stack, useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function WordDetails() {
  const { word } = useLocalSearchParams();

  return (
    <>
      <Stack.Screen options={{ title: String(word) }} />

      <ScrollView style={styles.container}>
        <Text style={styles.word}>{word}</Text>

        <Text style={styles.part}>noun</Text>

        <View style={styles.card}>
          <Text style={styles.heading}>Definition</Text>

          <Text style={styles.definition}>
            Definition will appear here...
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.heading}>Example</Text>

          <Text style={styles.definition}>
            Example sentence will appear here...
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.heading}>Synonyms</Text>

          <Text style={styles.definition}>
            Synonyms will appear here...
          </Text>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    padding: 20,
  },
  word: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#2563EB",
  },
  part: {
    marginTop: 5,
    fontSize: 18,
    color: "#6B7280",
    fontStyle: "italic",
  },
  card: {
    backgroundColor: "white",
    marginTop: 20,
    padding: 20,
    borderRadius: 15,
  },
  heading: {
    fontWeight: "bold",
    fontSize: 18,
    marginBottom: 10,
  },
  definition: {
    fontSize: 17,
    lineHeight: 28,
  },
});