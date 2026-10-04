import { useWeather } from '../context/WeatherContext';
import { Droplets, Wind, Sun, Thermometer, Eye, Cloud } from 'lucide-react';

export const WeatherDetails = () => {
    const { weatherData, loading, units } = useWeather();

    if (loading || !weatherData) {
        return (
            <section className="grid-layout animate-fade-in" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))' }}>
                {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="glass-panel" style={{ padding: '1.5rem', minHeight: '120px' }}></div>
                ))}
            </section>
        );
    }

    const current = weatherData.current;
    const today = weatherData.daily;

    const details = [
        {
            label: 'Feels Like',
            value: `${Math.round(current.apparent_temperature)}°`,
            icon: Thermometer,
        },
        {
            label: 'Humidity',
            value: `${current.relative_humidity_2m}%`,
            icon: Droplets,
        },
        {
            label: 'Wind',
            value: `${current.wind_speed_10m} ${units.wind === 'mph' ? 'mph' : 'km/h'}`,
            icon: Wind,
        },
        {
            label: 'UV Index',
            value: today.uv_index_max[0] || 'N/A',
            icon: Sun,
        },
        {
            label: 'Visibility',
            value: `${(weatherData.hourly.visibility[0] / 1000).toFixed(1)} km`,
            icon: Eye,
        },
        {
            label: 'Cloud Cover',
            value: `${current.cloud_cover}%`,
            icon: Cloud,
        }
    ];

    return (
        <section className="grid-layout animate-fade-in" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))' }}>
            {details.map((detail, i) => (
                <div key={i} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: 0.8, fontSize: '0.875rem' }}>
                        <detail.icon size={16} />
                        <span>{detail.label}</span>
                    </div>
                    <h3 style={{ fontSize: '1.75rem', fontWeight: 500, marginTop: 'auto' }}>{detail.value}</h3>
                </div>
            ))}
        </section>
    );
};
