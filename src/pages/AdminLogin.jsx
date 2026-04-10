import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Shared theme constants
const BG = 'linear-gradient(135deg, #fdf6f9 0%, #eef4fb 50%, #fce8f0 100%)';
const GLASS = {
    background: 'rgba(255,255,255,0.55)',
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
    border: '1px solid rgba(255,255,255,0.80)',
    boxShadow: '0 8px 40px rgba(200,160,180,0.15), inset 0 1px 0 rgba(255,255,255,0.9)',
};
const SERIF = "'Georgia', serif";
const INPUT = {
    background: 'rgba(255,255,255,0.70)',
    border: '1px solid rgba(220,190,210,0.40)',
    color: '#4a3040',
    fontFamily: SERIF,
    letterSpacing: '0.04em',
    boxShadow: 'inset 0 1px 4px rgba(200,160,180,0.08)',
};

const AdminLogin = () => {
    const [form, setForm] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const res = await fetch('/api/auth/admin/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message);
            login(data.user, data.token);
            navigate('/admin/dashboard');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden"
            style={{ background: BG }}>
            <div className="absolute top-[-10%] left-[-5%] w-[45vw] h-[45vw] rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(244,194,214,0.28) 0%, transparent 70%)' }} />
            <div className="absolute bottom-[-10%] right-[-5%] w-[40vw] h-[40vw] rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(173,216,230,0.28) 0%, transparent 70%)' }} />

            <div className="relative z-10 w-full max-w-md fade-in-up">
                <Link to="/" className="block text-center text-xs uppercase mb-8 tracking-widest transition-colors"
                    style={{ color: '#9a6070', fontFamily: SERIF, letterSpacing: '0.25em' }}>
                    ← Back to Echoes of Her
                </Link>

                <div className="rounded-3xl p-8" style={GLASS}>
                    <div className="text-center mb-8">
                        <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl"
                            style={{ background: 'rgba(255,255,255,0.7)', border: '1px solid rgba(220,190,210,0.4)' }}>
                            🛠
                        </div>
                        <h2 className="text-3xl font-light mb-1" style={{ fontFamily: SERIF, color: '#2a1525', letterSpacing: '0.04em' }}>
                            Admin Portal
                        </h2>
                        <p className="text-xs uppercase tracking-widest" style={{ color: '#9a6070', fontFamily: SERIF, letterSpacing: '0.2em' }}>
                            Restricted Access
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <input type="email" placeholder="Admin Email" value={form.email}
                            onChange={e => setForm({ ...form, email: e.target.value })}
                            className="w-full px-5 py-3.5 rounded-2xl text-sm outline-none"
                            style={INPUT} required />
                        <input type="password" placeholder="Admin Password" value={form.password}
                            onChange={e => setForm({ ...form, password: e.target.value })}
                            className="w-full px-5 py-3.5 rounded-2xl text-sm outline-none"
                            style={INPUT} required />
                        {error && <p className="text-center text-sm py-2 px-4 rounded-xl"
                            style={{ color: '#c0607a', background: 'rgba(255,200,210,0.25)', border: '1px solid rgba(220,160,180,0.3)', fontFamily: SERIF }}>
                            {error}
                        </p>}
                        <button type="submit" disabled={loading}
                            className="w-full py-4 rounded-2xl text-sm uppercase tracking-widest transition-all duration-300 cursor-pointer disabled:opacity-60"
                            style={{
                                fontFamily: SERIF, letterSpacing: '0.2em', color: '#3a1828',
                                background: 'linear-gradient(135deg, rgba(244,194,214,0.70) 0%, rgba(173,216,230,0.60) 100%)',
                                border: '1px solid rgba(255,255,255,0.90)',
                                boxShadow: '0 4px 20px rgba(200,160,180,0.20), inset 0 1px 0 rgba(255,255,255,0.8)',
                            }}>
                            {loading ? 'Verifying...' : 'Access Dashboard'}
                        </button>
                    </form>

                    <div className="flex items-center gap-4 mt-6">
                        <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(200,160,180,0.3), transparent)' }} />
                        <span className="text-xs" style={{ color: '#c4a0b0', fontFamily: SERIF }}>✦</span>
                        <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(173,216,230,0.3), transparent)' }} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminLogin;
