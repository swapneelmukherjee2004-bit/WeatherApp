import { useWeather } from '../context/WeatherContext';
import { getWeatherInfo, getDayName } from '../utils/weatherCodes';

export const DailyForecast = () => {
    const { weatherData, loading } = useWeather();

    if (loading || !weatherData) {
        return (
            <section className="glass-panel animate-fade-in" style={{ padding: '1.5rem', minHeight: '300px' }}>
            </section>
        );
    }

    const daily = weatherData.daily;

    return (
        <section className="glass-panel animate-fade-in" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 500, marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-bg-border)', paddingBottom: '0.75rem' }}>
                7-Day Forecast
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {daily.time.map((time, index) => {
                    const maxTemp = Math.round(daily.temperature_2m_max[index]);
                    const minTemp = Math.round(daily.temperature_2m_min[index]);
                    const code = daily.weather_code[index];
                    const rainSum = daily.precipitation_sum[index];

                    const weatherInfo = getWeatherInfo(code, 1); // Always use day icons for daily overview
                    const Icon = weatherInfo.icon;
                    const displayDate = index === 0 ? 'Today' : getDayName(time);

                    return (
                        <div key={index} style={{
                            display: 'grid',
                            gridTemplateColumns: 'minmax(60px, 1fr) auto 1fr',
                            alignItems: 'center',
                            gap: '1rem',
                            padding: '0.5rem 0',
                            borderBottom: index !== daily.time.length - 1 ? '1px solid var(--glass-bg-border)' : 'none'
                        }}>
                            <span style={{ fontWeight: index === 0 ? 600 : 400 }}>{displayDate}</span>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: '80px' }}>
                                <Icon size={20} />
                                {rainSum > 0 && <span style={{ fontSize: '0.75rem', color: '#60a5fa' }}>{(rainSum).toFixed(1)}mm</span>}
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '1rem' }}>
                                <span style={{ opacity: 0.7, width: '30px', textAlign: 'right' }}>{minTemp}°</span>
                                {/* Temp bar visual representation could go here */}
                                <div style={{ width: '60px', height: '6px', background: 'var(--glass-bg-border)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                                    {/* A simple mock bar to show range */}
                                    <div style={{
                                        width: `${Math.min(100, (maxTemp - minTemp) * 10)}%`,
                                        marginLeft: `${Math.max(0, (minTemp + 10) * 2)}%`,
                                        height: '100%',
                                        background: 'linear-gradient(90deg, #60a5fa, #f59e0b)',
                                        borderRadius: 'var(--radius-full)'
                                    }}></div>
                                </div>
                                <span style={{ fontWeight: 500, width: '30px', textAlign: 'right' }}>{maxTemp}°</span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};
