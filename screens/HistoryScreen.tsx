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
import i18n from "../translations/translations";

export default function HistoryScreen() {
  const [data, setData] = useState<any[]>([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const stored = await AsyncStorage.getItem("plants");
    if (stored) {
      const plants = JSON.parse(stored);
      let allHistory: any[] = [];

      plants.forEach((p: any) => {
        allHistory = [...allHistory, ...p.history];
      });

      setData(allHistory.reverse());
    }
  };

  const formatKey = (text: string = "") =>
    text.toLowerCase().replace(/_/g, " ").trim();

  const isToday = (date: string) => {
    const d = new Date(date);
    const today = new Date();
    return d.toDateString() === today.toDateString();
  };

  const isYesterday = (date: string) => {
    const d = new Date(date);
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    return d.toDateString() === yesterday.toDateString();
  };

  const getFiltered = () => {
    if (filter === "all") return data;
    return data.filter((item) =>
      item.prediction.toLowerCase().includes(filter)
    );
  };

  const groupedData = () => {
    const filtered = getFiltered();

    const today = filtered.filter((i) => isToday(i.date));
    const yesterday = filtered.filter((i) => isYesterday(i.date));
    const older = filtered.filter(
      (i) => !isToday(i.date) && !isYesterday(i.date)
    );

    return [
      { id: "today", title: i18n.t("today"), data: today },
      { id: "yesterday", title: i18n.t("yesterday"), data: yesterday },
      { id: "older", title: "Older", data: older },
    ];
  };

  return (
    <View style={styles.container}>

      {/* 🔥 HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          🕒 {i18n.t("history")}
        </Text>
      </View>

      {/* 🔥 FILTER */}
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
              styles.box,
              filter === key && styles.activeBox, // ✅ highlight
            ]}
            onPress={() => setFilter(key)}
          >
            <Text style={styles.emoji}>{emoji}</Text>
            <Text style={styles.text}>{i18n.t(key)}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* 🔥 LIST */}
      <FlatList
        data={groupedData()}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) =>
          item.data.length > 0 && (
            <View>
              <Text style={styles.section}>{item.title}</Text>

              {item.data.map((entry: any) => (
                <View key={entry.date} style={styles.card}>
                  <Image source={{ uri: entry.image }} style={styles.image} />

                  <View style={{ flex: 1 }}>
                    <Text style={styles.title}>
                      {i18n.t(formatKey(entry.prediction))}
                    </Text>

                    <Text style={styles.date}>
                      {new Date(entry.date).toLocaleString()}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          )
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E8F5E9",
    padding: 15,
  },

  /* HEADER */
  header: {
    alignItems: "center",
    marginBottom: 10,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2E7D32",
  },

  /* FILTER */
  filterRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },

  box: {
    width: "22%",
    backgroundColor: "#C8E6C9",
    padding: 10,
    borderRadius: 12,
    alignItems: "center",
  },

  activeBox: {
    backgroundColor: "#2E7D32",
  },

  emoji: { fontSize: 22 },

  text: {
    fontSize: 12,
    marginTop: 5,
    textAlign: "center",
    color: "#000",
  },

  /* SECTION */
  section: {
    fontSize: 16,
    fontWeight: "bold",
    marginVertical: 10,
    color: "#2E7D32",
  },

  /* CARD */
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 12,
    marginBottom: 10,
    alignItems: "center",
    elevation: 2,
  },

  image: {
    width: 70,
    height: 70,
    borderRadius: 10,
    marginRight: 10,
  },

  title: {
    fontWeight: "bold",
    color: "#2E7D32",
  },

  date: {
    fontSize: 12,
    color: "gray",
  },
});