import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import * as Speech from "expo-speech";
import { useLanguage } from "../context/LanguageContext";
import i18n from "../translations/translations";

export default function ResultScreen({ route }: any) {
  const { language } = useLanguage();
  const [speaking, setSpeaking] = useState(false);

  const {
    prediction,
    image,
    description_en,
    description_ta,
    treatment_en,
    treatment_ta,
    fertilizer_en,
    fertilizer_ta,
    routine_en,
    routine_ta,
  } = route.params;

  // 🔥 FORMAT FIX
  const formatKey = (text: string = "") =>
    text
      .toLowerCase()
      .replace(/_/g, " ")
      .replace(/-/g, " ")
      .replace("leafspot", "leaf spot")
      .replace("leafcurl", "leaf curl")
      .replace("earlyblight", "early blight")
      .replace("lateblight", "late blight")
      .replace(/\s+/g, " ")
      .trim();

  const translate = (text: string) => {
    const key = formatKey(text);
    const translated = i18n.t(key);
    return translated !== key
      ? translated
      : key.replace(/\b\w/g, (c) => c.toUpperCase());
  };

  // 🌍 LANGUAGE
  const description =
    language === "ta" ? description_ta : description_en;

  const treatment =
    language === "ta" ? treatment_ta : treatment_en;

  const fertilizer =
    language === "ta" ? fertilizer_ta : fertilizer_en;

  const routine =
    language === "ta" ? routine_ta : routine_en;

  // ✅ SAFE TEXT
  const safeText = (text: string) => {
    if (!text || text === "undefined") {
      return language === "ta"
        ? "தகவல் கிடைக்கவில்லை"
        : "No information available";
    }
    return text;
  };

  // 🎤 SPEAK (Tamil only)
  const speak = async () => {
    if (speaking) return;

    // ❌ English skip
    if (language !== "ta") return;

    setSpeaking(true);

    const text = `
    ${translate(prediction)}.
    ${safeText(description)}.
    ${safeText(treatment)}.
    ${safeText(fertilizer)}.
    ${safeText(routine)}.
    `;

    Speech.speak(text, {
      language: "ta-IN",
      pitch: 1.0,
      rate: 0.85,
      onDone: () => setSpeaking(false),
      onStopped: () => setSpeaking(false),
    });
  };

  // 🛑 STOP
  const stopSpeak = () => {
    Speech.stop();
    setSpeaking(false);
  };

  // 🔥 AUTO SPEAK ONLY ONCE (Tamil)
  useEffect(() => {
    if (language === "ta") {
      speak();
    }
  }, []);

  return (
    <View style={styles.container}>
      {/* 🌿 IMAGE */}
      <Image source={{ uri: image }} style={styles.image} />

      {/* 🌿 TITLE */}
      <Text style={styles.title}>
        🌿 {translate(prediction)}
      </Text>

      {/* 🎤 BUTTONS (Tamil only) */}
      {language === "ta" && (
        <View style={styles.voiceRow}>
          <TouchableOpacity style={styles.speakBtn} onPress={speak}>
            <Text style={styles.btnText}>🔊 கேள்</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.stopBtn} onPress={stopSpeak}>
            <Text style={styles.btnText}>⏹ நிறுத்து</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* 📦 CONTENT */}
      <View style={styles.card}>
        <ScrollView showsVerticalScrollIndicator={false}>

          <Text style={styles.heading}>
            📘 {i18n.t("description")}
          </Text>
          <Text style={styles.text}>{safeText(description)}</Text>

          <Text style={styles.heading}>
            💊 {i18n.t("treatment")}
          </Text>
          <Text style={styles.text}>{safeText(treatment)}</Text>

          <Text style={styles.heading}>
            🌾 {i18n.t("fertilizer")}
          </Text>
          <Text style={styles.text}>{safeText(fertilizer)}</Text>

          <Text style={styles.heading}>
            🔁 {i18n.t("routines")}
          </Text>
          <Text style={styles.text}>{safeText(routine)}</Text>

        </ScrollView>
      </View>
    </View>
  );
}

// 🎨 STYLES
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F8E9",
    padding: 15,
  },

  image: {
    width: "100%",
    height: 220,
    borderRadius: 15,
    marginBottom: 12,
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
    color: "#2E7D32",
  },

  voiceRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 10,
  },

  speakBtn: {
    backgroundColor: "#2E7D32",
    padding: 10,
    borderRadius: 10,
    marginRight: 10,
  },

  stopBtn: {
    backgroundColor: "#C62828",
    padding: 10,
    borderRadius: 10,
  },

  btnText: {
    color: "#fff",
    fontWeight: "bold",
  },

  card: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 16,
    elevation: 3,
  },

  heading: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#1B5E20",
    marginTop: 14,
  },

  text: {
    fontSize: 14,
    lineHeight: 22,
    color: "#333",
    marginTop: 5,
  },
});