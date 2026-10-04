import { useEffect } from 'react';
import { useWeather } from './context/WeatherContext';
import { useAuth } from './context/AuthContext';
import { SearchBar } from './components/SearchBar';
import { CurrentWeather } from './components/CurrentWeather';
import { HourlyForecast } from './components/HourlyForecast';
import { DailyForecast } from './components/DailyForecast';
import { WeatherDetails } from './components/WeatherDetails';
import { LoginScreen } from './components/LoginScreen';
import { Loader2, LogOut, X } from 'lucide-react';
import './index.css';
import './App.css';

function App() {
  const { weatherData, loading, error, themeMode, toggleTheme, units, savedLocations, prefsMessage, updateUnits, loadWeather, removeSavedLocation } = useWeather();
  const { currentUser, logout } = useAuth();

  useEffect(() => {
    if (themeMode === 'light') {
      document.documentElement.classList.add('light-mode');
      document.body.classList.add('light-mode');
    } else {
      document.documentElement.classList.remove('light-mode');
      document.body.classList.remove('light-mode');
    }
  }, [themeMode]);

  if (error) {
    return (
      <div className="app-container" style={{ justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <div className="glass-panel" style={{ textAlign: 'center', padding: '3rem', maxWidth: '500px' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Oops!</h2>
          <p style={{ color: '#fca5a5', marginBottom: '2rem' }}>{error}</p>
          <button onClick={() => window.location.reload()} className="glass-pill" style={{ cursor: 'pointer', border: 'none' }}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return <LoginScreen />;
  }

  // Extract initials for the avatar badge
  const displayName = currentUser.displayName || currentUser.email || 'User';
  const initials = displayName
    .split(' ')
    .map(n => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();

  return (
    <div className="app-container animate-fade-in">
      {/* Header Area */}
      <header style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
        alignItems: 'center'
      }}>
        <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}>
            <span style={{ fontSize: '2rem' }}>🌤️</span> WeatherFlow
          </h1>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <div className="glass-pill" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'var(--color-primary)', color: 'var(--color-text-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '12px' }}>
                {initials}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', lineHeight: 1.2 }}>
                <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>{displayName}</span>
                <span style={{ fontSize: '0.65rem', opacity: 0.8 }}>{currentUser.email}</span>
              </div>
            </div>

            <button
              onClick={async () => {
                try {
                  await logout();
                } catch (e) {
                  console.error("Logout failed", e);
                }
              }}
              title="Logout"
              style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', opacity: 0.8 }}
            >
              <LogOut size={20} />
            </button>
            <button onClick={toggleTheme} className="glass-pill" style={{ cursor: 'pointer', border: 'none', background: 'var(--glass-bg)', color: 'var(--color-primary)' }}>
              {themeMode === 'dark' ? '☀️ Light' : '🌙 Dark'}
            </button>
          </div>
        </div>

        {/* Search Bar centered */}
        <SearchBar />

        {/* Unit toggles */}
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button
            onClick={() => updateUnits({ temperature: units.temperature === 'celsius' ? 'fahrenheit' : 'celsius' })}
            className="glass-pill"
            style={{ cursor: 'pointer', border: 'none' }}
          >
            {units.temperature === 'celsius' ? '°C → °F' : '°F → °C'}
          </button>
          <button
            onClick={() => updateUnits({ wind: units.wind === 'kmh' ? 'mph' : 'kmh' })}
            className="glass-pill"
            style={{ cursor: 'pointer', border: 'none' }}
          >
            {units.wind === 'kmh' ? 'km/h → mph' : 'mph → km/h'}
          </button>
        </div>

        {/* Saved locations */}
        {savedLocations.length > 0 && (
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            {savedLocations.map(loc => (
              <div key={`${loc.latitude}-${loc.longitude}`} className="glass-pill" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <button
                  onClick={() => loadWeather(loc.latitude, loc.longitude, loc.name, loc.country)}
                  style={{ background: 'transparent', border: 'none', color: 'var(--color-primary)', cursor: 'pointer', fontFamily: 'inherit', fontSize: '0.875rem' }}
                >
                  {loc.name}
                </button>
                <button
                  onClick={() => removeSavedLocation(loc)}
                  title="Remove"
                  style={{ background: 'transparent', border: 'none', color: 'var(--color-primary)', cursor: 'pointer', opacity: 0.6, display: 'flex', padding: 0 }}
                >
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </header>

      {/* Main Grid */}
      <main className="grid-layout" style={{
        gridTemplateColumns: 'minmax(0, 1fr)',
        gap: '2rem',
        marginTop: '1rem',
        position: 'relative'
      }}>
        {loading && !weatherData && (
          <div className="loading-overlay animate-fade-in">
            <Loader2 className="spinner" size={48} />
            <p style={{ fontWeight: 500 }}>Fetching weather...</p>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
          {/* Top section: Current Weather */}
          <CurrentWeather />

          {/* Middle section: Hourly and Details */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '2rem' }}>
            <HourlyForecast />
            <WeatherDetails />
          </div>

          {/* Bottom section: Daily */}
          <DailyForecast />
        </div>
      </main>

      {/* Preferences save-failure toast */}
      {prefsMessage && (
        <div className="glass-pill" style={{ position: 'fixed', bottom: '1.5rem', left: '50%', transform: 'translateX(-50%)', zIndex: 100, color: '#fca5a5' }}>
          {prefsMessage}
        </div>
      )}

      <footer style={{ textAlign: 'center', padding: '2rem 0', opacity: 0.6, fontSize: '0.875rem' }}>
        <p>Weather data provided by Open-Meteo API</p>
      </footer>
    </div>
  );
}

export default App;
