import React from "react";
import { View, Button, Alert } from "react-native";
import * as ImagePicker from "expo-image-picker";

type Props = {
  onImagePicked: (uri: string) => void;
  disabled?: boolean;
};

export default function ImagePickerComponent({
  onImagePicked,
  disabled = false,
}: Props) {
  const pickFromGallery = async () => {
    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert("Permission Required", "Gallery permission is needed.");
        return;
      }
const result = await ImagePicker.launchImageLibraryAsync({
  mediaTypes: ["images"],
  allowsEditing: false,   // 🔥 IMPORTANT
  quality: 1,
});


      if (!result.canceled && result.assets?.length > 0) {
        onImagePicked(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert("Error", "Failed to pick image.");
      console.error("Gallery Error:", error);
    }
  };

  const takePhoto = async () => {
    try {
      const permission = await ImagePicker.requestCameraPermissionsAsync();

      if (!permission.granted) {
        Alert.alert("Permission Required", "Camera permission is needed.");
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'], // ✅ FIXED
        allowsEditing: true,
        quality: 1,
      });

      if (!result.canceled && result.assets?.length > 0) {
        onImagePicked(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert("Error", "Failed to capture image.");
      console.error("Camera Error:", error);
    }
  };

  return (
    <View style={{ marginBottom: 16 }}>
      <Button title="📷 Take Photo" onPress={takePhoto} disabled={disabled} />
      <View style={{ height: 10 }} />
      <Button
        title="🖼 Upload Image"
        onPress={pickFromGallery}
        disabled={disabled}
      />
    </View>
  );
}
