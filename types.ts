
export interface WeatherData {
  city: string;
  temperature: number;
  condition: WeatherCondition;
  humidity: number;
  windSpeed: number;
  latitude: number;
  longitude: number;
}

export interface TranslatedWeatherData {
  city: string;
  condition: string;
}

export type WeatherCondition = "Sunny" | "Clear" | "Partly Cloudy" | "Cloudy" | "Rain" | "Drizzle" | "Thunderstorm" | "Snow" | "Mist" | "Fog";