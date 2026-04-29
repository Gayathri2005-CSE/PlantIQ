import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Alert,
  ActivityIndicator,  
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { useLanguage } from "../context/LanguageContext";
import i18n from "../translations/translations";

export default function HomeScreen({ navigation }: any) {
  const [recent, setRecent] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const { language, changeLanguage } = useLanguage();

  useEffect(() => {
    loadRecent();

    (async () => {
      await ImagePicker.requestCameraPermissionsAsync();
      await ImagePicker.requestMediaLibraryPermissionsAsync();
    })();
  }, []);

  const loadRecent = async () => {
    const data = await AsyncStorage.getItem("recentScan");
    if (data) setRecent(JSON.parse(data));
  };

  // CAMERA
const openCamera = async () => {
    const res = await ImagePicker.launchCameraAsync({ quality: 1 });
    if (!res.canceled) uploadImage(res.assets[0].uri);
  };

  // UPLOAD
  const pickImage = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({ quality: 1 });
    if (!res.canceled) uploadImage(res.assets[0].uri);
  };

  // SAVE PLANTS
  const saveToPlants = async (scan: any) => {
    const stored = await AsyncStorage.getItem("plants");
    let plants = stored ? JSON.parse(stored) : [];

    let type = "Unknown";
    const pred = scan.prediction.toLowerCase();

    if (pred.includes("tomato")) type = "Tomato";
    else if (pred.includes("chilli")) type = "Chilli";
    else if (pred.includes("groundnut")) type = "Groundnut";

    const existing = plants.find((p: any) => p.type === type);

    if (existing) {
      existing.history.push(scan);
    } else {
      plants.push({
        id: Date.now().toString(),
        type,
        history: [scan],
      });
    }

    await AsyncStorage.setItem("plants", JSON.stringify(plants));
  };

  // FORMAT
  const formatKey = (text: string = "") =>
    text.toLowerCase().replace(/_/g, " ").trim();

  // API
  const uploadImage = async (uri: string) => {
    try {
      setLoading(true);

      const formData = new FormData();
      const fileUri =
        Platform.OS === "android" ? uri : uri.replace("file://", "");

      formData.append("image", {
        uri: fileUri,
        name: "photo.jpg",
        type: "image/jpeg",
      } as any);

      const res = await fetch(
        "https://plantiq-backend.onrender.com/predict",
        {
          method: "POST",
          body: formData,
        }
      );

      if (!res.ok) throw new Error("API Failed");

      const data = await res.json();

      const resultData = {
        prediction: data.prediction || "unknown",
        image: uri,
        date: new Date().toISOString(),

        description_en: data.description_en || "",
        description_ta: data.description_ta || "",
        treatment_en: data.treatment_en || "",
        treatment_ta: data.treatment_ta || "",
        fertilizer_en: data.fertilizer_en || "",
        fertilizer_ta: data.fertilizer_ta || "",
        routine_en: data.routine_en || "",
        routine_ta: data.routine_ta || "",
      };

      await AsyncStorage.setItem("recentScan", JSON.stringify(resultData));
      setRecent(resultData);

      await saveToPlants(resultData);

      if (!resultData.prediction.toLowerCase().includes("healthy")) {
        const storedAlerts = await AsyncStorage.getItem("alerts");
        let alerts = storedAlerts ? JSON.parse(storedAlerts) : [];
        alerts.unshift(resultData);
        await AsyncStorage.setItem("alerts", JSON.stringify(alerts));
      }

      navigation.navigate("Result", resultData);

    } catch (err) {
      Alert.alert("Error", "API not working");
    } finally {
      setLoading(false);
    }
  };

  // CROPS
  const crops = [
    { emoji: "🍅", name: i18n.t("tomato") },
    { emoji: "🌶", name: i18n.t("chilli") },
    { emoji: "🥜", name: i18n.t("groundnut") },
  ];

  return (
    <LinearGradient colors={["#1B5E20", "#66BB6A"]} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>

        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.logo}>🌿 PlantIQ</Text>

          <View style={styles.toggleWrapper}>
            <TouchableOpacity
              style={[styles.toggleBtn, language === "en" && styles.activeToggle]}
              onPress={() => changeLanguage("en")}
            >
              <Text style={styles.toggleText}>EN</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.toggleBtn, language === "ta" && styles.activeToggle]}
              onPress={() => changeLanguage("ta")}
            >
              <Text style={styles.toggleText}>தமிழ்</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* WELCOME */}
        <Text style={styles.tagline}>{i18n.t("tagline")}</Text>

        <Text style={styles.welcome}>
          {i18n.t("welcome")} 👋{"\n"}
          {i18n.t("scanPlant")}
        </Text>

        {/* QUICK SCAN */}
        <View style={styles.card}>
          <Text style={styles.title}>{i18n.t("quickScan")}</Text>

          <View style={styles.row}>
            <TouchableOpacity style={styles.scanBtn} onPress={openCamera}>
              <Ionicons name="camera-outline" size={28} />
              <Text>{i18n.t("scan")}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.scanBtn} onPress={pickImage}>
              <Ionicons name="image-outline" size={28} />
              <Text>{i18n.t("upload")}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* DASHBOARD */}
        <Text style={styles.section}>{i18n.t("dashboard")}</Text>

        <View style={styles.grid}>
          <TouchableOpacity style={styles.box} onPress={() => navigation.navigate("MyPlants")}>
            <Ionicons name="leaf-outline" size={26} />
            <Text>{i18n.t("myPlants")}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.box} onPress={() => navigation.navigate("History")}>
            <Ionicons name="time-outline" size={26} />
            <Text>{i18n.t("history")}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.box} onPress={() => navigation.navigate("Analytics")}>
            <Ionicons name="bar-chart-outline" size={26} />
            <Text>{i18n.t("analytics")}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.box} onPress={() => navigation.navigate("Alerts")}>
            <Ionicons name="alert-circle-outline" size={26} />
            <Text>{i18n.t("alerts")}</Text>
          </TouchableOpacity>
        </View>

          {/* ABOUT BUTTON */}
<TouchableOpacity
  style={styles.aboutBtn}
  onPress={() => navigation.navigate("About")}
>
  <Text style={styles.aboutText}>
    {i18n.t("about")}
  </Text>
</TouchableOpacity>

        {/* RECENT */}
        <Text style={styles.section}>{i18n.t("recentScan")}</Text>

        {recent ? (
          <View style={styles.recent}>
            <Image source={{ uri: recent.image }} style={styles.image} />
            <Text>{i18n.t(formatKey(recent.prediction))}</Text>
          </View>
        ) : (
          <Text style={styles.lightText}>{i18n.t("noScans")}</Text>
        )}

        {/* CROPS */}
        <Text style={styles.section}>{i18n.t("supportedCrops")}</Text>

        <View style={styles.cropGrid}>
          {crops.map((c, i) => (
            <View key={i} style={styles.cropCard}>
              <Text style={styles.cropIcon}>{c.emoji}</Text>
              <Text style={styles.cropText}>{c.name}</Text>
            </View>
          ))}
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Version 1.0.0</Text>
          <Text style={styles.footerText}>PlantIQ 🌱</Text>
        </View>

      </ScrollView>

      {loading && (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#fff" />
          <Text style={{ color: "#fff", marginTop: 10 }}>
            Scanning Plant...
          </Text>
        </View>
      )}
    </LinearGradient>
  );
}
// STYLES
const styles = StyleSheet.create({
  container: { padding: 20 },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 40,
  },

  logo: { fontSize: 26, color: "#fff", fontWeight: "bold" },

  toggleWrapper: {
    flexDirection: "row",
    backgroundColor: "#ffffff30",
    borderRadius: 20,
    padding: 3,
  },

  toggleBtn: { paddingHorizontal: 12, paddingVertical: 6 },

  activeToggle: { backgroundColor: "#fff", borderRadius: 20 },

  toggleText: { color: "#1B5E20", fontWeight: "bold" },

  tagline: { color: "#E8F5E9", marginVertical: 10 },

  welcome: { color: "#fff", marginBottom: 20 },

  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
  },

  title: { fontWeight: "bold", marginBottom: 10 },

  row: { flexDirection: "row", justifyContent: "space-between" },

  scanBtn: {
    backgroundColor: "#E8F5E9",
    flex: 1,
    marginHorizontal: 5,
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
  },

  section: { color: "#fff", marginVertical: 10, fontWeight: "bold" },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  box: {
    width: "47%",
    backgroundColor: "#E8F5E9",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 10,
  },

  recent: {
    backgroundColor: "#E8F5E9",
    padding: 10,
    borderRadius: 10,
  },

  image: { width: "100%", height: 120, borderRadius: 10 },

  lightText: { color: "#ddd" },

  cropGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  cropCard: {
    width: "30%",
    backgroundColor: "#E8F5E9",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
  },

  cropIcon: { fontSize: 26 },

  cropText: { marginTop: 5, fontWeight: "normal" },

  footer: { marginTop: 20, alignItems: "center" },

  footerText: { color: "#ddd" },

  loader: {
    position: "absolute",
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#00000080",
  },

  aboutBtn: {
  backgroundColor: "#2E7D32",
  paddingVertical: 15,
  borderRadius: 20,
  alignItems: "center",
  marginVertical: 20,
  width: "100%",
},

aboutText: {
  color: "#f5eeee",
  fontSize: 16,
  fontWeight: "bold",
},
});