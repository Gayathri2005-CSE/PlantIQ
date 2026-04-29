import React, { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet, Alert
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Enter email and password");
      return;
    }

    try {
      const storedUsers = await AsyncStorage.getItem("users");
      const users = storedUsers ? JSON.parse(storedUsers) : [];

      // ✅ Check user
      const user = users.find(
        (u: any) => u.email === email && u.password === password
      );

      if (!user) {
        Alert.alert("Login Failed", "No account found ❌");
        return;
      }

      // ✅ Save session
      await AsyncStorage.setItem("userEmail", user.email);
      await AsyncStorage.setItem("userName", user.name);

      Alert.alert("Success", "Login successful ✅");

      navigation.replace("HomeTabs");

    } catch (error) {
      console.log("Login Error:", error);
    }
  };

  return (
    <LinearGradient colors={["#1B5E20", "#66BB6A"]} style={styles.container}>

      <Text style={styles.title}>🌿 PlantIQ</Text>
      <Text style={styles.subtitle}>Login</Text>

      <TextInput
        placeholder="Email"
        style={styles.input}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        style={styles.input}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.btn} onPress={handleLogin}>
        <Text style={styles.btnText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Register")}>
        <Text style={styles.link}>Create Account</Text>
      </TouchableOpacity>

    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },

  title: {
    fontSize: 26,
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold"
  },

  subtitle: {
    color: "#fff",
    textAlign: "center",
    marginBottom: 20
  },

  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10
  },

  btn: {
    backgroundColor: "#2E7D32",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10
  },

  btnText: {
    color: "#fff",
    fontWeight: "bold"
  },

  link: {
    color: "#fff",
    textAlign: "center",
    marginTop: 15
  }
});
