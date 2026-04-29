import React, { useState } from "react";
import {
  View,
  Button,
  Image,
  Alert,
  StyleSheet,
  Text,
} from "react-native";
import * as ImagePicker from "expo-image-picker";

export default function ScanPlantScreen({ navigation }: any) {
  const [image, setImage] = useState<string | null>(null);

  // 📡 SEND IMAGE TO BACKEND
  const uploadImage = async (uri: string) => {
    const formData = new FormData();

    formData.append("image", {
      uri,
      name: "photo.jpg",
      type: "image/jpeg",
    } as any);

    try {
      const res = await fetch("https://your-api-url/predict", {
        method: "POST",
        body: formData,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      const data = await res.json();

      console.log("RESULT:", data);

      // 👉 GO TO RESULT SCREEN
      navigation.navigate("Result", data);

    } catch (error) {
      console.log("API Error:", error);
      Alert.alert("Error", "Failed to get result");
    }
  };

  // 📷 OPEN CAMERA
  const openCamera = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permission denied", "Camera permission required");
      return;
    }

    // 🌿 CAPTURE GUIDE
    Alert.alert(
      "Capture Tip 🌿",
      "Focus on a single leaf clearly. Avoid background and blur.",
      [
        {
          text: "OK",
          onPress: async () => {
            const result = await ImagePicker.launchCameraAsync({
              allowsEditing: true,
              quality: 1,
            });

            if (!result.canceled) {
              const uri = result.assets[0].uri;
              setImage(uri);

              console.log("Plant image:", uri);

              // 🚀 SEND TO BACKEND
              uploadImage(uri);
            }
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🌿 Scan Your Plant</Text>

      <Button title="📷 Open Camera" onPress={openCamera} />

      {image && (
        <Image source={{ uri: image }} style={styles.image} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#E8F5E9",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#2E7D32",
  },
  image: {
    width: 250,
    height: 250,
    marginTop: 20,
    borderRadius: 12,
  },
});