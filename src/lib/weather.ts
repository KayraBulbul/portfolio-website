import type { Weather } from "../scene/melbourne";

const URL =
  "https://api.open-meteo.com/v1/forecast?latitude=-37.81&longitude=144.96&current=temperature_2m,weather_code";

// Codes are WMO 4677, as listed at https://open-meteo.com/en/docs.
function fromCode(code: number): Weather {
  if (code <= 1) return "sun";
  if (code <= 48) return "cloud";
  return code >= 95 ? "storm" : "rain";
}

export async function getMelbourneWeather() {
  const response = await fetch(URL);
  if (!response.ok) throw new Error(`Weather request failed with ${response.status}`);
  const { temperature_2m, weather_code } = (await response.json()).current;
  if (!Number.isFinite(temperature_2m) || !Number.isFinite(weather_code)) {
    throw new Error("Weather response is missing its values");
  }
  return { celsius: Math.round(temperature_2m), weather: fromCode(weather_code) };
}
