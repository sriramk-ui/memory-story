import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <div className="relative min-h-screen overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #fdf6f9 0%, #eef4fb 50%, #fce8f0 100%)' }}>

            {/* Silk Video — light blend */}
            <video
                autoPlay loop muted playsInline
                className="absolute inset-0 w-full h-full object-cover"
                style={{ opacity: 0.30, mixBlendMode: 'multiply' }}
            >
                <source src="/silk-1771401423007.webm" type="video/webm" />
            </video>

            {/* Pastel orbs */}
            <div className="absolute top-[-10%] left-[-5%] w-[45vw] h-[45vw] rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(244,194,214,0.30) 0%, transparent 70%)' }} />
            <div className="absolute bottom-[-10%] right-[-5%] w-[40vw] h-[40vw] rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(173,216,230,0.30) 0%, transparent 70%)' }} />

            {/* Content */}
            <div className="relative z-20 flex flex-col items-center justify-center min-h-screen text-center px-6">

                <div className="fade-in-up">
                    {/* Eyebrow */}
                    <p className="mb-5 text-xs uppercase"
                        style={{
                            color: '#9a6070',
                            fontFamily: "'Georgia', serif",
                            letterSpacing: '0.38em',
                        }}>
                        A Memory. &nbsp;A Story. &nbsp;A Feeling.
                    </p>

                    {/* Title — deep rose to navy gradient, rendered on light bg */}
                    <h1 className="text-6xl md:text-8xl mb-6"
                        style={{
                            fontFamily: "'Georgia', serif",
                            fontWeight: '300',
                            letterSpacing: '0.02em',
                            /* Paint gradient onto the text characters */
                            backgroundImage: 'linear-gradient(135deg, #2d0a1a 0%, #1a3d5c 50%, #6b1a35 100%)',
                            WebkitBackgroundClip: 'text',
                            backgroundClip: 'text',
                            color: 'transparent',
                            /* Fallback for any browser that drops the clip */
                            WebkitTextFillColor: 'transparent',
                        }}>
                        Echoes of Her
                    </h1>

                    {/* Subtitle */}
                    <p className="text-base md:text-lg max-w-lg mx-auto mb-14 leading-relaxed"
                        style={{
                            color: '#4a3040',
                            fontFamily: "'Georgia', serif",
                            letterSpacing: '0.04em',
                            fontWeight: '400',
                        }}>
                        Some memories never leave. They linger in silence,<br />
                        waiting to be felt again.
                    </p>
                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-5 fade-in-up" style={{ animationDelay: '0.5s' }}>
                    {/* Primary */}
                    <button
                        onClick={() => navigate('/login')}
                        className="px-10 py-4 rounded-full text-sm uppercase transition-all duration-400 cursor-pointer"
                        style={{
                            fontFamily: "'Georgia', serif",
                            letterSpacing: '0.2em',
                            color: '#3a1828',
                            background: 'rgba(255,255,255,0.60)',
                            backdropFilter: 'blur(20px)',
                            WebkitBackdropFilter: 'blur(20px)',
                            border: '1.5px solid rgba(255,255,255,0.90)',
                            boxShadow: '0 4px 24px rgba(200,140,160,0.22), inset 0 1px 0 rgba(255,255,255,0.95)',
                        }}
                    >
                        ✦ Begin Your Journey
                    </button>

                    {/* Secondary */}
                    <button
                        onClick={() => navigate('/admin/login')}
                        className="px-10 py-4 rounded-full text-sm uppercase transition-all duration-400 cursor-pointer"
                        style={{
                            fontFamily: "'Georgia', serif",
                            letterSpacing: '0.2em',
                            color: '#1a3a50',
                            background: 'rgba(255,255,255,0.40)',
                            backdropFilter: 'blur(16px)',
                            WebkitBackdropFilter: 'blur(16px)',
                            border: '1.5px solid rgba(173,216,230,0.55)',
                            boxShadow: '0 4px 20px rgba(173,216,230,0.20)',
                        }}
                    >
                        ✦ Admin Portal
                    </button>
                </div>

                {/* Scroll hint */}
                <div className="absolute bottom-10 flex flex-col items-center gap-2 fade-in-up"
                    style={{ color: '#8a5060', animationDelay: '1.5s' }}>
                    <div className="w-px h-12"
                        style={{ background: 'linear-gradient(to bottom, transparent, rgba(154,96,112,0.35))' }} />
                    <span className="text-xs uppercase"
                        style={{ fontFamily: "'Georgia', serif", letterSpacing: '0.3em' }}>
                        Scroll
                    </span>
                </div>
            </div>
        </div>
    );
};

export default LandingPage;
