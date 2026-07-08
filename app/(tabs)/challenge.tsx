import { useState } from "react";
import {
    Alert,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const dailyWords = [
  {
    word: "Resilience",
    definition:
      "The ability to recover quickly from difficulties.",
  },
  {
    word: "Integrity",
    definition:
      "The quality of being honest and having strong moral principles.",
  },
  {
    word: "Curiosity",
    definition:
      "A strong desire to know or learn something.",
  },
  {
    word: "Innovation",
    definition:
      "The introduction of new ideas or methods.",
  },
  {
    word: "Harmony",
    definition:
      "Agreement or peaceful coexistence.",
  },
];

export default function DailyChallengeScreen() {
  const today =
    new Date().getDate() % dailyWords.length;

  const challenge = dailyWords[today];

  const [completed, setCompleted] = useState(false);

  function completeChallenge() {
    setCompleted(true);

    Alert.alert(
      "🎉 Well Done!",
      "Today's challenge has been completed."
    );
  }

  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.title}>
        🏆 Daily Challenge
      </Text>

      <View style={styles.card}>

        <Text style={styles.word}>
          {challenge.word}
        </Text>

        <Text style={styles.definition}>
          {challenge.definition}
        </Text>

        {!completed ? (
          <TouchableOpacity
            style={styles.button}
            onPress={completeChallenge}
          >
            <Text style={styles.buttonText}>
              Mark as Learned
            </Text>
          </TouchableOpacity>
        ) : (
          <Text style={styles.success}>
            ✅ Completed Today
          </Text>
        )}

      </View>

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
    padding: 25,
  },

  word: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#2563EB",
    textAlign: "center",
  },

  definition: {
    marginTop: 20,
    fontSize: 20,
    lineHeight: 32,
    color: "#374151",
    textAlign: "center",
  },

  button: {
    backgroundColor: "#10B981",
    marginTop: 30,
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },

  success: {
    marginTop: 30,
    textAlign: "center",
    color: "#10B981",
    fontSize: 20,
    fontWeight: "bold",
  },
});