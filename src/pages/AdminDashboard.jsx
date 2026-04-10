import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const BG = 'linear-gradient(135deg, #fdf6f9 0%, #eef4fb 50%, #fce8f0 100%)';
const GLASS = { background: 'rgba(255,255,255,0.55)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)', border: '1px solid rgba(255,255,255,0.80)', boxShadow: '0 8px 40px rgba(200,160,180,0.15), inset 0 1px 0 rgba(255,255,255,0.9)' };
const SERIF = "'Georgia', serif";

const AdminDashboard = () => {
    const { token, logout } = useAuth();
    const navigate = useNavigate();
    const [stats, setStats] = useState(null);

    useEffect(() => {
        fetch('/api/admin/analytics', { headers: { Authorization: `Bearer ${token}` } })
            .then(r => r.json()).then(setStats).catch(console.error);
    }, [token]);

    const cards = stats ? [
        { label: 'Total Users', value: stats.totalUsers ?? 0, icon: '👥', color: 'rgba(244,194,214,0.35)' },
        { label: 'Active Users', value: stats.activeUsers ?? 0, icon: '✨', color: 'rgba(173,216,230,0.35)' },
        { label: 'Completion Rate', value: `${stats.completionRate ?? 0}%`, icon: '🌟', color: 'rgba(244,194,214,0.25)' },
        { label: 'Avg. Play Time', value: stats.avgPlayTime ? `${Math.round(stats.avgPlayTime / 60)}m` : '—', icon: '⏱', color: 'rgba(173,216,230,0.25)' },
    ] : [];

    return (
        <div className="min-h-screen px-4 py-8 relative overflow-hidden" style={{ background: BG }}>
            <div className="absolute top-[-10%] right-[-5%] w-[45vw] h-[45vw] rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(173,216,230,0.22) 0%, transparent 70%)' }} />
            <div className="absolute bottom-[-10%] left-[-5%] w-[40vw] h-[40vw] rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(244,194,214,0.22) 0%, transparent 70%)' }} />

            <div className="relative z-10 max-w-5xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-10">
                    <div>
                        <p className="text-xs uppercase tracking-widest mb-1" style={{ color: '#9a6070', fontFamily: SERIF, letterSpacing: '0.25em' }}>Admin</p>
                        <h1 className="text-3xl font-light" style={{ fontFamily: SERIF, color: '#2a1525', letterSpacing: '0.04em' }}>Dashboard</h1>
                    </div>
                    <div className="flex gap-3">
                        {[['Users', '/admin/users'], ['Content', '/admin/content']].map(([label, path]) => (
                            <button key={label} onClick={() => navigate(path)}
                                className="px-5 py-2 rounded-full text-xs uppercase tracking-widest cursor-pointer transition-all duration-300"
                                style={{ fontFamily: SERIF, letterSpacing: '0.18em', color: '#1a3a50', background: 'rgba(255,255,255,0.50)', border: '1px solid rgba(173,216,230,0.4)', backdropFilter: 'blur(12px)' }}>
                                {label}
                            </button>
                        ))}
                        <button onClick={logout}
                            className="px-5 py-2 rounded-full text-xs uppercase tracking-widest cursor-pointer transition-all duration-300"
                            style={{ fontFamily: SERIF, letterSpacing: '0.18em', color: '#9a6070', background: 'rgba(255,255,255,0.50)', border: '1px solid rgba(220,190,210,0.4)', backdropFilter: 'blur(12px)' }}>
                            Logout
                        </button>
                    </div>
                </div>

                {/* Stat cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {cards.map((c, i) => (
                        <div key={i} className="rounded-2xl p-5 stagger-item" style={{ ...GLASS, background: c.color, animationDelay: `${i * 0.1}s` }}>
                            <div className="text-2xl mb-2">{c.icon}</div>
                            <p className="text-2xl font-light mb-1" style={{ fontFamily: SERIF, color: '#2a1525' }}>{c.value}</p>
                            <p className="text-xs uppercase tracking-widest" style={{ color: '#9a6070', fontFamily: SERIF, letterSpacing: '0.18em' }}>{c.label}</p>
                        </div>
                    ))}
                </div>

                {/* Ending choices */}
                {stats && (
                    <div className="rounded-3xl p-6" style={GLASS}>
                        <h2 className="font-light mb-6" style={{ fontFamily: SERIF, color: '#2a1525', fontSize: '1.1rem', letterSpacing: '0.06em' }}>
                            Ending Choices
                        </h2>
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { label: 'Hold On 🌸', value: stats.holdOnCount ?? 0, color: 'rgba(244,194,214,0.5)', border: 'rgba(244,194,214,0.6)' },
                                { label: 'Let Go 🕊️', value: stats.letGoCount ?? 0, color: 'rgba(173,216,230,0.5)', border: 'rgba(173,216,230,0.6)' },
                            ].map((e, i) => (
                                <div key={i} className="rounded-2xl p-5 text-center"
                                    style={{ background: e.color, border: `1px solid ${e.border}` }}>
                                    <p className="text-3xl font-light mb-1" style={{ fontFamily: SERIF, color: '#2a1525' }}>{e.value}</p>
                                    <p className="text-xs uppercase tracking-widest" style={{ color: '#4a3040', fontFamily: SERIF, letterSpacing: '0.18em' }}>{e.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
