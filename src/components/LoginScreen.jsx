import { useState } from 'react';
import { useWeather } from '../context/WeatherContext';
import { useAuth } from '../context/AuthContext';
import { Loader2, LogIn, UserPlus } from 'lucide-react';

export const LoginScreen = () => {
    const { themeMode, toggleTheme } = useWeather();
    const { login, signup } = useAuth();

    const [loading, setLoading] = useState(false);
    const [isRegistering, setIsRegistering] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMsg('');

        if (isRegistering && !name.trim()) {
            setErrorMsg('Please enter your name');
            return;
        }
        if (!email.trim() || !password.trim()) {
            setErrorMsg('Please enter email and password');
            return;
        }

        setLoading(true);
        try {
            if (isRegistering) {
                await signup(email, password, name);
            } else {
                await login(email, password);
            }
            // Success! App.jsx automatically detects state change and re-renders.
        } catch (err) {
            console.error(err);
            setErrorMsg(err.message || "Authentication failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="app-container" style={{
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column'
        }}>
            <div style={{ position: 'absolute', top: '2rem', right: '2rem' }}>
                <button onClick={toggleTheme} className="glass-pill" style={{ cursor: 'pointer', border: 'none', background: 'var(--glass-bg)', color: 'var(--color-primary)' }}>
                    {themeMode === 'dark' ? '☀️ Light' : '🌙 Dark'}
                </button>
            </div>

            <div className="glass-panel animate-fade-in" style={{
                width: '100%',
                maxWidth: '400px',
                padding: '3rem 2rem',
                textAlign: 'center'
            }}>
                <div style={{ marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '2.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                        <span style={{ fontSize: '3rem' }}>🌤️</span> WeatherFlow
                    </h1>
                    <p style={{ opacity: 0.8 }}>
                        {isRegistering ? "Create a new account" : "Sign in to continue"}
                    </p>
                </div>

                {errorMsg && (
                    <div style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', padding: '0.75rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
                        {errorMsg}
                    </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {isRegistering && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', textAlign: 'left' }}>
                            <label style={{ fontSize: '0.875rem', fontWeight: 500, paddingLeft: '0.5rem' }}>Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required={isRegistering}
                                placeholder="Enter your name"
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 1rem',
                                    borderRadius: 'var(--radius-md)',
                                    border: '1px solid var(--glass-bg-border)',
                                    background: 'rgba(255,255,255,0.05)',
                                    color: 'var(--color-primary)',
                                    fontFamily: 'inherit',
                                    fontSize: '1rem',
                                    outline: 'none',
                                }}
                            />
                        </div>
                    )}

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', textAlign: 'left' }}>
                        <label style={{ fontSize: '0.875rem', fontWeight: 500, paddingLeft: '0.5rem' }}>Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            placeholder="Enter your email"
                            style={{
                                width: '100%',
                                padding: '0.75rem 1rem',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid var(--glass-bg-border)',
                                background: 'rgba(255,255,255,0.05)',
                                color: 'var(--color-primary)',
                                fontFamily: 'inherit',
                                fontSize: '1rem',
                                outline: 'none',
                            }}
                        />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', textAlign: 'left' }}>
                        <label style={{ fontSize: '0.875rem', fontWeight: 500, paddingLeft: '0.5rem' }}>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            placeholder="••••••••"
                            style={{
                                width: '100%',
                                padding: '0.75rem 1rem',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid var(--glass-bg-border)',
                                background: 'rgba(255,255,255,0.05)',
                                color: 'var(--color-primary)',
                                fontFamily: 'inherit',
                                fontSize: '1rem',
                                outline: 'none',
                            }}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            width: '100%',
                            padding: '1rem',
                            borderRadius: 'var(--radius-full)',
                            border: 'none',
                            background: 'var(--color-primary)',
                            color: 'var(--color-text-dark)',
                            fontFamily: 'inherit',
                            fontSize: '1rem',
                            fontWeight: 600,
                            cursor: loading ? 'not-allowed' : 'pointer',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            gap: '0.5rem',
                            marginTop: '1rem',
                            transition: 'transform var(--transition-fast)'
                        }}
                        onMouseEnter={(e) => !loading && (e.currentTarget.style.transform = 'translateY(-2px)')}
                        onMouseLeave={(e) => !loading && (e.currentTarget.style.transform = 'translateY(0)')}
                    >
                        {loading ? <Loader2 className="spinner" size={20} style={{ border: 'none', animation: 'spin 1s linear infinite' }} /> :
                            isRegistering ? <><UserPlus size={20} /> Create Account</> : <><LogIn size={20} /> Login</>}
                    </button>

                    <button
                        type="button"
                        onClick={() => { setIsRegistering(!isRegistering); setErrorMsg(''); }}
                        style={{
                            background: 'transparent',
                            border: 'none',
                            color: 'var(--color-primary)',
                            cursor: 'pointer',
                            fontSize: '0.875rem',
                            opacity: 0.8,
                            textDecoration: 'underline'
                        }}
                    >
                        {isRegistering ? "Already have an account? Log in" : "Need an account? Sign up"}
                    </button>
                </form>
            </div>
        </div>
    );
};
