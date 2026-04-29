import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

import i18n from "../translations/translations";
import { useLanguage } from "../context/LanguageContext";

export default function AboutScreen() {
  const { language } = useLanguage();

  return (
    <LinearGradient colors={["#1B5E20", "#66BB6A"]} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>

        {/* HEADER */}
        <Text style={styles.title}>🌿 PlantIQ</Text>
        <Text style={styles.subtitle}>
          {language === "ta"
            ? "AI இயங்கும் தாவர நோய் கண்டறிதல்"
            : "AI Powered Plant Diagnostics"}
        </Text>

        {/* ABOUT */}
        <View style={styles.card}>
          <Text style={styles.heading}>
            {language === "ta" ? "பற்றி" : "About"}
          </Text>

          <Text style={styles.text}>
            {language === "ta"
              ? "PlantIQ என்பது AI அடிப்படையிலான மொபைல் பயன்பாடு ஆகும். இது விவசாயிகள் தங்கள் செடிகளில் உள்ள நோய்களை உடனடியாக கண்டறிய உதவுகிறது. பயனர் படம் எடுத்து அல்லது பதிவேற்றி துல்லியமான முடிவுகளை பெறலாம்."
              : "PlantIQ is an AI-powered mobile application that helps farmers detect plant diseases instantly using images. Users can capture or upload plant leaf images and receive accurate disease predictions."}
          </Text>
        </View>

        {/* FEATURES */}
        <View style={styles.card}>
          <Text style={styles.heading}>
            {language === "ta" ? "அம்சங்கள்" : "Features"}
          </Text>

          <View style={styles.grid}>
            <View style={styles.box}>
              <Text style={styles.icon}>📸</Text>
              <Text>{language === "ta" ? "படம் எடு" : "Capture"}</Text>
            </View>

            <View style={styles.box}>
              <Text style={styles.icon}>🖼</Text>
              <Text>{language === "ta" ? "பதிவேற்று" : "Upload"}</Text>
            </View>

            <View style={styles.box}>
              <Text style={styles.icon}>🤖</Text>
              <Text>{language === "ta" ? "AI கண்டறிதல்" : "AI Detection"}</Text>
            </View>

            <View style={styles.box}>
              <Text style={styles.icon}>⚡</Text>
              <Text>{language === "ta" ? "விரைவு முடிவு" : "Fast Result"}</Text>
            </View>
          </View>
        </View>

        {/* SUPPORTED CROPS */}
        <View style={styles.card}>
          <Text style={styles.heading}>
            {language === "ta" ? "ஆதரவு பயிர்கள்" : "Supported Crops"}
          </Text>

          {/* TOP ROW */}
          <View style={styles.row}>
            <View style={styles.cropBox}>
              <Text style={styles.icon}>🌶</Text>
              <Text>{i18n.t("chilli")}</Text>
            </View>

            <View style={styles.cropBox}>
              <Text style={styles.icon}>🍅</Text>
              <Text>{i18n.t("tomato")}</Text>
            </View>
          </View>

          {/* CENTER */}
          <View style={styles.centerRow}>
            <View style={styles.cropBox}>
              <Text style={styles.icon}>🥜</Text>
              <Text>{i18n.t("groundnut")}</Text>
            </View>
          </View>
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            {language === "ta" ? "பதிப்பு 1.0.0" : "Version 1.0.0"}
          </Text>
          <Text style={styles.footerText}>
            {language === "ta"
              ? "PlantIQ உருவாக்கப்பட்டது 🌱"
              : "Developed by PlantIQ 🌱"}
          </Text>
        </View>

      </ScrollView>
    </LinearGradient>
  );
}

// 🎨 STYLES
const styles = StyleSheet.create({
  container: {
    padding: 20,
  },

  title: {
    fontSize: 26,
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 40,
  },

  subtitle: {
    color: "#E8F5E9",
    textAlign: "center",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    elevation: 3,
  },

  heading: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
  },

  text: {
    fontSize: 14,
    lineHeight: 20,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  box: {
    width: "47%",
    backgroundColor: "#F1F8E9",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 10,
  },

  icon: {
    fontSize: 22,
    marginBottom: 5,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  centerRow: {
    alignItems: "center",
  },

  cropBox: {
    width: "45%",
    backgroundColor: "#F1F8E9",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  footer: {
    marginTop: 10,
    alignItems: "center",
  },

  footerText: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 13,
  },
});
