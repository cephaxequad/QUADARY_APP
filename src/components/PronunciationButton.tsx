import * as Speech from "expo-speech";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

type Props = {
  word: string;
};

export default function PronunciationButton({
  word,
}: Props) {
  return (
    <TouchableOpacity
      style={styles.button}
      onPress={() => Speech.speak(word)}
    >
      <Text style={styles.text}>🔊 Listen</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#2563EB",
    padding: 12,
    borderRadius: 12,
    alignSelf: "flex-start",
    marginVertical: 10,
  },

  text: {
    color: "#fff",
    fontWeight: "bold",
  },
});