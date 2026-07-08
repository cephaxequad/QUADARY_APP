import { StyleSheet, Text, View } from "react-native";

type Props = {
  title: string;
  text: string;
};

export default function DefinitionCard({
  title,
  text,
}: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>

      <Text style={styles.body}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 15,
    marginVertical: 10,
  },

  title: {
    fontWeight: "700",
    fontSize: 18,
    marginBottom: 8,
  },

  body: {
    fontSize: 17,
    lineHeight: 28,
  },
});