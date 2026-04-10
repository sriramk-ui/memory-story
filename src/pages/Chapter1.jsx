import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const BG = 'linear-gradient(135deg, #fdf6f9 0%, #eef4fb 50%, #fce8f0 100%)';
const GLASS = { background: 'rgba(255,255,255,0.55)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)', border: '1px solid rgba(255,255,255,0.80)', boxShadow: '0 8px 40px rgba(200,160,180,0.15), inset 0 1px 0 rgba(255,255,255,0.9)' };
const SERIF = "'Georgia', serif";

const Chapter1 = () => {
    const { token, updateUser } = useAuth();
    const navigate = useNavigate();
    const [memories, setMemories] = useState([]);
    const [revealed, setRevealed] = useState([]);

    useEffect(() => {
        fetch('/api/user/chapter/1', { headers: { Authorization: `Bearer ${token}` } })
            .then(r => r.json()).then(data => setMemories(data.memories || []));
    }, [token]);

    const revealCard = async (idx) => {
        if (revealed.includes(idx)) return;
        const newRevealed = [...revealed, idx];
        setRevealed(newRevealed);
        const progress = Math.round((newRevealed.length / Math.max(memories.length || 4, 1)) * 25);
        await fetch('/api/user/progress', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify({ progress, currentChapter: 1 })
        });
    };

    const proceed = async () => {
        const res = await fetch('/api/user/progress', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify({ progress: 25, currentChapter: 2 })
        });
        updateUser(await res.json());
        navigate('/chapter/2');
    };

    const defaultMemories = [
        { _id: '1', title: 'The First Hello', description: 'It started with a smile you never meant to give.' },
        { _id: '2', title: 'That Rainy Day', description: 'You shared an umbrella. You shared more than that.' },
        { _id: '3', title: 'The Late Night Calls', description: 'Time stopped when you talked to her.' },
        { _id: '4', title: 'The Unspoken Words', description: 'Some things were better left unsaid. Or were they?' },
    ];
    const displayMemories = memories.length > 0 ? memories : defaultMemories;

    return (
        <div className="min-h-screen px-4 py-12 relative overflow-hidden" style={{ background: BG }}>
            <div className="absolute top-[-10%] left-[-5%] w-[45vw] h-[45vw] rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(244,194,214,0.25) 0%, transparent 70%)' }} />
            <div className="absolute bottom-[-10%] right-[-5%] w-[40vw] h-[40vw] rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(173,216,230,0.25) 0%, transparent 70%)' }} />

            <div className="relative z-10 max-w-3xl mx-auto">
                <div className="text-center mb-12 fade-in-up">
                    <p className="text-xs uppercase tracking-widest mb-3" style={{ color: '#9a6070', fontFamily: SERIF, letterSpacing: '0.3em' }}>Chapter 1</p>
                    <h1 className="text-4xl md:text-5xl font-light" style={{ fontFamily: SERIF, color: '#2a1525', letterSpacing: '0.04em' }}>Beginning</h1>
                    <p className="mt-4 text-sm" style={{ color: '#4a3040', fontFamily: SERIF, letterSpacing: '0.06em' }}>Tap each memory to unlock it</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
                    {displayMemories.map((mem, i) => (
                        <div key={mem._id || i}
                            onClick={() => revealCard(i)}
                            className="relative rounded-2xl p-6 cursor-pointer transition-all duration-500 stagger-item"
                            style={{
                                ...GLASS,
                                border: revealed.includes(i) ? '1px solid rgba(173,216,230,0.5)' : '1px solid rgba(255,255,255,0.80)',
                                transform: revealed.includes(i) ? 'scale(1)' : 'scale(0.95)',
                                animationDelay: `${i * 0.15}s`
                            }}>
                            {!revealed.includes(i) && (
                                <div className="absolute inset-0 flex items-center justify-center rounded-2xl"
                                    style={{ background: 'rgba(255,255,255,0.45)', backdropFilter: 'blur(4px)' }}>
                                    <span className="text-2xl">🔒</span>
                                </div>
                            )}
                            <h3 className="font-light mb-2" style={{ fontFamily: SERIF, color: '#2a1525', fontSize: '1.05rem' }}>{mem.title}</h3>
                            <p className="text-sm leading-relaxed" style={{ color: '#4a3040', fontFamily: SERIF }}>{mem.description}</p>
                        </div>
                    ))}
                </div>

                <div className="text-center">
                    <button onClick={proceed}
                        className="px-10 py-3 rounded-full text-sm uppercase tracking-widest cursor-pointer transition-all duration-300"
                        style={{ fontFamily: SERIF, letterSpacing: '0.2em', color: '#3a1828', background: 'rgba(255,255,255,0.60)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', border: '1.5px solid rgba(255,255,255,0.90)', boxShadow: '0 4px 24px rgba(200,140,160,0.22), inset 0 1px 0 rgba(255,255,255,0.95)' }}>
                        Continue to Chapter 2 →
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Chapter1;
