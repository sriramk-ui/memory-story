import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const BG = 'linear-gradient(135deg, #fdf6f9 0%, #eef4fb 50%, #fce8f0 100%)';
const GLASS = { background: 'rgba(255,255,255,0.55)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)', border: '1px solid rgba(255,255,255,0.80)', boxShadow: '0 8px 40px rgba(200,160,180,0.15), inset 0 1px 0 rgba(255,255,255,0.9)' };
const SERIF = "'Georgia', serif";

const Chapter2 = () => {
    const { token, updateUser } = useAuth();
    const navigate = useNavigate();
    const [activeIdx, setActiveIdx] = useState(null);

    const moments = [
        { date: 'Spring', title: 'The First Walk', desc: 'Cherry blossoms fell as you walked side by side, not saying much — not needing to.' },
        { date: 'Summer', title: 'The Rooftop Night', desc: 'Stars above, city below. You made a wish. She made the same one.' },
        { date: 'Autumn', title: 'The Argument', desc: 'Words were said. Silence followed. But you stayed.' },
        { date: 'Winter', title: 'The Last Goodbye', desc: 'It was supposed to be temporary. You both knew it wasn\'t.' },
    ];

    const proceed = async () => {
        const res = await fetch('/api/user/progress', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify({ progress: 50, currentChapter: 3 })
        });
        updateUser(await res.json());
        navigate('/chapter/3');
    };

    return (
        <div className="min-h-screen px-4 py-12 relative overflow-hidden" style={{ background: BG }}>
            <div className="absolute top-[-10%] right-[-5%] w-[45vw] h-[45vw] rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(173,216,230,0.25) 0%, transparent 70%)' }} />
            <div className="absolute bottom-[-10%] left-[-5%] w-[40vw] h-[40vw] rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(244,194,214,0.25) 0%, transparent 70%)' }} />

            <div className="relative z-10 max-w-2xl mx-auto">
                <div className="text-center mb-12 fade-in-up">
                    <p className="text-xs uppercase tracking-widest mb-3" style={{ color: '#9a6070', fontFamily: SERIF, letterSpacing: '0.3em' }}>Chapter 2</p>
                    <h1 className="text-4xl md:text-5xl font-light" style={{ fontFamily: SERIF, color: '#2a1525', letterSpacing: '0.04em' }}>Our Moments</h1>
                    <p className="mt-4 text-sm" style={{ color: '#4a3040', fontFamily: SERIF }}>Tap a season to remember</p>
                </div>

                {/* Timeline */}
                <div className="relative">
                    <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
                        style={{ background: 'linear-gradient(to bottom, transparent, rgba(200,160,180,0.3), transparent)' }} />
                    <div className="space-y-6">
                        {moments.map((m, i) => (
                            <div key={i} className={`flex ${i % 2 === 0 ? 'justify-start' : 'justify-end'} stagger-item`}
                                style={{ animationDelay: `${i * 0.15}s` }}>
                                <div onClick={() => setActiveIdx(activeIdx === i ? null : i)}
                                    className="w-5/12 rounded-2xl p-5 cursor-pointer transition-all duration-300"
                                    style={{ ...GLASS, border: activeIdx === i ? '1px solid rgba(173,216,230,0.5)' : '1px solid rgba(255,255,255,0.80)' }}>
                                    <span className="text-xs uppercase tracking-widest block mb-1" style={{ color: '#9a6070', fontFamily: SERIF, letterSpacing: '0.2em' }}>{m.date}</span>
                                    <h3 className="font-light mb-2" style={{ fontFamily: SERIF, color: '#2a1525', fontSize: '1rem' }}>{m.title}</h3>
                                    {activeIdx === i && (
                                        <p className="text-sm leading-relaxed fade-in-up"
                                            style={{ color: '#4a3040', fontFamily: SERIF }}>{m.desc}</p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="text-center mt-12">
                    <button onClick={proceed}
                        className="px-10 py-3 rounded-full text-sm uppercase tracking-widest cursor-pointer transition-all duration-300"
                        style={{ fontFamily: SERIF, letterSpacing: '0.2em', color: '#3a1828', background: 'rgba(255,255,255,0.60)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', border: '1.5px solid rgba(255,255,255,0.90)', boxShadow: '0 4px 24px rgba(200,140,160,0.22), inset 0 1px 0 rgba(255,255,255,0.95)' }}>
                        Continue to Chapter 3 →
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Chapter2;
