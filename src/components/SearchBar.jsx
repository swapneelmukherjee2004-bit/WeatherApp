import { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Loader2 } from 'lucide-react';
import { searchCities } from '../services/api';
import { useWeather } from '../context/WeatherContext';

export const SearchBar = () => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [isSearching, setIsSearching] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const wrapperRef = useRef(null);

    const { handleSearchSelect, fetchCurrentLocation } = useWeather();

    useEffect(() => {
        const fetchResults = async () => {
            if (query.length < 2) {
                setResults([]);
                return;
            }
            setIsSearching(true);
            try {
                const data = await searchCities(query);
                setResults(data);
            } catch (error) {
                console.error(error);
            } finally {
                setIsSearching(false);
            }
        };

        const debounceFn = setTimeout(() => {
            fetchResults();
        }, 500);

        return () => clearTimeout(debounceFn);
    }, [query]);

    useEffect(() => {
        function handleClickOutside(event) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [wrapperRef]);

    const onSelectCity = (city) => {
        handleSearchSelect(city);
        setQuery('');
        setIsOpen(false);
    };

    return (
        <div className="search-wrapper" ref={wrapperRef} style={{ position: 'relative', width: '100%', maxWidth: '400px' }}>
            <div className="glass-panel" style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderRadius: 'var(--radius-full)' }}>
                <Search size={20} className="text-muted" style={{ opacity: 0.7 }} />
                <input
                    type="text"
                    value={query}
                    onChange={(e) => {
                        setQuery(e.target.value);
                        setIsOpen(true);
                    }}
                    onFocus={() => setIsOpen(true)}
                    placeholder="Search for cities..."
                    style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--color-primary)',
                        outline: 'none',
                        flex: 1,
                        width: '100%',
                        fontFamily: 'inherit',
                        fontSize: '1rem'
                    }}
                />
                <button
                    onClick={fetchCurrentLocation}
                    title="Use Current Location"
                    style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--color-primary)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '0.25rem'
                    }}
                >
                    <MapPin size={20} style={{ opacity: 0.8 }} />
                </button>
            </div>

            {isOpen && (query.length >= 2 || isSearching) && (
                <div className="glass-panel search-dropdown" style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    marginTop: '0.5rem',
                    padding: '0.5rem',
                    maxHeight: '300px',
                    overflowY: 'auto',
                    zIndex: 50
                }}>
                    {isSearching ? (
                        <div style={{ padding: '1rem', display: 'flex', justifyContent: 'center', opacity: 0.7 }}>
                            <Loader2 className="spinner" size={24} style={{ border: 'none', animation: 'spin 1s linear infinite' }} />
                        </div>
                    ) : results.length > 0 ? (
                        <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                            {results.map((city) => (
                                <li key={city.id} style={{ margin: 0, padding: 0 }}>
                                    <button
                                        onClick={() => onSelectCity(city)}
                                        style={{
                                            width: '100%',
                                            background: 'transparent',
                                            border: 'none',
                                            color: 'var(--color-primary)',
                                            padding: '0.75rem 1rem',
                                            textAlign: 'left',
                                            cursor: 'pointer',
                                            borderRadius: 'var(--radius-sm)',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            fontFamily: 'inherit'
                                        }}
                                        onMouseEnter={(e) => e.currentTarget.style.background = 'var(--glass-bg-hover)'}
                                        onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                                    >
                                        <span style={{ fontWeight: 500, fontSize: '1rem' }}>{city.name}</span>
                                        <span style={{ fontSize: '0.75rem', opacity: 0.7 }}>
                                            {city.admin1 ? `${city.admin1}, ` : ''}{city.country}
                                        </span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div style={{ padding: '1rem', textAlign: 'center', opacity: 0.7, fontSize: '0.875rem' }}>
                            No cities found for "{query}"
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};
