import React, { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet, Alert
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function RegisterScreen({ navigation }: any) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    if (!name || !email || !password) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    // ✅ Email validation
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      Alert.alert("Invalid Email", "Enter a valid email address");
      return;
    }

    try {
      const storedUsers = await AsyncStorage.getItem("users");
      let users = storedUsers ? JSON.parse(storedUsers) : [];

      // ❌ Check if user exists
      const userExists = users.find((u: any) => u.email === email);
      if (userExists) {
        Alert.alert("Error", "Account already exists");
        return;
      }

      // ✅ Save user
      users.push({ name, email, password });

      await AsyncStorage.setItem("users", JSON.stringify(users));

      Alert.alert("Success", "Registered successfully");

      navigation.replace("Login");

    } catch (error) {
      console.log("Register Error:", error);
    }
  };

  return (
    <LinearGradient colors={["#1B5E20", "#66BB6A"]} style={styles.container}>

      <Text style={styles.title}>🌿 PlantIQ</Text>
      <Text style={styles.subtitle}>Register</Text>

      <TextInput
        placeholder="Name"
        style={styles.input}
        onChangeText={setName}
      />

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

      <TouchableOpacity style={styles.btn} onPress={handleRegister}>
        <Text style={styles.btnText}>Register</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.link}>Already have account? Login</Text>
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
