import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function DiseaseCard({ title, description }: { title: string, description: string }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "#fff", padding: 16, borderRadius: 10, marginVertical: 8 },
  title: { fontWeight: "bold", marginBottom: 4 },
});
