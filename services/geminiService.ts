
import { GoogleGenAI, Type } from "@google/genai";
import { WeatherData, TranslatedWeatherData } from '../types';

// FIX: Use process.env.API_KEY as per the coding guidelines. This resolves the TypeScript error.
if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

// FIX: Use process.env.API_KEY as per the coding guidelines. This resolves the TypeScript error.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const weatherSchema = {
  type: Type.OBJECT,
  properties: {
    city: { type: Type.STRING, description: "The name of the city." },
    temperature: { type: Type.NUMBER, description: "The current temperature in Celsius." },
    condition: { 
      type: Type.STRING,
      description: "A one or two-word description of the weather condition.",
      enum: ["Sunny", "Clear", "Partly Cloudy", "Cloudy", "Rain", "Drizzle", "Thunderstorm", "Snow", "Mist", "Fog"],
    },
    humidity: { type: Type.NUMBER, description: "The current humidity percentage." },
    windSpeed: { type: Type.NUMBER, description: "The current wind speed in kilometers per hour." },
    latitude: { type: Type.NUMBER, description: "The latitude of the city." },
    longitude: { type: Type.NUMBER, description: "The longitude of the city." },
  },
  required: ["city", "temperature", "condition", "humidity", "windSpeed", "latitude", "longitude"],
};

const translationSchema = {
  type: Type.OBJECT,
  properties: {
    city: { type: Type.STRING, description: "The Arabic translation of the city name." },
    condition: { type: Type.STRING, description: "The Arabic translation of the weather condition." },
  },
  required: ["city", "condition"],
};

export async function fetchWeather(city: string): Promise<WeatherData> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Provide the current weather for ${city}.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: weatherSchema,
      },
    });

    const jsonString = response.text.trim();
    const weatherData = JSON.parse(jsonString);
    return weatherData as WeatherData;
  } catch (error) {
    console.error("Error fetching weather data:", error);
    throw new Error("Could not fetch weather data. The city might not be recognized.");
  }
}

export async function translateWeather(weatherData: WeatherData): Promise<TranslatedWeatherData> {
  try {
    const prompt = `Translate the following weather information to Arabic: City - "${weatherData.city}", Condition - "${weatherData.condition}".`;
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: translationSchema,
      },
    });

    const jsonString = response.text.trim();
    const translatedData = JSON.parse(jsonString);
    return translatedData as TranslatedWeatherData;
  } catch (error) {
    console.error("Error translating weather data:", error);
    throw new Error("Could not translate weather data.");
  }
}
