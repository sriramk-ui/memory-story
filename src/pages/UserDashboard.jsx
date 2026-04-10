import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const BG = 'linear-gradient(135deg, #fdf6f9 0%, #eef4fb 50%, #fce8f0 100%)';
const GLASS = {
    background: 'rgba(255,255,255,0.55)',
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
    border: '1px solid rgba(255,255,255,0.80)',
    boxShadow: '0 8px 40px rgba(200,160,180,0.15), inset 0 1px 0 rgba(255,255,255,0.9)',
};
const SERIF = "'Georgia', serif";

const UserDashboard = () => {
    const { user, token, logout, updateUser } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const chapters = [
        { num: 1, title: 'Beginning', desc: 'Unlock the first memories', icon: '🌅' },
        { num: 2, title: 'Our Moments', desc: 'Walk through the timeline', icon: '📸' },
        { num: 3, title: 'The Silence', desc: 'Hear what was never said', icon: '💬' },
        { num: 4, title: 'The Choice', desc: 'Hold on or let go', icon: '🌟' },
    ];

    const startChapter = async (chapterNum) => {
        setLoading(true);
        try {
            const res = await fetch('/api/user/progress', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
                body: JSON.stringify({ currentChapter: chapterNum })
            });
            const updated = await res.json();
            updateUser(updated);
            navigate(`/chapter/${chapterNum}`);
        } catch (err) { console.error(err); }
        finally { setLoading(false); }
    };

    const currentChapter = user?.currentChapter || 0;
    const progress = user?.progress || 0;

    return (
        <div className="min-h-screen px-4 py-8 relative overflow-hidden" style={{ background: BG }}>
            <div className="absolute top-[-10%] right-[-5%] w-[45vw] h-[45vw] rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(173,216,230,0.25) 0%, transparent 70%)' }} />
            <div className="absolute bottom-[-10%] left-[-5%] w-[40vw] h-[40vw] rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(244,194,214,0.25) 0%, transparent 70%)' }} />

            <div className="relative z-10 max-w-4xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-10">
                    <div>
                        <p className="text-xs uppercase tracking-widest mb-1" style={{ color: '#9a6070', fontFamily: SERIF, letterSpacing: '0.25em' }}>
                            Welcome back
                        </p>
                        <h1 className="text-3xl font-light" style={{ fontFamily: SERIF, color: '#2a1525', letterSpacing: '0.04em' }}>
                            {user?.name}
                        </h1>
                    </div>
                    <button onClick={logout}
                        className="px-5 py-2 rounded-full text-xs uppercase tracking-widest cursor-pointer transition-all duration-300"
                        style={{ fontFamily: SERIF, letterSpacing: '0.18em', color: '#9a6070', background: 'rgba(255,255,255,0.55)', border: '1px solid rgba(220,190,210,0.4)', backdropFilter: 'blur(12px)' }}>
                        Logout
                    </button>
                </div>

                {/* Progress card */}
                <div className="rounded-3xl p-6 mb-8" style={GLASS}>
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-xs uppercase tracking-widest" style={{ color: '#9a6070', fontFamily: SERIF, letterSpacing: '0.2em' }}>
                            Journey Progress
                        </span>
                        <span className="text-sm font-light" style={{ color: '#2a1525', fontFamily: SERIF }}>{progress}%</span>
                    </div>
                    <div className="w-full rounded-full h-1.5" style={{ background: 'rgba(200,160,180,0.15)' }}>
                        <div className="h-1.5 rounded-full"
                            style={{
                                width: `${progress}%`,
                                background: 'linear-gradient(to right, rgba(244,194,214,0.9), rgba(173,216,230,0.9))',
                                transition: 'width 1.5s cubic-bezier(0.4, 0, 0.2, 1)'
                            }} />
                    </div>
                    {user?.completed && (
                        <p className="text-xs mt-3 text-center" style={{ color: '#6a8a70', fontFamily: SERIF, letterSpacing: '0.1em' }}>
                            ✦ Journey Complete — {user.selectedEnding === 'holdOn' ? 'Hold On' : 'Let Go'}
                        </p>
                    )}
                </div>

                {/* Chapter cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                    {chapters.map((ch, i) => {
                        const isUnlocked = currentChapter >= ch.num || ch.num === 1;
                        const isCompleted = progress >= ch.num * 25;
                        return (
                            <div key={ch.num} onClick={() => isUnlocked && startChapter(ch.num)}
                                className="rounded-2xl p-6 transition-all duration-300 stagger-item"
                                style={{
                                    ...GLASS,
                                    opacity: isUnlocked ? 1 : 0.5,
                                    cursor: isUnlocked ? 'pointer' : 'not-allowed',
                                    border: isUnlocked ? '1px solid rgba(255,255,255,0.80)' : '1px solid rgba(220,190,210,0.2)',
                                    animationDelay: `${i * 0.15}s`
                                }}>
                                <div className="flex items-start gap-4">
                                    <span className="text-2xl">{ch.icon}</span>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-xs uppercase tracking-widest" style={{ color: '#9a6070', fontFamily: SERIF, letterSpacing: '0.18em' }}>
                                                Chapter {ch.num}
                                            </span>
                                            {isCompleted && <span className="text-xs" style={{ color: '#6a8a70' }}>✓</span>}
                                            {!isUnlocked && <span className="text-xs" style={{ color: '#c4a0b0' }}>🔒</span>}
                                        </div>
                                        <h3 className="font-light mb-1" style={{ fontFamily: SERIF, color: '#2a1525', fontSize: '1.1rem' }}>{ch.title}</h3>
                                        <p className="text-sm" style={{ color: '#4a3040', fontFamily: SERIF }}>{ch.desc}</p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* CTA */}
                <div className="text-center">
                    <button onClick={() => startChapter(Math.max(1, currentChapter || 1))} disabled={loading}
                        className="px-12 py-4 rounded-full text-sm uppercase tracking-widest transition-all duration-300 cursor-pointer disabled:opacity-50"
                        style={{
                            fontFamily: SERIF, letterSpacing: '0.2em', color: '#3a1828',
                            background: 'rgba(255,255,255,0.60)',
                            backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
                            border: '1.5px solid rgba(255,255,255,0.90)',
                            boxShadow: '0 4px 24px rgba(200,140,160,0.22), inset 0 1px 0 rgba(255,255,255,0.95)',
                        }}>
                        {currentChapter > 0 ? '▶ Resume Journey' : '✦ Start Journey'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default UserDashboard;
