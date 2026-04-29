import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "MY_PLANTS";

export interface Plant {
  id: string;
  name: string;
  type: string;
  createdAt: string;
}

export const getPlants = async (): Promise<Plant[]> => {
  const data = await AsyncStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const savePlant = async (plant: Plant) => {
  const plants = await getPlants();
  plants.push(plant);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(plants));
};

export const deletePlant = async (id: string) => {
  const plants = await getPlants();
  const updated = plants.filter((p) => p.id !== id);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};
