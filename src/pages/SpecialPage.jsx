import { useNavigate, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';

const BG = 'linear-gradient(135deg, #fdf6f9 0%, #eef4fb 50%, #fce8f0 100%)';
const SERIF = "'Georgia', serif";

const SpecialPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [visible, setVisible] = useState(false);

    // Default to 'letGo' if no state is passed (fallback)
    const choice = location.state?.chosen || 'letGo';

    useEffect(() => {
        setVisible(true);
    }, []);

    const handleContinue = () => {
        navigate('/completion');
    };

    const content = {
        letGo: [
            "Sorry for everything 🥀",
            "“Unna romba romba miss panren pa 🥺🫶",
            "Timeye nikkura madhiri iruku… en manasu innum un kooda dhaan stuck aayiruku.",
            "Naalu pakkam nadakkura ellame normal dhaan, aana en ullae ellam nee dhaan.",
            "Un sirippu, un voice, un chinna chinna moments… ellam loop la odite iruku.",
            "Night varumbodhu un ninaivu adhigam aagudhu…",
            "Phone screen paathaa nee message pannuva nu dhaan expect panren.",
            "Free aagi pesuva nu sonna vaarthai dhaan enakku ippo hope ah iruku.",
            "Naan vera yaarayum thedave illa pa… unna dhaan eppo-vum wait panren.",
            "Nee illaama life konjam dull ah, konjam silent ah…",
            "En heart ku innum konjam neram un kooda irundhaa podhum nu dhaan aasai.",
            "Konjam time kidaichaalum podhum pa…",
            "Naan inga dhaan, un ninaivoda, unna dhaan nesichitu wait panren ❤️✨"
        ],
        holdOn: [
            "Unna romba miss panren pa 🫶🥺",
            "Aana indha miss kooda enakku oru azhagaana kadhal feeling dhaan…",
            "En manasu eppovume un kooda dhaan iruku.",
            "Nee busy ah irundhaalum parava illa pa…",
            "Enakku theriyum, namma rendu perukum innum neraya azhagaana nerangal iruku.",
            "Oru naal, innum konjam neram nu kekka vendam…",
            "Fulla neram un kooda sirichitu, pesitu, sandhoshama irupen nu namburen ❤️",
            "Naan inga dhaan pa…",
            "Un mela romba kadhal oda,",
            "Un kooda varapora naal ah azhaga kaathukitu iruken 💞✨"
        ]
    };

    const lines = content[choice];

    return (
        <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden"
            style={{ background: BG }}>

            <style>{`
                @keyframes float {
                    0% { transform: translateY(0px) rotate(0deg); opacity: 0.3; }
                    50% { transform: translateY(-20px) rotate(10deg); opacity: 0.6; }
                    100% { transform: translateY(0px) rotate(0deg); opacity: 0.3; }
                }
                @keyframes pulse-glow {
                    0% { box-shadow: 0 0 0 rgba(200,160,180,0); transform: scale(1); }
                    50% { box-shadow: 0 0 20px rgba(200,160,180,0.3); transform: scale(1.02); }
                    100% { box-shadow: 0 0 0 rgba(200,160,180,0); transform: scale(1); }
                }
                @keyframes fade-in-up {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes blob-move {
                    0% { transform: scale(1) rotate(0deg); }
                    50% { transform: scale(1.1) rotate(5deg); }
                    100% { transform: scale(1) rotate(0deg); }
                }
                .stagger-item {
                    opacity: 0;
                    animation: fade-in-up 1.5s ease-out forwards;
                }
                .floating-bg {
                    animation: float 6s ease-in-out infinite;
                }
                .blob-bg {
                    animation: blob-move 10s linear infinite;
                }
            `}</style>

            {/* Soft background blobs */}
            <div
                className="absolute top-[-10%] left-[-5%] w-[45vw] h-[45vw] rounded-full pointer-events-none blob-bg"
                style={{ background: 'radial-gradient(circle, rgba(244,194,214,0.28) 0%, transparent 70%)' }}
            />
            <div
                className="absolute bottom-[-10%] right-[-5%] w-[40vw] h-[40vw] rounded-full pointer-events-none blob-bg"
                style={{ background: 'radial-gradient(circle, rgba(173,216,230,0.28) 0%, transparent 70%)', animationDelay: '-5s' }}
            />

            {/* Floating Hearts/Particles Background */}
            <div className="absolute top-[20%] right-[15%] text-4xl pointer-events-none floating-bg">🌸</div>
            <div className="absolute bottom-[20%] left-[10%] text-3xl pointer-events-none floating-bg" style={{ animationDelay: '1s' }}>✨</div>
            <div className="absolute top-[10%] left-[20%] text-2xl pointer-events-none floating-bg" style={{ animationDelay: '2s' }}>🤍</div>


            <div className="relative z-10 max-w-2xl mx-auto text-center py-10">
                <div style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.5s' }}>

                    {/* Title (First line) */}
                    <div className="stagger-item" style={{ animationDelay: '0.2s' }}>
                        <h1 className="text-3xl md:text-5xl font-light mb-8" style={{ fontFamily: SERIF, color: '#2a1525', letterSpacing: '0.04em' }}>
                            {lines[0]}
                        </h1>
                    </div>

                    <div className="space-y-6 text-base md:text-xl leading-relaxed mb-12" style={{ color: '#4a3040', fontFamily: SERIF }}>
                        {lines.slice(1).map((line, i) => (
                            <div key={i} className="stagger-item" style={{ animationDelay: `${(i + 1) * 0.8}s` }}>
                                <p>{line}</p>
                            </div>
                        ))}
                    </div>

                    <div className="stagger-item" style={{ animationDelay: `${(lines.length + 1) * 0.8}s` }}>
                        <button
                            onClick={handleContinue}
                            className="px-10 py-4 rounded-full text-sm tracking-widest uppercase transition-all duration-300"
                            style={{
                                background: 'rgba(255, 255, 255, 0.75)',
                                backdropFilter: 'blur(10px)',
                                border: '1px solid rgba(255, 255, 255, 0.9)',
                                color: '#4a3a4a',
                                fontFamily: SERIF,
                                letterSpacing: '0.2em',
                                animation: 'pulse-glow 2s infinite'
                            }}
                        >
                            I Understand
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SpecialPage;
