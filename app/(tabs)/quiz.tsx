import { useState } from "react";
import {
    Alert,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const questions = [
  {
    word: "Ephemeral",
    options: [
      "Lasting forever",
      "Lasting a short time",
      "Very expensive",
      "Very beautiful",
    ],
    answer: "Lasting a short time",
  },
  {
    word: "Benevolent",
    options: [
      "Kind and generous",
      "Very angry",
      "Fast runner",
      "Dangerous",
    ],
    answer: "Kind and generous",
  },
  {
    word: "Meticulous",
    options: [
      "Careless",
      "Very detailed",
      "Very tall",
      "Very funny",
    ],
    answer: "Very detailed",
  },
  {
    word: "Resilient",
    options: [
      "Easily broken",
      "Able to recover quickly",
      "Very old",
      "Very expensive",
    ],
    answer: "Able to recover quickly",
  },
];

export default function QuizScreen() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);

  function checkAnswer(option: string) {
    if (option === questions[current].answer) {
      setScore(score + 1);
      Alert.alert("✅ Correct!");
    } else {
      Alert.alert(
        "❌ Wrong",
        `Correct Answer:\n${questions[current].answer}`
      );
    }

    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      Alert.alert(
        "Quiz Finished 🎉",
        `Your Score: ${score + (option === questions[current].answer ? 1 : 0)} / ${questions.length}`
      );

      setCurrent(0);
      setScore(0);
    }
  }

  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.title}>
        🧠 Vocabulary Quiz
      </Text>

      <Text style={styles.score}>
        Score: {score}
      </Text>

      <View style={styles.card}>

        <Text style={styles.question}>
          What does "{questions[current].word}" mean?
        </Text>

        {questions[current].options.map((item) => (
          <TouchableOpacity
            key={item}
            style={styles.option}
            onPress={() => checkAnswer(item)}
          >
            <Text style={styles.optionText}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2563EB",
    padding: 20,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 40,
  },

  score: {
    color: "#FFFFFF",
    fontSize: 20,
    textAlign: "center",
    marginTop: 10,
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
  },

  question: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 25,
  },

  option: {
    backgroundColor: "#3B82F6",
    padding: 16,
    borderRadius: 12,
    marginBottom: 15,
  },

  optionText: {
    color: "#FFFFFF",
    fontSize: 18,
    textAlign: "center",
    fontWeight: "bold",
  },
});