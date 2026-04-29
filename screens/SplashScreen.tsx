import React, { useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function SplashScreen({ navigation }: any) {

  useEffect(() => {
    setTimeout(() => {
      navigation.replace("Login"); 
    }, 2500); // 2.5 sec
  }, []);

  return (
    <LinearGradient colors={["#1B5E20", "#66BB6A"]} style={styles.container}>
      
      <Text style={styles.logo}>🌿</Text>

      <Text style={styles.title}>PlantIQ</Text>

      <Text style={styles.subtitle}>
        AI Powered Plant Diagnostics
      </Text>

      <Text style={styles.loading}>Loading...</Text>

    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  logo: {
    fontSize: 60,
    marginBottom: 10,
  },

  title: {
    fontSize: 28,
    color: "#fff",
    fontWeight: "bold",
  },

  subtitle: {
    color: "#E8F5E9",
    marginTop: 5,
  },

  loading: {
    position: "absolute",
    bottom: 50,
    color: "#fff",
  },
});