import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const BG = 'linear-gradient(135deg, #fdf6f9 0%, #eef4fb 50%, #fce8f0 100%)';
const GLASS = { background: 'rgba(255,255,255,0.55)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)', border: '1px solid rgba(255,255,255,0.80)', boxShadow: '0 8px 40px rgba(200,160,180,0.15), inset 0 1px 0 rgba(255,255,255,0.9)' };
const SERIF = "'Georgia', serif";

const Completion = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const ending = user?.selectedEnding;

    const endingContent = {
        holdOn: {
            icon: '🌸',
            title: 'You Held On',
            message: 'Some memories are too precious to release. You chose to keep her alive in your heart — not as a wound, but as a garden. She lives there still, in the quiet moments between breaths.',
            color: 'rgba(244,194,214,0.35)',
            border: 'rgba(244,194,214,0.6)',
        },
        letGo: {
            icon: '🕊️',
            title: 'You Let Go',
            message: 'Releasing someone you love is the bravest thing a heart can do. You opened your hands and let her fly — not because you stopped caring, but because you cared enough to set her free.',
            color: 'rgba(173,216,230,0.35)',
            border: 'rgba(173,216,230,0.6)',
        },
    };

    const content = endingContent[ending] || endingContent.holdOn;

    const formatTime = (seconds) => {
        if (!seconds) return '—';
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}m ${s}s`;
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden" style={{ background: BG }}>
            <div className="absolute top-[-10%] left-[-5%] w-[45vw] h-[45vw] rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(244,194,214,0.28) 0%, transparent 70%)' }} />
            <div className="absolute bottom-[-10%] right-[-5%] w-[40vw] h-[40vw] rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(173,216,230,0.28) 0%, transparent 70%)' }} />

            <div className="relative z-10 max-w-lg mx-auto text-center">
                <div className="fade-in-up">
                    <p className="text-xs uppercase tracking-widest mb-6" style={{ color: '#9a6070', fontFamily: SERIF, letterSpacing: '0.3em' }}>
                        Your Story Ends Here
                    </p>

                    <div className="rounded-3xl p-10 mb-6" style={{ ...GLASS, background: content.color, border: `1px solid ${content.border}` }}>
                        <div className="text-5xl mb-6">{content.icon}</div>
                        <h1 className="text-3xl font-light mb-6" style={{ fontFamily: SERIF, color: '#2a1525', letterSpacing: '0.06em' }}>
                            {content.title}
                        </h1>
                        <p className="text-sm leading-loose" style={{ color: '#4a3040', fontFamily: SERIF, letterSpacing: '0.04em' }}>
                            {content.message}
                        </p>
                    </div>

                    {/* Stats */}
                    <div className="rounded-2xl p-5 mb-8 flex justify-around" style={GLASS}>
                        <div>
                            <p className="text-xs uppercase tracking-widest mb-1" style={{ color: '#9a6070', fontFamily: SERIF, letterSpacing: '0.2em' }}>Time Spent</p>
                            <p className="font-light" style={{ fontFamily: SERIF, color: '#2a1525', fontSize: '1.1rem' }}>{formatTime(user?.timeSpent)}</p>
                        </div>
                        <div className="w-px" style={{ background: 'rgba(200,160,180,0.2)' }} />
                        <div>
                            <p className="text-xs uppercase tracking-widest mb-1" style={{ color: '#9a6070', fontFamily: SERIF, letterSpacing: '0.2em' }}>Ending</p>
                            <p className="font-light" style={{ fontFamily: SERIF, color: '#2a1525', fontSize: '1.1rem' }}>{ending === 'holdOn' ? 'Hold On' : 'Let Go'}</p>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button onClick={() => navigate('/dashboard')}
                            className="px-8 py-3 rounded-full text-sm uppercase tracking-widest cursor-pointer transition-all duration-300"
                            style={{ fontFamily: SERIF, letterSpacing: '0.18em', color: '#3a1828', background: 'rgba(255,255,255,0.60)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', border: '1.5px solid rgba(255,255,255,0.90)', boxShadow: '0 4px 24px rgba(200,140,160,0.22)' }}>
                            ↩ Replay
                        </button>
                        <button onClick={logout}
                            className="px-8 py-3 rounded-full text-sm uppercase tracking-widest cursor-pointer transition-all duration-300"
                            style={{ fontFamily: SERIF, letterSpacing: '0.18em', color: '#1a3a50', background: 'rgba(255,255,255,0.40)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1.5px solid rgba(173,216,230,0.55)', boxShadow: '0 4px 20px rgba(173,216,230,0.20)' }}>
                            ✦ Farewell
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Completion;
