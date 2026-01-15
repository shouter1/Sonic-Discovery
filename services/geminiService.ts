
import { GoogleGenAI, Type } from "@google/genai";
import { RecommendationResponse } from "../types";

const RECOMMENDATION_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    inputSong: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        artist: { type: Type.STRING },
      },
      required: ["title", "artist"],
    },
    sameArtist: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          artist: { type: Type.STRING },
          album: { type: Type.STRING },
          year: { type: Type.STRING },
          genre: { type: Type.STRING },
          reason: { type: Type.STRING },
          songSimilarity: { type: Type.NUMBER },
          artistSimilarity: { type: Type.NUMBER },
          spotifyUrl: { type: Type.STRING, description: "Direct Spotify URL to the song or a search URL." },
        },
        required: ["title", "artist", "genre", "reason", "songSimilarity", "artistSimilarity", "spotifyUrl"],
      },
    },
    differentArtist: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          artist: { type: Type.STRING },
          album: { type: Type.STRING },
          year: { type: Type.STRING },
          genre: { type: Type.STRING },
          reason: { type: Type.STRING },
          songSimilarity: { type: Type.NUMBER },
          artistSimilarity: { type: Type.NUMBER },
          spotifyUrl: { type: Type.STRING },
        },
        required: ["title", "artist", "genre", "reason", "songSimilarity", "artistSimilarity", "spotifyUrl"],
      },
    },
    crossGenre: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          artist: { type: Type.STRING },
          album: { type: Type.STRING },
          year: { type: Type.STRING },
          genre: { type: Type.STRING },
          reason: { type: Type.STRING },
          songSimilarity: { type: Type.NUMBER },
          artistSimilarity: { type: Type.NUMBER },
          spotifyUrl: { type: Type.STRING },
        },
        required: ["title", "artist", "genre", "reason", "songSimilarity", "artistSimilarity", "spotifyUrl"],
      },
    },
  },
  required: ["inputSong", "sameArtist", "differentArtist", "crossGenre"],
};

export async function getMusicRecommendations(title: string, artist: string): Promise<RecommendationResponse> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Find 3 categories of music recommendations based on the song "${title}" by "${artist}".
    
    Category 1: 3 similar songs by the same artist ("${artist}").
    Category 2: 3 similar songs by different artists that capture the same vibe, mood, or production style.
    Category 3: 3 songs from completely different genres that you think the user would enjoy based on the underlying musical elements (tempo, rhythm, instrumentation, or lyrical themes) of "${title}".
    
    For each song, provide title, artist, album, year, genre, a specific "reason" why it was chosen, similarity scores (1-100), and a "spotifyUrl". 
    If you don't know the exact track URL, provide a search URL in the format: https://open.spotify.com/search/title%20artist
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: RECOMMENDATION_SCHEMA,
    },
  });

  const jsonStr = response.text;
  if (!jsonStr) throw new Error("No response from Gemini");
  
  return JSON.parse(jsonStr) as RecommendationResponse;
}
