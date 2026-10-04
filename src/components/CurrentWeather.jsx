import { useWeather } from '../context/WeatherContext';
import { getWeatherInfo } from '../utils/weatherCodes';
import { MapPin, Calendar, Bookmark, BookmarkCheck } from 'lucide-react';

export const CurrentWeather = () => {
    const { weatherData, location, loading, savedLocations, addSavedLocation, removeSavedLocation } = useWeather();

    if (loading || !weatherData) {
        return (
            <section className="glass-panel animate-fade-in" style={{ padding: '3rem 2rem', textAlign: 'center', minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div className="spinner" style={{ margin: '0 auto', marginBottom: '1rem' }}></div>
                <p>Loading weather data...</p>
            </section>
        );
    }

    const current = weatherData.current;
    const today = weatherData.daily;

    const weatherInfo = getWeatherInfo(current.weather_code, current.is_day);
    const Icon = weatherInfo.icon;

    const date = new Date(current.time);
    const formattedDate = date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

    return (
        <section className="glass-panel animate-fade-in" style={{
            padding: '3rem 2rem',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1rem'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <MapPin size={24} />
                <h2 style={{ fontSize: '2rem', fontWeight: 500, margin: 0 }}>{location.name}</h2>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: 0.8, fontSize: '1rem' }}>
                <Calendar size={16} />
                <span>{formattedDate}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', margin: '2rem 0' }}>
                <Icon size={80} strokeWidth={1.5} style={{ filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.2))' }} />
                <h2 style={{ fontSize: '6rem', fontWeight: '300', margin: 0, lineHeight: 1 }}>
                    {Math.round(current.temperature_2m)}°
                </h2>
            </div>

            <p style={{ fontSize: '1.5rem', color: 'var(--color-primary)', fontWeight: 500 }}>
                {weatherInfo.label}
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '1rem', flexWrap: 'wrap' }}>
                <span className="glass-pill">H: {Math.round(today.temperature_2m_max[0])}°</span>
                <span className="glass-pill">L: {Math.round(today.temperature_2m_min[0])}°</span>
                {/* Save / unsave current location */}
                {(() => {
                    const isSaved = savedLocations.some(
                        s => s.latitude === location.lat && s.longitude === location.lon
                    );
                    const locPayload = { name: location.name, country: location.country, latitude: location.lat, longitude: location.lon };
                    return (
                        <button
                            onClick={() => isSaved ? removeSavedLocation(locPayload) : addSavedLocation(locPayload)}
                            className="glass-pill"
                            style={{ cursor: 'pointer', border: 'none', display: 'flex', alignItems: 'center', gap: '0.35rem' }}
                        >
                            {isSaved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
                            {isSaved ? 'Saved' : 'Save'}
                        </button>
                    );
                })()}
            </div>
        </section>
    );
};
