import { useWeather } from '../context/WeatherContext';
import { getWeatherInfo, formatTime } from '../utils/weatherCodes';

export const HourlyForecast = () => {
  const { weatherData, loading } = useWeather();
  
  if (loading || !weatherData) {
    return (
      <section className="glass-panel animate-fade-in" style={{ padding: '1.5rem', minHeight: '180px' }}>
      </section>
    );
  }

  // Get current hour index to show forecast starting from now
  const now = new Date();
  const currentHourIndex = weatherData.hourly.time.findIndex(time => new Date(time) >= now);
  
  // Show next 24 hours starting from current
  const startIndex = Math.max(0, currentHourIndex - 1);
  const next24Hours = weatherData.hourly.time.slice(startIndex, startIndex + 24);

  return (
    <section className="glass-panel animate-fade-in" style={{ padding: '1.5rem' }}>
      <h3 style={{ fontSize: '1.25rem', fontWeight: 500, marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-bg-border)', paddingBottom: '0.75rem' }}>
        Today's Forecast
      </h3>
      
      <div className="custom-scrollbar" style={{ 
        display: 'flex', 
        overflowX: 'auto', 
        gap: '2rem', 
        paddingBottom: '1rem',
        scrollbarWidth: 'thin'
      }}>
        {next24Hours.map((time, index) => {
          const actualIndex = startIndex + index;
          const temp = Math.round(weatherData.hourly.temperature_2m[actualIndex]);
          const code = weatherData.hourly.weather_code[actualIndex];
          // Use isDay calculation loosely based on hour (6 AM - 6 PM)
          const hour = new Date(time).getHours();
          const isDay = hour >= 6 && hour < 18 ? 1 : 0;
          
          const weatherInfo = getWeatherInfo(code, isDay);
          const Icon = weatherInfo.icon;
          const displayTime = index === 0 ? 'Now' : formatTime(time);

          return (
            <div key={actualIndex} style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              gap: '0.75rem',
              minWidth: '60px'
            }}>
              <span style={{ fontSize: '0.875rem', opacity: index === 0 ? 1 : 0.8, fontWeight: index === 0 ? 600 : 400 }}>
                {displayTime}
              </span>
              <Icon size={24} style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))' }} />
              <span style={{ fontSize: '1.125rem', fontWeight: 500 }}>
                {temp}°
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
};
