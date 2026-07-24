import { City, WeatherData } from "./types";

export const searchCities = async (query: string): Promise<City[]> => {
  if (!query.trim()) return [];
  
  const response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
      query
    )}&count=5&language=en&format=json`
  );
  
  if (!response.ok) {
    throw new Error("Failed to fetch cities");
  }

  const data = await response.json();
  return data.results || [];
};

export const fetchWeather = async (
  latitude: number,
  longitude: number
): Promise<WeatherData> => {
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=auto`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch weather data");
  }

  return response.json();
};

// Weather code interpretation (WMO Weather interpretation codes)
export const getWeatherDescription = (code: number): string => {
  const codes: Record<number, string> = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Depositing rime fog",
    51: "Light drizzle",
    53: "Moderate drizzle",
    55: "Dense drizzle",
    56: "Light freezing drizzle",
    57: "Dense freezing drizzle",
    61: "Slight rain",
    63: "Moderate rain",
    65: "Heavy rain",
    66: "Light freezing rain",
    67: "Heavy freezing rain",
    71: "Slight snow fall",
    73: "Moderate snow fall",
    75: "Heavy snow fall",
    77: "Snow grains",
    80: "Slight rain showers",
    81: "Moderate rain showers",
    82: "Violent rain showers",
    85: "Slight snow showers",
    86: "Heavy snow showers",
    95: "Thunderstorm",
    96: "Thunderstorm with slight hail",
    99: "Thunderstorm with heavy hail",
  };
  return codes[code] || "Unknown";
};

// Outdoor planning recommendation based on weather codes and max temp
export const getOutdoorRecommendation = (daily: WeatherData["daily"]): string => {
  if (!daily || !daily.weathercode || daily.weathercode.length === 0) return "";
  
  // Look at the next 3 days
  const upcomingCodes = daily.weathercode.slice(0, 3);
  const upcomingRainOrSnow = upcomingCodes.some(code => code >= 50);
  const maxTemps = daily.temperature_2m_max.slice(0, 3);
  const avgMaxTemp = maxTemps.reduce((a, b) => a + b, 0) / maxTemps.length;

  if (upcomingRainOrSnow) {
    return "Expect precipitation over the next few days. Indoor activities are recommended, or bring an umbrella and waterproof gear if heading outside.";
  }
  
  if (avgMaxTemp > 30) {
    return "It's looking quite hot over the next few days. If planning outdoor activities, stay hydrated, seek shade, and try to go out early morning or late evening.";
  }
  
  if (avgMaxTemp < 10) {
    return "Temperatures will be chilly. Bundle up warmly if you are heading outdoors for extended periods.";
  }

  return "Conditions look generally pleasant for the next few days! Great time for outdoor activities like hiking, cycling, or visiting a park.";
};
