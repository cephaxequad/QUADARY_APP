import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import {
  Alert,
  Linking,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useTheme } from "../../src/context/ThemeContext";

const KEYS = {
  NOTIFICATIONS: "@quadary_notifications",
  SOUND: "@quadary_sound",
};

export default function SettingsScreen() {
  const { isDarkMode, toggleTheme, themeStyles } = useTheme(); 
  const [notifications, setNotifications] = useState(true);
  const [sound, setSound] = useState(true);

  useEffect(() => {
    async function loadPreferences() {
      try {
        const storedNotifications = await AsyncStorage.getItem(KEYS.NOTIFICATIONS);
        const storedSound = await AsyncStorage.getItem(KEYS.SOUND);

        if (storedNotifications !== null) setNotifications(JSON.parse(storedNotifications));
        if (storedSound !== null) setSound(JSON.parse(storedSound));
      } catch (error) {
        console.error("Failed to load user preferences.", error);
      }
    }

    loadPreferences();
  }, []);

  async function toggleNotifications(value: boolean) {
    setNotifications(value);
    try {
      await AsyncStorage.setItem(KEYS.NOTIFICATIONS, JSON.stringify(value));
    } catch (error) {
      Alert.alert("Error", "Could not save reminder preference.");
    }
  }

  async function toggleSound(value: boolean) {
    setSound(value);
    try {
      await AsyncStorage.setItem(KEYS.SOUND, JSON.stringify(value));
    } catch (error) {
      Alert.alert("Error", "Could not save audio preference.");
    }
  }

  // Updated handler featuring your target GitHub link
  function handleAboutPress() {
    Alert.alert(
      "About",
      "QUADARY APP\nVersion 1.0.0\n\nBuilt by Daniel Onyenwe.\nYour personal English learning companion.",
      [
        {
          text: "View GitHub",
          onPress: () => {
            Linking.openURL("https://github.com/cephaxequad/QUADARY_APP").catch(() =>
              Alert.alert("Error", "Could not load the repository link.")
            );
          },
        },
        {
          text: "Close",
          style: "cancel",
        },
      ]
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeStyles.background }]}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent} 
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.title, { color: isDarkMode ? "#60A5FA" : "#2563EB" }]}>
          ⚙️ Settings
        </Text>

        <TouchableOpacity 
          style={[styles.card, { backgroundColor: themeStyles.cardBackground }]}
          onPress={() => Alert.alert("Edit Profile", "Profile editing feature coming soon.")}
        >
          <Text style={[styles.text, { color: themeStyles.text }]}>👤 Edit Profile</Text>
        </TouchableOpacity>

        <View style={[styles.switchCard, { backgroundColor: themeStyles.cardBackground }]}>
          <Text style={[styles.text, { color: themeStyles.text }]}>🌙 Dark Mode</Text>
          <Switch
            value={isDarkMode}
            onValueChange={toggleTheme} 
            trackColor={{ false: "#D1D5DB", true: "#60A5FA" }}
            thumbColor={isDarkMode ? "#2563EB" : "#F3F4F6"}
          />
        </View>

        <View style={[styles.switchCard, { backgroundColor: themeStyles.cardBackground }]}>
          <Text style={[styles.text, { color: themeStyles.text }]}>🔔 Daily Reminder</Text>
          <Switch
            value={notifications}
            onValueChange={toggleNotifications}
            trackColor={{ false: "#D1D5DB", true: "#60A5FA" }}
            thumbColor={notifications ? "#2563EB" : "#F3F4F6"}
          />
        </View>

        <View style={[styles.switchCard, { backgroundColor: themeStyles.cardBackground }]}>
          <Text style={[styles.text, { color: themeStyles.text }]}>🔊 Sound Effects</Text>
          <Switch
            value={sound}
            onValueChange={toggleSound}
            trackColor={{ false: "#D1D5DB", true: "#60A5FA" }}
            thumbColor={sound ? "#2563EB" : "#F3F4F6"}
          />
        </View>

        <TouchableOpacity
          style={[styles.card, { backgroundColor: themeStyles.cardBackground }]}
          onPress={() => Alert.alert("Coming Soon", "Language settings are coming soon.")}
        >
          <Text style={[styles.text, { color: themeStyles.text }]}>🌍 Language</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, { backgroundColor: themeStyles.cardBackground }]}
          onPress={() => Alert.alert("Coming Soon", "Font size settings are coming soon.")}
        >
          <Text style={[styles.text, { color: themeStyles.text }]}>📖 Font Size</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, { backgroundColor: themeStyles.cardBackground }]}
          onPress={() => Alert.alert("Share", "Share feature coming soon.")}
        >
          <Text style={[styles.text, { color: themeStyles.text }]}>📤 Share QUADARY APP</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, { backgroundColor: themeStyles.cardBackground }]}
          onPress={() => Alert.alert("Rate App", "Thank you for your support!")}
        >
          <Text style={[styles.text, { color: themeStyles.text }]}>⭐ Rate App</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, { backgroundColor: themeStyles.cardBackground }]}
          onPress={handleAboutPress} 
        >
          <Text style={[styles.text, { color: themeStyles.text }]}>ℹ️ About QUADARY</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, { backgroundColor: themeStyles.cardBackground }]}
          onPress={() => Alert.alert("Help", "Help & Support coming soon.")}
        >
          <Text style={[styles.text, { color: themeStyles.text }]}>❓ Help & Support</Text>
        </TouchableOpacity>

        <Text style={[styles.version, { color: themeStyles.subText }]}>Version 1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { padding: 20, paddingBottom: 40 },
  title: { fontSize: 32, fontWeight: "bold", marginVertical: 20 },
  card: { padding: 18, borderRadius: 15, marginBottom: 15, elevation: 3, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.2, shadowRadius: 1.41 },
  switchCard: { padding: 18, borderRadius: 15, marginBottom: 15, flexDirection: "row", justifyContent: "space-between", alignItems: "center", elevation: 3, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.2, shadowRadius: 1.41 },
  text: { fontSize: 18, fontWeight: "600" },
  version: { marginTop: 30, marginBottom: 20, textAlign: "center", fontSize: 16 },
});
