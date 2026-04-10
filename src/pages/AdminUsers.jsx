import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const BG = 'linear-gradient(135deg, #fdf6f9 0%, #eef4fb 50%, #fce8f0 100%)';
const GLASS = { background: 'rgba(255,255,255,0.55)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)', border: '1px solid rgba(255,255,255,0.80)', boxShadow: '0 8px 40px rgba(200,160,180,0.15), inset 0 1px 0 rgba(255,255,255,0.9)' };
const SERIF = "'Georgia', serif";

const AdminUsers = () => {
    const { token } = useAuth();
    const navigate = useNavigate();
    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetch('/api/admin/users', { headers: { Authorization: `Bearer ${token}` } })
            .then(r => r.json()).then(setUsers).catch(console.error);
    }, [token]);

    const toggleBlock = async (id, isBlocked) => {
        await fetch(`/api/admin/users/${id}/block`, {
            method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify({ isBlocked: !isBlocked })
        });
        setUsers(prev => prev.map(u => u._id === id ? { ...u, isBlocked: !isBlocked } : u));
    };

    const deleteUser = async (id) => {
        if (!confirm('Delete this user?')) return;
        await fetch(`/api/admin/users/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
        setUsers(prev => prev.filter(u => u._id !== id));
    };

    return (
        <div className="min-h-screen px-4 py-8 relative overflow-hidden" style={{ background: BG }}>
            <div className="absolute top-[-10%] right-[-5%] w-[45vw] h-[45vw] rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(173,216,230,0.22) 0%, transparent 70%)' }} />
            <div className="absolute bottom-[-10%] left-[-5%] w-[40vw] h-[40vw] rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(244,194,214,0.22) 0%, transparent 70%)' }} />

            <div className="relative z-10 max-w-4xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <p className="text-xs uppercase tracking-widest mb-1" style={{ color: '#9a6070', fontFamily: SERIF, letterSpacing: '0.25em' }}>Admin</p>
                        <h1 className="text-3xl font-light" style={{ fontFamily: SERIF, color: '#2a1525', letterSpacing: '0.04em' }}>Users</h1>
                    </div>
                    <button onClick={() => navigate('/admin/dashboard')}
                        className="px-5 py-2 rounded-full text-xs uppercase tracking-widest cursor-pointer"
                        style={{ fontFamily: SERIF, letterSpacing: '0.18em', color: '#9a6070', background: 'rgba(255,255,255,0.50)', border: '1px solid rgba(220,190,210,0.4)', backdropFilter: 'blur(12px)' }}>
                        ← Dashboard
                    </button>
                </div>

                {/* Users list */}
                <div className="space-y-3">
                    {users.length === 0 && (
                        <div className="rounded-2xl p-8 text-center" style={GLASS}>
                            <p style={{ color: '#9a6070', fontFamily: SERIF, letterSpacing: '0.1em' }}>No users found</p>
                        </div>
                    )}
                    {users.map((u, i) => (
                        <div key={u._id} className="rounded-2xl p-5 flex items-center justify-between gap-4 stagger-item"
                            style={{ ...GLASS, animationDelay: `${i * 0.06}s` }}>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                    <p className="font-light truncate" style={{ fontFamily: SERIF, color: '#2a1525', fontSize: '1rem' }}>{u.name}</p>
                                    {u.isBlocked && <span className="text-xs px-2 py-0.5 rounded-full" style={{ color: '#c0607a', background: 'rgba(255,200,210,0.35)', border: '1px solid rgba(220,160,180,0.3)' }}>Blocked</span>}
                                    {u.completed && <span className="text-xs px-2 py-0.5 rounded-full" style={{ color: '#6a8a70', background: 'rgba(180,220,180,0.25)', border: '1px solid rgba(160,200,160,0.3)' }}>✓ Done</span>}
                                </div>
                                <p className="text-xs truncate" style={{ color: '#9a6070', fontFamily: SERIF }}>{u.email}</p>
                                <div className="flex gap-3 mt-1">
                                    <span className="text-xs" style={{ color: '#4a3040', fontFamily: SERIF }}>Ch.{u.currentChapter || 0}</span>
                                    <span className="text-xs" style={{ color: '#4a3040', fontFamily: SERIF }}>{u.progress || 0}%</span>
                                    {u.selectedEnding && <span className="text-xs" style={{ color: '#4a3040', fontFamily: SERIF }}>{u.selectedEnding === 'holdOn' ? '🌸 Hold On' : '🕊️ Let Go'}</span>}
                                </div>
                            </div>
                            <div className="flex gap-2 shrink-0">
                                <button onClick={() => toggleBlock(u._id, u.isBlocked)}
                                    className="text-xs px-3 py-1.5 rounded-full cursor-pointer transition-all duration-200"
                                    style={{
                                        fontFamily: SERIF,
                                        color: u.isBlocked ? '#1a3a50' : '#9a6070',
                                        background: u.isBlocked ? 'rgba(173,216,230,0.3)' : 'rgba(255,200,210,0.25)',
                                        border: u.isBlocked ? '1px solid rgba(173,216,230,0.4)' : '1px solid rgba(220,160,180,0.3)',
                                    }}>
                                    {u.isBlocked ? 'Unblock' : 'Block'}
                                </button>
                                <button onClick={() => deleteUser(u._id)}
                                    className="text-xs px-3 py-1.5 rounded-full cursor-pointer"
                                    style={{ color: '#c0607a', background: 'rgba(255,200,210,0.25)', border: '1px solid rgba(220,160,180,0.3)', fontFamily: SERIF }}>
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AdminUsers;
