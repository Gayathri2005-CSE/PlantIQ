import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import i18n from "../translations/translations";

export default function AlertScreen() {
  const [alerts, setAlerts] = useState<any[]>([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    loadAlerts();
  }, []);

  const loadAlerts = async () => {
    const data = await AsyncStorage.getItem("alerts");
    if (data) setAlerts(JSON.parse(data));
  };

  // FILTER
  const getFiltered = () => {
    if (filter === "all") return alerts;
    return alerts.filter((a) =>
      a.prediction.toLowerCase().includes(filter)
    );
  };

  // DATE GROUPING
  const isToday = (date: string) => {
    const d = new Date(date);
    return d.toDateString() === new Date().toDateString();
  };

  const isYesterday = (date: string) => {
    const d = new Date(date);
    const y = new Date();
    y.setDate(y.getDate() - 1);
    return d.toDateString() === y.toDateString();
  };

  const filtered = getFiltered();
  const todayList = filtered.filter((a) => isToday(a.date));
  const yesterdayList = filtered.filter((a) => isYesterday(a.date));
  const olderList = filtered.filter(
    (a) => !isToday(a.date) && !isYesterday(a.date)
  );

  // DELETE
  const deleteAlert = async (index: number) => {
    const updated = [...alerts];
    updated.splice(index, 1);
    setAlerts(updated);
    await AsyncStorage.setItem("alerts", JSON.stringify(updated));
  };

  // ITEM
  const renderItem = (item: any, index: number) => {
    const pred = item.prediction.toLowerCase();

    let crop = "";
    let emoji = "🌿";

    if (pred.includes("tomato")) {
      crop = i18n.t("tomato");
      emoji = "🍅";
    } else if (pred.includes("chilli")) {
      crop = i18n.t("chilli");
      emoji = "🌶";
    } else if (pred.includes("groundnut")) {
      crop = i18n.t("groundnut");
      emoji = "🥜";
    }

    return (
      <View style={styles.card} key={index}>
        <Image source={{ uri: item.image }} style={styles.image} />

        <View style={{ flex: 1 }}>
          <Text style={styles.crop}>{emoji} {crop}</Text>
          <Text style={styles.disease}>
            ⚠️ {i18n.t(pred)}
          </Text>
          <Text style={styles.date}>
            {new Date(item.date).toLocaleString()}
          </Text>
        </View>

        <TouchableOpacity onPress={() => deleteAlert(index)}>
          <Ionicons name="trash-outline" size={22} color="gray" />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>

      {/* 🔥 HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          ⚠️ {i18n.t("alerts")}
        </Text>
      </View>

      {/* 🔥 FILTER BUTTONS */}
      <View style={styles.filterRow}>
        {[
          ["🌿", "all"],
          ["🍅", "tomato"],
          ["🌶", "chilli"],
          ["🥜", "groundnut"],
        ].map(([emoji, key]) => (
          <TouchableOpacity
            key={key}
            style={[
              styles.filterBox,
              filter === key && styles.activeBox,
            ]}
            onPress={() => setFilter(key)}
          >
            <Text style={styles.emoji}>{emoji}</Text>
            <Text
              style={[
                styles.filterText,
                filter === key && { color: "#fff" },
              ]}
            >
              {i18n.t(key)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* LIST */}
      <FlatList
        data={[{ type: "today" }, { type: "yesterday" }, { type: "older" }]}
        keyExtractor={(item) => item.type}
        renderItem={({ item }) => {
          if (item.type === "today" && todayList.length > 0) {
            return (
              <View>
                <Text style={styles.section}>{i18n.t("today")}</Text>
                {todayList.map((a, i) => renderItem(a, i))}
              </View>
            );
          }

          if (item.type === "yesterday" && yesterdayList.length > 0) {
            return (
              <View>
                <Text style={styles.section}>{i18n.t("yesterday")}</Text>
                {yesterdayList.map((a, i) => renderItem(a, i))}
              </View>
            );
          }

          if (item.type === "older" && olderList.length > 0) {
            return (
              <View>
                <Text style={styles.section}>Older</Text>
                {olderList.map((a, i) => renderItem(a, i))}
              </View>
            );
          }

          return null;
        }}
      />
    </View>
  );
}

// STYLES
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E8F5E9",
    padding: 10,
  },

  header: {
    alignItems: "center",
    marginBottom: 10,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2E7D32",
  },

  filterRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },

  filterBox: {
    width: "23%",
    backgroundColor: "#C8E6C9",
    padding: 10,
    borderRadius: 12,
    alignItems: "center",
  },

  activeBox: {
    backgroundColor: "#2E7D32",
  },

  emoji: {
    fontSize: 22,
  },

  filterText: {
    fontSize: 12,
    marginTop: 5,
    color: "#000",
  },

  section: {
    fontWeight: "bold",
    marginVertical: 10,
    fontSize: 16,
    color: "#2E7D32",
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 12,
    marginBottom: 10,
    alignItems: "center",
  },

  image: {
    width: 60,
    height: 60,
    borderRadius: 10,
    marginRight: 10,
  },

  crop: {
    fontWeight: "bold",
    color: "#2e7d32",
  },

  disease: {
    color: "red",
  },

  date: {
    fontSize: 12,
    color: "gray",
  },
});