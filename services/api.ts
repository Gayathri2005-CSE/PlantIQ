const BASE_URL = "http://10.255.49.241:8000"; 
// Replace with your PC IP address

export const detectDisease = async (imageUri: string) => {
  const formData = new FormData();

  formData.append("file", {
    uri: imageUri,
    type: "image/jpeg",
    name: "leaf.jpg",
  } as any);

  const response = await fetch(`${BASE_URL}/predict`, {
    method: "POST",
    body: formData,
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return await response.json();
};