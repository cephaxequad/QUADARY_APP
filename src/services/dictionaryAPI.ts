import api from "./api";

export async function searchWord(word: string) {
  try {
    const response = await api.get(`/entries/en/${word}`);
    return response.data;
  } catch (error) {
    return null;
  }
}