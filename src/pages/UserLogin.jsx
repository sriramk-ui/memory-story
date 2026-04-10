import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const UserLogin = () => {
    const [mode, setMode] = useState('login');
    const [form, setForm] = useState({ name: '', email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
            const body = mode === 'login'
                ? { email: form.email, password: form.password }
                : { name: form.name, email: form.email, password: form.password };

            const res = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message);
            login(data.user, data.token);
            navigate('/dashboard');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #fdf6f9 0%, #eef4fb 50%, #fce8f0 100%)' }}>

            {/* Soft background blobs */}
            <div className="absolute top-[-10%] left-[-5%] w-[45vw] h-[45vw] rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(244,194,214,0.35) 0%, transparent 70%)' }} />
            <div className="absolute bottom-[-10%] right-[-5%] w-[40vw] h-[40vw] rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(173,216,230,0.35) 0%, transparent 70%)' }} />
            <div className="absolute top-[40%] right-[20%] w-[25vw] h-[25vw] rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(255,182,193,0.2) 0%, transparent 70%)' }} />

            <div className="relative z-10 w-full max-w-md fade-in-up">
                <Link to="/" className="block text-center text-sm mb-8 tracking-widest uppercase transition-colors"
                    style={{ color: '#b08fa0', fontFamily: "'Georgia', serif", letterSpacing: '0.2em' }}>
                    ← Back to Echoes of Her
                </Link>

                {/* Glass card */}
                <div className="rounded-3xl p-8 shadow-2xl"
                    style={{
                        background: 'rgba(255, 255, 255, 0.55)',
                        backdropFilter: 'blur(24px)',
                        WebkitBackdropFilter: 'blur(24px)',
                        border: '1px solid rgba(255, 255, 255, 0.75)',
                        boxShadow: '0 8px 48px rgba(200, 160, 180, 0.18), 0 1.5px 8px rgba(173,216,230,0.15), inset 0 1px 0 rgba(255,255,255,0.9)',
                    }}>

                    {/* Title */}
                    <div className="text-center mb-8">
                        <h2 className="text-4xl font-light mb-2"
                            style={{ fontFamily: "'Georgia', serif", color: '#4a3a4a', letterSpacing: '0.04em' }}>
                            {mode === 'login' ? 'Welcome Back' : 'Begin Your Story'}
                        </h2>
                        <p className="text-sm tracking-widest uppercase"
                            style={{ color: '#c4a0b0', fontFamily: "'Georgia', serif", letterSpacing: '0.18em' }}>
                            {mode === 'login' ? 'Continue your journey' : 'Create your account'}
                        </p>
                    </div>

                    {/* Toggle */}
                    <div className="flex rounded-full p-1 mb-8"
                        style={{ background: 'rgba(255,255,255,0.6)', border: '1px solid rgba(220,190,210,0.3)' }}>
                        {['login', 'register'].map((m) => (
                            <button key={m} onClick={() => { setMode(m); setError(''); }}
                                className="flex-1 py-2.5 rounded-full text-sm transition-all duration-400 cursor-pointer"
                                style={{
                                    fontFamily: "'Georgia', serif",
                                    letterSpacing: '0.08em',
                                    background: mode === m
                                        ? 'linear-gradient(135deg, rgba(244,194,214,0.7) 0%, rgba(173,216,230,0.6) 100%)'
                                        : 'transparent',
                                    color: mode === m ? '#4a3a4a' : '#b08fa0',
                                    boxShadow: mode === m ? '0 2px 12px rgba(200,160,180,0.2)' : 'none',
                                    border: mode === m ? '1px solid rgba(255,255,255,0.8)' : '1px solid transparent',
                                    fontWeight: mode === m ? '500' : '400',
                                }}>
                                {m === 'login' ? '✦ Login' : '✦ Register'}
                            </button>
                        ))}
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {mode === 'register' && (
                            <div key="name" className="fade-in-up" style={{ animationDuration: '0.3s' }}>
                                <input
                                    type="text" placeholder="Your Name" value={form.name}
                                    onChange={e => setForm({ ...form, name: e.target.value })}
                                    className="w-full px-5 py-3.5 rounded-2xl text-sm outline-none transition-all duration-300"
                                    style={{
                                        background: 'rgba(255,255,255,0.7)',
                                        border: '1px solid rgba(220,190,210,0.4)',
                                        color: '#4a3a4a',
                                        fontFamily: "'Georgia', serif",
                                        letterSpacing: '0.04em',
                                        boxShadow: 'inset 0 1px 4px rgba(200,160,180,0.08)',
                                    }}
                                    required
                                />
                            </div>
                        )}

                        <input
                            type="email" placeholder="Email Address" value={form.email}
                            onChange={e => setForm({ ...form, email: e.target.value })}
                            className="w-full px-5 py-3.5 rounded-2xl text-sm outline-none transition-all duration-300"
                            style={{
                                background: 'rgba(255,255,255,0.7)',
                                border: '1px solid rgba(220,190,210,0.4)',
                                color: '#4a3a4a',
                                fontFamily: "'Georgia', serif",
                                letterSpacing: '0.04em',
                                boxShadow: 'inset 0 1px 4px rgba(200,160,180,0.08)',
                            }}
                            required
                        />

                        <input
                            type="password" placeholder="Password" value={form.password}
                            onChange={e => setForm({ ...form, password: e.target.value })}
                            className="w-full px-5 py-3.5 rounded-2xl text-sm outline-none transition-all duration-300"
                            style={{
                                background: 'rgba(255,255,255,0.7)',
                                border: '1px solid rgba(220,190,210,0.4)',
                                color: '#4a3a4a',
                                fontFamily: "'Georgia', serif",
                                letterSpacing: '0.04em',
                                boxShadow: 'inset 0 1px 4px rgba(200,160,180,0.08)',
                            }}
                            required
                        />

                        {error && (
                            <p className="text-center text-sm py-2 px-4 rounded-xl"
                                style={{ color: '#c0607a', background: 'rgba(255,200,210,0.25)', border: '1px solid rgba(220,160,180,0.3)', fontFamily: "'Georgia', serif" }}>
                                {error}
                            </p>
                        )}

                        <button type="submit" disabled={loading}
                            className="w-full py-4 rounded-2xl text-sm font-medium tracking-widest uppercase transition-all duration-400 cursor-pointer disabled:opacity-60"
                            style={{
                                background: 'linear-gradient(135deg, rgba(244,194,214,0.85) 0%, rgba(173,216,230,0.75) 100%)',
                                border: '1px solid rgba(255,255,255,0.9)',
                                color: '#4a3a4a',
                                fontFamily: "'Georgia', serif",
                                letterSpacing: '0.2em',
                                boxShadow: '0 4px 20px rgba(200,160,180,0.25), inset 0 1px 0 rgba(255,255,255,0.8)',
                            }}>
                            {loading ? 'Please wait...' : (mode === 'login' ? 'Enter the Story' : 'Create Account')}
                        </button>
                    </form>

                    {/* Decorative divider */}
                    <div className="flex items-center gap-4 mt-6">
                        <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(200,160,180,0.3), transparent)' }} />
                        <span className="text-xs tracking-widest" style={{ color: '#c4a0b0', fontFamily: "'Georgia', serif" }}>✦</span>
                        <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(173,216,230,0.3), transparent)' }} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserLogin;
