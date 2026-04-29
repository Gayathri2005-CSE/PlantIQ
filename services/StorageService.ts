import AsyncStorage from "@react-native-async-storage/async-storage";

export async function saveDetection(data: any) {
  const existing = await AsyncStorage.getItem("detections");
  const detections = existing ? JSON.parse(existing) : [];

  detections.push(data);

  await AsyncStorage.setItem("detections", JSON.stringify(detections));
}
