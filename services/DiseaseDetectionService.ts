export async function detectDisease(imageUri: string) {
  return {
    disease: "Blight",
    confidence: 92,
    treatment: ["Neem Oil", "Fungicide", "Improve Air Circulation"]
  };
}
