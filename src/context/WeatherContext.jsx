import { createContext, useState, useEffect, useContext } from 'react';
import { fetchWeather, searchCities } from '../services/api';

const WeatherContext = createContext();

export const useWeather = () => useContext(WeatherContext);

// Default coordinates for a fallback city (New York)
const DEFAULT_LAT = 40.7128;
const DEFAULT_LON = -74.0060;

export const WeatherProvider = ({ children }) => {
    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [themeMode, setThemeMode] = useState('dark'); // 'light' or 'dark'

    // Current selected location
    const [location, setLocation] = useState({
        name: "New York",
        lat: DEFAULT_LAT,
        lon: DEFAULT_LON,
        country: "United States"
    });

    const loadWeather = async (lat, lon, locName, country) => {
        setLoading(true);
        setError(null);
        try {
            const data = await fetchWeather(lat, lon);
            setWeatherData(data);
            if (locName) {
                setLocation({ name: locName, lat, lon, country });
            }
        } catch (err) {
            setError("Failed to fetch weather data. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    // Initial load
    useEffect(() => {
        loadWeather(location.lat, location.lon, location.name, location.country);
    }, []); // Run once on mount, then updates are triggered manually

    const fetchCurrentLocation = () => {
        if (!navigator.geolocation) {
            setError("Geolocation is not supported by your browser");
            return;
        }

        setLoading(true);
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;
                // Optional: Could do reverse geocoding to get city name
                // For now, we'll just update coordinates and say "Current Location"
                await loadWeather(latitude, longitude, "Current Location", "");
            },
            (geoError) => {
                setLoading(false);
                setError("Unable to retrieve your location. " + geoError.message);
            }
        );
    };

    const handleSearchSelect = (city) => {
        loadWeather(city.latitude, city.longitude, city.name, city.country);
    };

    const toggleTheme = () => {
        setThemeMode(prev => prev === 'dark' ? 'light' : 'dark');
    };

    const value = {
        weatherData,
        loading,
        error,
        location,
        themeMode,
        toggleTheme,
        loadWeather,
        fetchCurrentLocation,
        handleSearchSelect
    };

    return (
        <WeatherContext.Provider value={value}>
            {children}
        </WeatherContext.Provider>
    );
};
