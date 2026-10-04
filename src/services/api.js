import axios from 'axios';
import { getCacheKey, getCachedForecast, setCachedForecast } from '../utils/forecastCache';

const WEATHER_API_URL = 'https://api.open-meteo.com/v1/forecast';
const GEOCODING_API_URL = 'https://geocoding-api.open-meteo.com/v1/search';

export const fetchWeather = async (lat, lon, units = {}) => {
    // Return cached forecast if available and unexpired
    const cacheKey = getCacheKey(lat, lon, units);
    const cachedData = getCachedForecast(cacheKey);
    if (cachedData) {
        return cachedData;
    }

    try {
        const params = {
            latitude: lat,
            longitude: lon,
            current: 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m',
            hourly: 'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation_probability,weather_code,visibility,wind_speed_10m,uv_index',
            daily: 'weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_sum',
            timezone: 'auto',
        };

        // Pass unit preferences to Open-Meteo API
        if (units.temperature === 'fahrenheit') {
            params.temperature_unit = 'fahrenheit';
        }
        if (units.wind === 'mph') {
            params.wind_speed_unit = 'mph';
        }

        const response = await axios.get(WEATHER_API_URL, { params });
        setCachedForecast(cacheKey, response.data);
        return response.data;
    } catch (error) {
        console.error("Error fetching weather data:", error);
        throw error;
    }
};

export const searchCities = async (query, signal) => {
    if (!query) return [];
    try {
        const response = await axios.get(GEOCODING_API_URL, {
            params: {
                name: query,
                count: 5,
                language: 'en',
                format: 'json',
            },
            signal,
        });
        return response.data.results || [];
    } catch (error) {
        if (axios.isCancel(error)) {
            return [];
        }
        console.error("Error fetching city data:", error);
        throw error;
    }
};
