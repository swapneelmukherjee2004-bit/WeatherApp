// Client-side cache for recent weather forecast responses using localStorage
const CACHE_STORAGE_KEY = 'weatherflow_forecast_cache';
const CACHE_EXPIRY_MS = 10 * 60 * 1000; // 10 minutes
const MAX_ENTRIES = 10;

// Generate cache key using lat/lon rounded to 2 decimals and unit preferences
export const getCacheKey = (lat, lon, units = {}) => {
    const roundedLat = Number(lat).toFixed(2);
    const roundedLon = Number(lon).toFixed(2);
    const tempUnit = units?.temperature || 'celsius';
    const windUnit = units?.wind || 'kmh';
    return `${roundedLat}_${roundedLon}_${tempUnit}_${windUnit}`;
};

// Retrieve a valid, unexpired forecast from localStorage
export const getCachedForecast = (key) => {
    try {
        const raw = localStorage.getItem(CACHE_STORAGE_KEY);
        if (!raw) return null;

        const entries = JSON.parse(raw);
        if (!Array.isArray(entries)) return null;

        const now = Date.now();
        const entry = entries.find((e) => e.key === key);
        if (!entry) return null;

        // Expired after 10 minutes
        if (now - entry.timestamp > CACHE_EXPIRY_MS) {
            return null;
        }

        return entry.data;
    } catch {
        // Storage access may be blocked in private mode
        return null;
    }
};

// Store forecast in localStorage, removing oldest when exceeding max entries (10)
export const setCachedForecast = (key, data) => {
    try {
        const raw = localStorage.getItem(CACHE_STORAGE_KEY);
        let entries = [];
        if (raw) {
            try {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed)) {
                    entries = parsed;
                }
            } catch {
                entries = [];
            }
        }

        const now = Date.now();

        // Evict expired entries and any existing entry with the same key
        entries = entries.filter(
            (e) => e.key !== key && now - e.timestamp <= CACHE_EXPIRY_MS
        );

        // Sort by timestamp ascending (oldest first)
        entries.sort((a, b) => a.timestamp - b.timestamp);

        // If at limit, remove the oldest entry
        while (entries.length >= MAX_ENTRIES) {
            entries.shift();
        }

        // Add the fresh entry
        entries.push({ key, data, timestamp: now });

        localStorage.setItem(CACHE_STORAGE_KEY, JSON.stringify(entries));
    } catch {
        // Silently handle storage write failures (quota exceeded or blocked)
    }
};
