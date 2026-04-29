import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LineChart, PieChart } from "react-native-chart-kit";
import i18n from "../translations/translations";

const screenWidth = Dimensions.get("window").width;

export default function AnalyticsScreen() {
  const [scans, setScans] = useState<any[]>([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const stored = await AsyncStorage.getItem("plants");
    if (stored) {
      const plants = JSON.parse(stored);
      let all: any[] = [];

      plants.forEach((p: any) => {
        all = [...all, ...p.history];
      });

      setScans(all);
    }
  };

  // ================= FILTER =================
  const filtered = scans.filter((s) => {
    if (filter === "all") return true;
    return s.prediction.toLowerCase().includes(filter);
  });

  // ================= PIE =================
  const healthy = filtered.filter((s) =>
    s.prediction.toLowerCase().includes("healthy")
  ).length;

  const diseased = filtered.length - healthy;

  const pieData =
    filtered.length === 0
      ? [
          {
            name: "No Data",
            population: 1,
            color: "#ccc",
            legendFontColor: "#333",
            legendFontSize: 13,
          },
        ]
      : [
          {
            name: i18n.t("healthy"),
            population: healthy,
            color: "green",
            legendFontColor: "#333",
            legendFontSize: 13,
          },
          {
            name: i18n.t("diseased"),
            population: diseased,
            color: "red",
            legendFontColor: "#333",
            legendFontSize: 13,
          },
        ];

  // ================= WEEKLY =================
  const weekly = new Array(7).fill(0);
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  filtered.forEach((s) => {
    const d = new Date(s.date).getDay();
    weekly[d]++;
  });

  // ================= MONTHLY =================
  const monthly = new Array(12).fill(0);
  const months = [
    "Jan","Feb","Mar","Apr","May","Jun",
    "Jul","Aug","Sep","Oct","Nov","Dec"
  ];

  filtered.forEach((s) => {
    const m = new Date(s.date).getMonth();
    monthly[m]++;
  });

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      {/* 🔥 HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          📈 {i18n.t("analytics")}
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
              styles.filterBtn,
              filter === key && styles.activeBtn,
            ]}
            onPress={() => setFilter(key)}
          >
            <Text style={styles.icon}>{emoji}</Text>
            <Text
              style={[
                styles.label,
                filter === key && { color: "#fff" }, // ✅ FIX
              ]}
            >
              {i18n.t(key)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* 📊 PIE */}
      <Text style={styles.title}>{i18n.t("overall")}</Text>

      <PieChart
        data={pieData}
        width={screenWidth - 20}
        height={200}
        chartConfig={chartConfig}
        accessor="population"
        backgroundColor="transparent"
        paddingLeft="10"
        absolute
      />

      {/* 📈 WEEKLY */}
      <Text style={styles.title}>{i18n.t("weeklyScans")}</Text>

      <LineChart
        data={{
          labels: days,
          datasets: [{ data: weekly }],
        }}
        width={screenWidth - 20}
        height={220}
        chartConfig={chartConfig}
        bezier
        style={styles.chart}
      />

      {/* 📅 MONTHLY */}
      <Text style={styles.title}>{i18n.t("monthlyScans") || "Monthly"}</Text>

      <LineChart
        data={{
          labels: months,
          datasets: [{ data: monthly }],
        }}
        width={screenWidth - 20}
        height={220}
        chartConfig={chartConfig}
        bezier
        style={styles.chart}
      />

      {/* 🤖 MODEL */}
      <Text style={styles.title}>{i18n.t("modelPerformance")}</Text>

      <View style={styles.modelCard}>
        <Text style={styles.modelText}>YOLO → 92%</Text>
        <Text style={styles.modelText}>MobileNet → 85%</Text>
        <Text style={styles.best}>{i18n.t("bestModel")}</Text>
      </View>

    </ScrollView>
  );
}

// ================= CONFIG =================
const chartConfig = {
  backgroundGradientFrom: "#ffffff",
  backgroundGradientTo: "#ffffff",
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(46,125,50, ${opacity})`,
  labelColor: () => "#333",
  propsForDots: {
    r: "4",
    strokeWidth: "2",
    stroke: "#2E7D32",
  },
};

// ================= STYLES =================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F8E9",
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

  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2E7D32",
    marginVertical: 10,
  },

  filterRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },

  filterBtn: {
    backgroundColor: "#E8F5E9",
    padding: 10,
    borderRadius: 12,
    alignItems: "center",
    width: "23%",
  },

  activeBtn: {
    backgroundColor: "#2E7D32",
  },

  icon: { fontSize: 20 },

  label: {
    fontSize: 12,
    color: "#000",
  },

  chart: {
    borderRadius: 12,
    marginBottom: 10,
  },

  modelCard: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
  },

  modelText: {
    fontSize: 14,
    marginBottom: 5,
  },

  best: {
    marginTop: 10,
    color: "#2E7D32",
    fontWeight: "bold",
  },
});