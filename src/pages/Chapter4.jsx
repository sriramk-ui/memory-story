import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const BG = 'linear-gradient(135deg, #fdf6f9 0%, #eef4fb 50%, #fce8f0 100%)';
const GLASS = { background: 'rgba(255,255,255,0.55)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)', border: '1px solid rgba(255,255,255,0.80)', boxShadow: '0 8px 40px rgba(200,160,180,0.15), inset 0 1px 0 rgba(255,255,255,0.9)' };
const SERIF = "'Georgia', serif";

const Chapter4 = () => {
    const { user, token, updateUser } = useAuth();
    const navigate = useNavigate();
    const [chosen, setChosen] = useState(null);

    const makeChoice = async (ending) => {
        setChosen(ending);
        await new Promise(r => setTimeout(r, 1200));
        const res = await fetch('/api/user/progress', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify({ progress: 100, currentChapter: 4, selectedEnding: ending, completed: true })
        });
        updateUser(await res.json());

        if (user && user.name && user.name.trim().toLowerCase() === 'koushika') {
            navigate('/special', { state: { chosen: ending } });
        } else {
            navigate('/completion');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden" style={{ background: BG }}>
            <div className="absolute top-[-10%] left-[-5%] w-[45vw] h-[45vw] rounded-full pointer-events-none blob-bg"
                style={{ background: 'radial-gradient(circle, rgba(244,194,214,0.28) 0%, transparent 70%)' }} />
            <div className="absolute bottom-[-10%] right-[-5%] w-[40vw] h-[40vw] rounded-full pointer-events-none blob-bg"
                style={{ background: 'radial-gradient(circle, rgba(173,216,230,0.28) 0%, transparent 70%)', animationDelay: '-5s' }} />

            <div className="relative z-10 max-w-2xl mx-auto text-center">
                <div className="stagger-item">
                    <p className="text-xs uppercase tracking-widest mb-3" style={{ color: '#9a6070', fontFamily: SERIF, letterSpacing: '0.3em' }}>Chapter 4</p>
                    <h1 className="text-4xl md:text-5xl font-light mb-4" style={{ fontFamily: SERIF, color: '#2a1525', letterSpacing: '0.04em' }}>The Choice</h1>
                    <p className="text-base mb-12 leading-relaxed" style={{ color: '#4a3040', fontFamily: SERIF, letterSpacing: '0.04em' }}>
                        Every story must find its ending.<br />
                        What will yours be?
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Hold On */}
                    <div className="stagger-item" style={{ animationDelay: '0.4s' }}>
                        <button onClick={() => !chosen && makeChoice('holdOn')} disabled={!!chosen}
                            className="w-full rounded-3xl p-8 text-left cursor-pointer transition-all duration-500 disabled:cursor-default hover:scale-105 active:scale-95"
                            style={{
                                ...GLASS,
                                border: chosen === 'holdOn' ? '1px solid rgba(244,194,214,0.7)' : '1px solid rgba(255,255,255,0.80)',
                                background: chosen === 'holdOn' ? 'rgba(244,194,214,0.35)' : 'rgba(255,255,255,0.55)',
                            }}>
                            <div className="text-3xl mb-4">🌸</div>
                            <h3 className="text-xl font-light mb-2" style={{ fontFamily: SERIF, color: '#2a1525' }}>Hold On</h3>
                            <p className="text-sm leading-relaxed" style={{ color: '#4a3040', fontFamily: SERIF }}>
                                Some loves are worth keeping, even if they only live in memory.
                            </p>
                        </button>
                    </div>

                    {/* Let Go */}
                    <div className="stagger-item" style={{ animationDelay: '0.5s' }}>
                        <button onClick={() => !chosen && makeChoice('letGo')} disabled={!!chosen}
                            className="w-full rounded-3xl p-8 text-left cursor-pointer transition-all duration-500 disabled:cursor-default hover:scale-105 active:scale-95"
                            style={{
                                ...GLASS,
                                border: chosen === 'letGo' ? '1px solid rgba(173,216,230,0.7)' : '1px solid rgba(255,255,255,0.80)',
                                background: chosen === 'letGo' ? 'rgba(173,216,230,0.35)' : 'rgba(255,255,255,0.55)',
                            }}>
                            <div className="text-3xl mb-4">🕊️</div>
                            <h3 className="text-xl font-light mb-2" style={{ fontFamily: SERIF, color: '#2a1525' }}>Let Go</h3>
                            <p className="text-sm leading-relaxed" style={{ color: '#4a3040', fontFamily: SERIF }}>
                                True love sometimes means releasing what you cherish most.
                            </p>
                        </button>
                    </div>
                </div>

                {chosen && (
                    <p className="stagger-item mt-8 text-sm"
                        style={{ color: '#9a6070', fontFamily: SERIF, letterSpacing: '0.1em', animationDelay: '0.2s' }}>
                        {chosen === 'holdOn' ? 'You chose to hold on...' : 'You chose to let go...'}
                    </p>
                )}
            </div>
        </div>
    );
};

export default Chapter4;
