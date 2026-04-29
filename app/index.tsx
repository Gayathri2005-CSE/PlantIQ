import React, { useState } from "react";
import { View, Button, Image, Text, StyleSheet } from "react-native";
import * as ImagePicker from "expo-image-picker";

export default function HomeScreen() {
  const [image, setImage] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);

  const pickImage = async () => {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      alert("Permission required");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      const asset = result.assets[0];
      setImage(asset.uri);
      uploadImage(asset);
    }
  };

  const uploadImage = async (asset: any) => {
    const formData = new FormData();

    formData.append("image", {
      uri: asset.uri,
      name: "leaf.jpg",
      type: "image/jpeg",
    } as any);

    try {
      const response = await fetch(
        "http://172.25.160.241:5000/predict", // 👈 YOUR BACKEND URL
        {
          method: "POST",
          body: formData,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.log("Upload error:", error);
      alert("Error connecting to backend");
    }
  };

  return (
    <View style={styles.container}>
      <Button title="Pick Leaf Image" onPress={pickImage} />

      {image && (
        <Image source={{ uri: image }} style={styles.image} />
      )}

      {result && (
        <View style={styles.result}>
          <Text>Status: {result.status}</Text>
          <Text>Disease: {result.disease}</Text>
          <Text>Severity: {result.severity}%</Text>
          <Text>Remedy: {result.remedy}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 50,
  },
  image: {
    width: 250,
    height: 250,
    marginTop: 20,
  },
  result: {
    marginTop: 20,
  },
});
