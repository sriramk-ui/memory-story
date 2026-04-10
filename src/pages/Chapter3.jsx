import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const BG = 'linear-gradient(135deg, #fdf6f9 0%, #eef4fb 50%, #fce8f0 100%)';
const GLASS = { background: 'rgba(255,255,255,0.55)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)', border: '1px solid rgba(255,255,255,0.80)', boxShadow: '0 8px 40px rgba(200,160,180,0.15), inset 0 1px 0 rgba(255,255,255,0.9)' };
const SERIF = "'Georgia', serif";

const defaultConvos = [
    { sender: 'her', message: 'Do you ever think about what could have been?' },
    { sender: 'you', message: 'Every single day.' },
    { sender: 'her', message: 'I kept all your letters, you know.' },
    { sender: 'you', message: 'I kept the silence between them.' },
    { sender: 'her', message: 'Was it enough? What we had?' },
    { sender: 'you', message: 'It was everything.' },
    { sender: 'her', message: 'Then why does it feel like a dream now?' },
    { sender: 'you', message: 'Because the best things always do.' },
];

const Chapter3 = () => {
    const { token, updateUser } = useAuth();
    const navigate = useNavigate();
    const [conversations, setConversations] = useState([]);
    const [visible, setVisible] = useState([]);
    const bottomRef = useRef(null);

    useEffect(() => {
        fetch('/api/user/chapter/3', { headers: { Authorization: `Bearer ${token}` } })
            .then(r => r.json())
            .then(data => setConversations(data.conversations?.length ? data.conversations : defaultConvos))
            .catch(() => setConversations(defaultConvos));
    }, [token]);

    useEffect(() => {
        if (!conversations.length) return;
        let i = 0;
        const interval = setInterval(() => {
            setVisible(v => [...v, i]);
            i++;
            if (i >= conversations.length) clearInterval(interval);
        }, 1200);
        return () => clearInterval(interval);
    }, [conversations]);

    useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [visible]);

    const proceed = async () => {
        const res = await fetch('/api/user/progress', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify({ progress: 75, currentChapter: 4 })
        });
        updateUser(await res.json());
        navigate('/chapter/4');
    };

    const allShown = visible.length >= conversations.length && conversations.length > 0;

    return (
        <div className="min-h-screen px-4 py-12 relative overflow-hidden" style={{ background: BG }}>
            <div className="absolute top-[-10%] left-[-5%] w-[45vw] h-[45vw] rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(244,194,214,0.25) 0%, transparent 70%)' }} />
            <div className="absolute bottom-[-10%] right-[-5%] w-[40vw] h-[40vw] rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(173,216,230,0.25) 0%, transparent 70%)' }} />

            <div className="relative z-10 max-w-xl mx-auto">
                <div className="text-center mb-10 fade-in-up">
                    <p className="text-xs uppercase tracking-widest mb-3" style={{ color: '#9a6070', fontFamily: SERIF, letterSpacing: '0.3em' }}>Chapter 3</p>
                    <h1 className="text-4xl md:text-5xl font-light" style={{ fontFamily: SERIF, color: '#2a1525', letterSpacing: '0.04em' }}>The Silence</h1>
                    <p className="mt-4 text-sm" style={{ color: '#4a3040', fontFamily: SERIF }}>Words that were never spoken aloud</p>
                </div>

                <div className="rounded-3xl p-6 mb-6 space-y-4" style={{ ...GLASS, minHeight: '400px' }}>
                    {conversations.map((msg, i) => (
                        visible.includes(i) && (
                            <div key={i} className={`flex ${msg.sender === 'you' ? 'justify-end' : 'justify-start'} fade-in-up`}>
                                <div className="max-w-xs px-5 py-3 rounded-2xl"
                                    style={{
                                        background: msg.sender === 'her'
                                            ? 'rgba(244,194,214,0.35)'
                                            : 'rgba(173,216,230,0.35)',
                                        border: msg.sender === 'her'
                                            ? '1px solid rgba(244,194,214,0.5)'
                                            : '1px solid rgba(173,216,230,0.5)',
                                        fontFamily: SERIF,
                                        color: '#2a1525',
                                        fontSize: '0.9rem',
                                        lineHeight: '1.6',
                                        letterSpacing: '0.02em',
                                    }}>
                                    <span className="block text-xs mb-1" style={{ color: '#9a6070', letterSpacing: '0.15em' }}>
                                        {msg.sender === 'her' ? 'Her' : 'You'}
                                    </span>
                                    {msg.message}
                                </div>
                            </div>
                        )
                    ))}
                    <div ref={bottomRef} />
                </div>

                {allShown && (
                    <div className="text-center fade-in-up">
                        <button onClick={proceed}
                            className="px-10 py-3 rounded-full text-sm uppercase tracking-widest cursor-pointer transition-all duration-300"
                            style={{ fontFamily: SERIF, letterSpacing: '0.2em', color: '#3a1828', background: 'rgba(255,255,255,0.60)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', border: '1.5px solid rgba(255,255,255,0.90)', boxShadow: '0 4px 24px rgba(200,140,160,0.22), inset 0 1px 0 rgba(255,255,255,0.95)' }}>
                            Continue to Chapter 4 →
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Chapter3;
