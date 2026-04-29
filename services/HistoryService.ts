import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "PLANT_SCAN_HISTORY";

export const saveScanResult = async (result: any) => {
  try {
    const existingData = await AsyncStorage.getItem(STORAGE_KEY);
    const history = existingData ? JSON.parse(existingData) : [];

    history.push({
      ...result,
      date: new Date().toISOString(),
    });

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  } catch (error) {
    console.log("Save Error:", error);
  }
};

export const getScanHistory = async () => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.log("Fetch Error:", error);
    return [];
  }
};
