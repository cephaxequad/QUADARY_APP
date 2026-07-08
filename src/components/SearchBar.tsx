import React from "react";
import {
    StyleSheet,
    TextInput,
    View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import Colors from "../styles/colors";

type Props = {
  value: string;
  onChangeText: (text: string) => void;
};

export default function SearchBar({
  value,
  onChangeText,
}: Props) {
  return (
    <View style={styles.container}>
      <Ionicons
        name="search"
        size={22}
        color={Colors.gray}
      />

      <TextInput
        placeholder="Search any English word..."
        placeholderTextColor={Colors.gray}
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    height: 55,
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
  },

  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 17,
  },
});