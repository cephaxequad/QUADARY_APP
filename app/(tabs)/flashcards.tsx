import { useState } from "react";
import {
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const flashcards = [
  {
    word: "Resilience",
    definition: "The ability to recover quickly from difficulties."
  },
  {
    word: "Integrity",
    definition: "The quality of being honest and having strong moral principles."
  },
  {
    word: "Ephemeral",
    definition: "Lasting for a very short time."
  },
  {
    word: "Benevolent",
    definition: "Kind and generous."
  },
  {
    word: "Meticulous",
    definition: "Showing great attention to detail."
  },
  {
    word: "Serenity",
    definition: "The state of being calm and peaceful."
  },
];

export default function FlashcardsScreen() {
  const [index, setIndex] = useState(0);
  const [showDefinition, setShowDefinition] = useState(false);

  function nextCard() {
    if (index < flashcards.length - 1) {
      setIndex(index + 1);
      setShowDefinition(false);
    }
  }

  function previousCard() {
    if (index > 0) {
      setIndex(index - 1);
      setShowDefinition(false);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>📚 Flashcards</Text>

      <TouchableOpacity
        style={styles.card}
        onPress={() => setShowDefinition(!showDefinition)}
      >
        {showDefinition ? (
          <Text style={styles.definition}>
            {flashcards[index].definition}
          </Text>
        ) : (
          <Text style={styles.word}>
            {flashcards[index].word}
          </Text>
        )}

        <Text style={styles.tap}>
          Tap card to flip
        </Text>
      </TouchableOpacity>

      <View style={styles.buttons}>
        <TouchableOpacity
          style={styles.navButton}
          onPress={previousCard}
        >
          <Text style={styles.buttonText}>← Previous</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navButton}
          onPress={nextCard}
        >
          <Text style={styles.buttonText}>Next →</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.counter}>
        {index + 1} / {flashcards.length}
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2563EB",
    padding: 20,
    justifyContent: "center",
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 30,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 30,
    minHeight: 250,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },

  word: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#2563EB",
    textAlign: "center",
  },

  definition: {
    fontSize: 22,
    color: "#374151",
    textAlign: "center",
    lineHeight: 34,
  },

  tap: {
    marginTop: 30,
    color: "#6B7280",
    fontStyle: "italic",
  },

  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 30,
  },

  navButton: {
    backgroundColor: "#F59E0B",
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },

  counter: {
    textAlign: "center",
    color: "#FFFFFF",
    marginTop: 25,
    fontSize: 18,
    fontWeight: "bold",
  },
});