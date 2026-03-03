import {
    Sun,
    Cloud,
    CloudRain,
    CloudSnow,
    CloudLightning,
    CloudDrizzle,
    CloudFog,
    Moon
} from 'lucide-react';

export const getWeatherInfo = (code, isDay = 1) => {
    const weatherMap = {
    0: { label: 'Clear sky', icon: isDay ? Sun : Moon },
    1: { label: 'Mainly clear', icon: isDay ? Sun : Moon },
    2: { label: 'Partly cloudy', icon: Cloud },
    3: { label: 'Overcast', icon: Cloud },
    45: { label: 'Fog', icon: CloudFog },
    48: { label: 'Depositing rime fog', icon: CloudFog },
    51: { label: 'Drizzle: Light', icon: CloudDrizzle },
    53: { label: 'Drizzle: Moderate', icon: CloudDrizzle },
    55: { label: 'Drizzle: Dense', icon: CloudDrizzle },
    56: { label: 'Freezing Drizzle: Light', icon: CloudDrizzle },
    57: { label: 'Freezing Drizzle: Dense', icon: CloudDrizzle },
    61: { label: 'Rain: Slight', icon: CloudRain },
    63: { label: 'Rain: Moderate', icon: CloudRain },
    65: { label: 'Rain: Heavy', icon: CloudRain },
    66: { label: 'Freezing Rain: Light', icon: CloudRain },
    67: { label: 'Freezing Rain: Heavy', icon: CloudRain },
    71: { label: 'Snow fall: Slight', icon: CloudSnow },
    73: { label: 'Snow fall: Moderate', icon: CloudSnow },
    75: { label: 'Snow fall: Heavy', icon: CloudSnow },
    77: { label: 'Snow grains', icon: CloudSnow },
    80: { label: 'Rain showers: Slight', icon: CloudRain },
    81: { label: 'Rain showers: Moderate', icon: CloudRain },
    82: { label: 'Rain showers: Violent', icon: CloudRain },
    85: { label: 'Snow showers slight', icon: CloudSnow },
    86: { label: 'Snow showers heavy', icon: CloudSnow },
    95: { label: 'Thunderstorm: Slight or moderate', icon: CloudLightning },
    96: { label: 'Thunderstorm with slight hail', icon: CloudLightning },
    99: { label: 'Thunderstorm with heavy hail', icon: CloudLightning },
  };

  return weatherMap[code] || { label: 'Unknown', icon: Cloud };
};

export const formatTime = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

export const getDayName = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('en-US', { weekday: 'short' });
};
