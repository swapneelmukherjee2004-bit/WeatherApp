/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useEffect, useContext, useRef } from 'react';
import { fetchWeather } from '../services/api';
import { useAuth } from './AuthContext';
import { getPreferences, savePreferences } from '../services/preferencesService';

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

    // Saved locations and measurement units
    const [savedLocations, setSavedLocations] = useState([]);
    const [units, setUnits] = useState({ temperature: 'celsius', wind: 'kmh' });
    const [prefsMessage, setPrefsMessage] = useState(''); // toast on save failure
    const prefsLoaded = useRef(false); // skip saving until Firestore prefs are loaded

    const { currentUser } = useAuth();

    // Load preferences from Firestore when user logs in
    useEffect(() => {
        if (!currentUser) {
            // User logged out — reset to defaults
            setSavedLocations([]);
            setUnits({ temperature: 'celsius', wind: 'kmh' });
            prefsLoaded.current = false;
            return;
        }
        let cancelled = false;
        (async () => {
            try {
                const prefs = await getPreferences(currentUser.uid);
                if (cancelled) return;
                setSavedLocations(prefs.savedLocations);
                setUnits(prefs.units);
            } catch (e) {
                console.error('Failed to load preferences', e);
            } finally {
                if (!cancelled) prefsLoaded.current = true;
            }
        })();
        return () => { cancelled = true; };
    }, [currentUser]);

    // Save preferences to Firestore when they change
    useEffect(() => {
        // Don't save until initial load from Firestore is done
        if (!currentUser || !prefsLoaded.current) return;
        savePreferences(currentUser.uid, { savedLocations, units }).catch((e) => {
            console.error('Failed to save preferences', e);
            setPrefsMessage('Could not save preferences.');
            setTimeout(() => setPrefsMessage(''), 3000);
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [savedLocations, units]);

    const loadWeather = async (lat, lon, locName, country) => {
        setLoading(true);
        setError(null);
        try {
            const data = await fetchWeather(lat, lon, units);
            setWeatherData(data);
            if (locName) {
                setLocation({ name: locName, lat, lon, country });
            }
        } catch {
            setError("Failed to fetch weather data. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    // Fetch weather on mount and re-fetch when units change
    useEffect(() => {
        loadWeather(location.lat, location.lon, location.name, location.country);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [units]);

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

    // Add a location to saved list
    const addSavedLocation = (loc) => {
        setSavedLocations(prev => {
            const exists = prev.some(
                s => s.latitude === loc.latitude && s.longitude === loc.longitude
            );
            if (exists) return prev;
            return [...prev, {
                name: loc.name,
                country: loc.country,
                latitude: loc.latitude,
                longitude: loc.longitude
            }];
        });
    };

    // Remove a location from saved list
    const removeSavedLocation = (loc) => {
        setSavedLocations(prev =>
            prev.filter(s => !(s.latitude === loc.latitude && s.longitude === loc.longitude))
        );
    };

    // Update measurement units (merge partial update)
    const updateUnits = (newUnits) => {
        setUnits(prev => ({ ...prev, ...newUnits }));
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
        units,
        savedLocations,
        prefsMessage,
        toggleTheme,
        loadWeather,
        fetchCurrentLocation,
        handleSearchSelect,
        addSavedLocation,
        removeSavedLocation,
        updateUnits,
    };

    return (
        <WeatherContext.Provider value={value}>
            {children}
        </WeatherContext.Provider>
    );
};
