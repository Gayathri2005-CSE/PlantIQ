import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";

import { useLanguage } from "../context/LanguageContext";
import i18n from "../translations/translations";

export default function SettingsScreen() {
  const { language, changeLanguage } = useLanguage();

  // 🌙 DARK MODE
  const [darkMode, setDarkMode] = useState(false);

  // 🔔 NOTIFICATIONS
  const [notifications, setNotifications] = useState(true);

  // ================= LOAD SETTINGS =================
  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const dark = await AsyncStorage.getItem("darkMode");
      const notif = await AsyncStorage.getItem("notifications");
      const lang = await AsyncStorage.getItem("language");

      if (dark !== null) setDarkMode(dark === "true");
      if (notif !== null) setNotifications(notif === "true");

      // ✅ load saved language
      if (lang === "en" || lang === "ta") {
        changeLanguage(lang);
      }
    } catch (error) {
      console.log("Load error:", error);
    }
  };

  // ================= SAVE SETTINGS =================
  const saveSetting = async (key: string, value: any) => {
    try {
      await AsyncStorage.setItem(key, value.toString());
    } catch (error) {
      console.log("Save error:", error);
    }
  };

  // ================= TOGGLES =================
  const toggleDarkMode = () => {
    const value = !darkMode;
    setDarkMode(value);
    saveSetting("darkMode", value);
  };

  const toggleNotifications = () => {
    const value = !notifications;
    setNotifications(value);
    saveSetting("notifications", value);
  };

  // 🔥 LANGUAGE CHANGE FIXED
  const handleLanguageChange = (lang: any) => {
    changeLanguage(lang);          // 🌍 update global language
    saveSetting("language", lang); // 💾 save permanently
  };

  return (
    <View style={[styles.container, darkMode && styles.darkContainer]}>

      {/* TITLE */}
      <Text style={[styles.title, darkMode && { color: "#fff" }]}>
        ⚙️ {i18n.t("settings")}
      </Text>

      {/* DARK MODE */}
      <View style={styles.card}>
        <Ionicons name="moon" size={22} color="#333" />
        <Text style={styles.text}>{i18n.t("darkMode")}</Text>
        <Switch value={darkMode} onValueChange={toggleDarkMode} />
      </View>

      {/* NOTIFICATIONS */}
      <View style={styles.card}>
        <Ionicons name="notifications" size={22} color="#333" />
        <Text style={styles.text}>{i18n.t("notifications")}</Text>
        <Switch
          value={notifications}
          onValueChange={toggleNotifications}
        />
      </View>

      {/* LANGUAGE */}
      <View style={styles.languageBox}>
        <Ionicons name="language" size={22} color="#333" />
        <Text style={styles.text}>{i18n.t("language")}</Text>
      </View>

      <View style={styles.langButtons}>
        {/* ENGLISH */}
        <TouchableOpacity
          style={[
            styles.langBtn,
            language === "en" && styles.activeLang,
          ]}
          onPress={() => handleLanguageChange("en")}
        >
          <Text style={styles.langText}>
            {i18n.t("english")}
          </Text>
        </TouchableOpacity>

        {/* TAMIL */}
        <TouchableOpacity
          style={[
            styles.langBtn,
            language === "ta" && styles.activeLang,
          ]}
          onPress={() => handleLanguageChange("ta")}
        >
          <Text style={styles.langText}>
            {i18n.t("tamil")}
          </Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

// 🎨 STYLES
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E8F5E9",
    padding: 20,
  },

  darkContainer: {
    backgroundColor: "#121212",
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1B5E20",
    marginTop: 40,
    marginBottom: 20,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    justifyContent: "space-between",
  },

  text: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    fontWeight: "bold",
  },

  languageBox: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 10,
  },

  langButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  langBtn: {
    flex: 1,
    backgroundColor: "#4CAF50",
    padding: 12,
    margin: 5,
    borderRadius: 10,
    alignItems: "center",
  },

  activeLang: {
    backgroundColor: "#1B5E20",
  },

  langText: {
    color: "#fff",
    fontWeight: "bold",
  },
});