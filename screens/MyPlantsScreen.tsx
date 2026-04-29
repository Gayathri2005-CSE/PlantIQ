import React, { useState, useCallback, useLayoutEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";

import i18n from "../translations/translations";
import { useLanguage } from "../context/LanguageContext";

export default function MyPlantsScreen({ navigation }: any) {
  const [plants, setPlants] = useState<any[]>([]);
  const [filter, setFilter] = useState("All");

  const { language } = useLanguage();

  // =========================
  // 🔥 HEADER TRANSLATION FIX
  // =========================
  useLayoutEffect(() => {
    navigation.setOptions({
      title: i18n.t("myPlants"),
    });
  }, [language]);

  // =========================
  // 🔄 LOAD DATA
  // =========================
  useFocusEffect(
    useCallback(() => {
      loadPlants();
    }, [])
  );

  const loadPlants = async () => {
    try {
      const data = await AsyncStorage.getItem("plants");

      if (data) {
        const parsed = JSON.parse(data);

        // sort latest first
        parsed.forEach((p: any) => {
          if (p.history) {
            p.history.sort(
              (a: any, b: any) =>
                new Date(b.date).getTime() - new Date(a.date).getTime()
            );
          }
        });

        setPlants(parsed);
      } else {
        setPlants([]);
      }
    } catch (e) {
      console.log(e);
    }
  };

  // =========================
  // 🔍 FILTER
  // =========================
  const filteredPlants =
    filter === "All"
      ? plants
      : plants.filter((p) => p.type === filter);

  const filters = ["All", "Tomato", "Chilli", "Groundnut"];

  // =========================
  // 🌿 EMOJI
  // =========================
  const getEmoji = (type: string) => {
    if (type === "Tomato") return "🍅";
    if (type === "Chilli") return "🌶";
    if (type === "Groundnut") return "🥜";
    return "🌿";
  };

  // =========================
  // 🔧 FORMAT FIX (VERY IMPORTANT)
  // =========================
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

  // =========================
  // 🌍 TRANSLATE
  // =========================
  const translateDisease = (text: string) => {
    const key = formatKey(text);
    const value = i18n.t(key);

    return value !== key
      ? value
      : key.replace(/\b\w/g, (c) => c.toUpperCase());
  };

  // =========================
  // 👉 OPEN RESULT
  // =========================
  const openResult = (scan: any) => {
    navigation.navigate("Result", {
      prediction: scan.prediction,
      image: scan.image,

      description_en: scan.description_en,
      description_ta: scan.description_ta,

      treatment_en: scan.treatment_en,
      treatment_ta: scan.treatment_ta,

      fertilizer_en: scan.fertilizer_en,
      fertilizer_ta: scan.fertilizer_ta,

      routine_en: scan.routine_en,
      routine_ta: scan.routine_ta,
    });
  };

  return (
    <View style={styles.container}>

      {/* 🌿 TITLE */}
      <Text style={styles.title}>
        🌿 {i18n.t("myPlants")}
      </Text>

      {/* 🔘 FILTER */}
      <View style={styles.row}>
        {filters.map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.btn,
              filter === item && styles.activeBtn,
            ]}
            onPress={() => setFilter(item)}
          >
            <Text style={styles.icon}>
              {item === "All" ? "📦" : getEmoji(item)}
            </Text>

            <Text
              style={[
                styles.btnText,
                filter === item && { color: "#fff" },
                language === "ta" && { fontSize: 11 },
              ]}
            >
              {i18n.t(item.toLowerCase())}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* EMPTY */}
      {filteredPlants.length === 0 ? (
        <Text style={styles.empty}>
          {i18n.t("noPlants")}
        </Text>
      ) : (
        <FlatList
          data={filteredPlants}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.card}>

              {/* 🌿 TYPE */}
              <Text style={styles.name}>
                {getEmoji(item.type)}{" "}
                {i18n.t(item.type.toLowerCase())}
              </Text>

              {/* 📸 HISTORY */}
              {item.history?.map((scan: any, index: number) => (
                <TouchableOpacity
                  key={index}
                  style={styles.scanBox}
                  onPress={() => openResult(scan)}
                >
                  <Image
                    source={{ uri: scan.image }}
                    style={styles.image}
                  />

                  {/* ✅ TRANSLATED DISEASE */}
                  <Text style={styles.prediction}>
                    {translateDisease(scan.prediction)}
                  </Text>

                  {/* ✅ DATE */}
                  <Text style={styles.date}>
                    {new Date(scan.date).toLocaleString("en-IN")}
                  </Text>
                </TouchableOpacity>
              ))}

            </View>
          )}
        />
      )}
    </View>
  );
}

// =========================
// 🎨 STYLES
// =========================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F8E9",
    padding: 15,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#2E7D32",
    marginBottom: 10,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 10,
  },

  btn: {
    backgroundColor: "#C8E6C9",
    paddingVertical: 10,
    borderRadius: 10,
    width: "24%",
    alignItems: "center",
  },

  activeBtn: {
    backgroundColor: "#2E7D32",
  },

  icon: {
    fontSize: 18,
    marginBottom: 2,
  },

  btnText: {
    fontWeight: "600",
    fontSize: 13,
    color: "#1B5E20",
  },

  empty: {
    textAlign: "center",
    marginTop: 20,
    color: "#555",
  },

  card: {
    backgroundColor: "#E8F5E9",
    padding: 12,
    borderRadius: 15,
    marginBottom: 15,
  },

  name: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },

  scanBox: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 12,
    marginBottom: 10,
  },

  image: {
    width: "100%",
    height: 120,
    borderRadius: 10,
  },

  prediction: {
    marginTop: 5,
    fontWeight: "600",
    color: "#2E7D32",
  },

  date: {
    fontSize: 12,
    color: "#777",
  },
});