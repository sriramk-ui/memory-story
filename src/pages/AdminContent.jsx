import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const BG = 'linear-gradient(135deg, #fdf6f9 0%, #eef4fb 50%, #fce8f0 100%)';
const GLASS = { background: 'rgba(255,255,255,0.55)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)', border: '1px solid rgba(255,255,255,0.80)', boxShadow: '0 8px 40px rgba(200,160,180,0.15), inset 0 1px 0 rgba(255,255,255,0.9)' };
const SERIF = "'Georgia', serif";
const INPUT = { background: 'rgba(255,255,255,0.70)', border: '1px solid rgba(220,190,210,0.40)', color: '#4a3040', fontFamily: SERIF, letterSpacing: '0.04em', boxShadow: 'inset 0 1px 4px rgba(200,160,180,0.08)' };

const AdminContent = () => {
    const { token } = useAuth();
    const navigate = useNavigate();
    const [tab, setTab] = useState('memories');
    const [memories, setMemories] = useState([]);
    const [convos, setConvos] = useState([]);
    const [form, setForm] = useState({ title: '', description: '', chapterNumber: 1, order: 1 });
    const [convoForm, setConvoForm] = useState({ sender: 'her', message: '', chapterNumber: 3, order: 1 });

    useEffect(() => {
        fetch('/api/admin/memories', { headers: { Authorization: `Bearer ${token}` } })
            .then(r => r.json()).then(setMemories).catch(console.error);
        fetch('/api/admin/conversations', { headers: { Authorization: `Bearer ${token}` } })
            .then(r => r.json()).then(setConvos).catch(console.error);
    }, [token]);

    const addMemory = async (e) => {
        e.preventDefault();
        const res = await fetch('/api/admin/memories', {
            method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify(form)
        });
        const newMem = await res.json();
        setMemories(prev => [...prev, newMem]);
        setForm({ title: '', description: '', chapterNumber: 1, order: 1 });
    };

    const deleteMemory = async (id) => {
        await fetch(`/api/admin/memories/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
        setMemories(prev => prev.filter(m => m._id !== id));
    };

    const addConvo = async (e) => {
        e.preventDefault();
        const res = await fetch('/api/admin/conversations', {
            method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify(convoForm)
        });
        const newConvo = await res.json();
        setConvos(prev => [...prev, newConvo]);
        setConvoForm({ sender: 'her', message: '', chapterNumber: 3, order: 1 });
    };

    const deleteConvo = async (id) => {
        await fetch(`/api/admin/conversations/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
        setConvos(prev => prev.filter(c => c._id !== id));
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
                        <h1 className="text-3xl font-light" style={{ fontFamily: SERIF, color: '#2a1525', letterSpacing: '0.04em' }}>Content</h1>
                    </div>
                    <button onClick={() => navigate('/admin/dashboard')}
                        className="px-5 py-2 rounded-full text-xs uppercase tracking-widest cursor-pointer"
                        style={{ fontFamily: SERIF, letterSpacing: '0.18em', color: '#9a6070', background: 'rgba(255,255,255,0.50)', border: '1px solid rgba(220,190,210,0.4)', backdropFilter: 'blur(12px)' }}>
                        ← Dashboard
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex rounded-full p-1 mb-6 w-fit"
                    style={{ background: 'rgba(255,255,255,0.55)', border: '1px solid rgba(220,190,210,0.3)' }}>
                    {['memories', 'conversations'].map(t => (
                        <button key={t} onClick={() => setTab(t)}
                            className="px-6 py-2 rounded-full text-xs uppercase tracking-widest cursor-pointer transition-all duration-300"
                            style={{
                                fontFamily: SERIF, letterSpacing: '0.15em',
                                background: tab === t ? 'linear-gradient(135deg, rgba(244,194,214,0.7), rgba(173,216,230,0.6))' : 'transparent',
                                color: tab === t ? '#3a1828' : '#9a6070',
                                border: tab === t ? '1px solid rgba(255,255,255,0.8)' : '1px solid transparent',
                            }}>
                            {t}
                        </button>
                    ))}
                </div>

                {tab === 'memories' && (
                    <div className="space-y-4">
                        <div className="rounded-3xl p-6" style={GLASS}>
                            <h2 className="font-light mb-4" style={{ fontFamily: SERIF, color: '#2a1525', letterSpacing: '0.06em' }}>Add Memory</h2>
                            <form onSubmit={addMemory} className="space-y-3">
                                <input placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl text-sm outline-none" style={INPUT} required />
                                <textarea placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl text-sm outline-none resize-none" style={INPUT} rows={3} required />
                                <div className="flex gap-3">
                                    <input type="number" placeholder="Chapter" value={form.chapterNumber} onChange={e => setForm({ ...form, chapterNumber: +e.target.value })}
                                        className="w-1/2 px-4 py-3 rounded-xl text-sm outline-none" style={INPUT} min={1} max={4} />
                                    <input type="number" placeholder="Order" value={form.order} onChange={e => setForm({ ...form, order: +e.target.value })}
                                        className="w-1/2 px-4 py-3 rounded-xl text-sm outline-none" style={INPUT} min={1} />
                                </div>
                                <button type="submit" className="px-6 py-2.5 rounded-full text-xs uppercase tracking-widest cursor-pointer"
                                    style={{ fontFamily: SERIF, letterSpacing: '0.18em', color: '#3a1828', background: 'rgba(255,255,255,0.70)', border: '1.5px solid rgba(255,255,255,0.90)', boxShadow: '0 4px 16px rgba(200,140,160,0.18)' }}>
                                    + Add Memory
                                </button>
                            </form>
                        </div>
                        <div className="space-y-3">
                            {memories.map(m => (
                                <div key={m._id} className="rounded-2xl p-4 flex items-start justify-between" style={GLASS}>
                                    <div>
                                        <p className="font-light mb-1" style={{ fontFamily: SERIF, color: '#2a1525' }}>{m.title}</p>
                                        <p className="text-xs" style={{ color: '#9a6070', fontFamily: SERIF }}>Ch.{m.chapterNumber} · Order {m.order}</p>
                                    </div>
                                    <button onClick={() => deleteMemory(m._id)} className="text-xs px-3 py-1 rounded-full cursor-pointer"
                                        style={{ color: '#c0607a', background: 'rgba(255,200,210,0.25)', border: '1px solid rgba(220,160,180,0.3)' }}>
                                        Delete
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {tab === 'conversations' && (
                    <div className="space-y-4">
                        <div className="rounded-3xl p-6" style={GLASS}>
                            <h2 className="font-light mb-4" style={{ fontFamily: SERIF, color: '#2a1525', letterSpacing: '0.06em' }}>Add Conversation</h2>
                            <form onSubmit={addConvo} className="space-y-3">
                                <select value={convoForm.sender} onChange={e => setConvoForm({ ...convoForm, sender: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl text-sm outline-none" style={INPUT}>
                                    <option value="her">Her</option>
                                    <option value="you">You</option>
                                </select>
                                <textarea placeholder="Message" value={convoForm.message} onChange={e => setConvoForm({ ...convoForm, message: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl text-sm outline-none resize-none" style={INPUT} rows={3} required />
                                <input type="number" placeholder="Order" value={convoForm.order} onChange={e => setConvoForm({ ...convoForm, order: +e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl text-sm outline-none" style={INPUT} min={1} />
                                <button type="submit" className="px-6 py-2.5 rounded-full text-xs uppercase tracking-widest cursor-pointer"
                                    style={{ fontFamily: SERIF, letterSpacing: '0.18em', color: '#3a1828', background: 'rgba(255,255,255,0.70)', border: '1.5px solid rgba(255,255,255,0.90)', boxShadow: '0 4px 16px rgba(200,140,160,0.18)' }}>
                                    + Add Message
                                </button>
                            </form>
                        </div>
                        <div className="space-y-3">
                            {convos.map(c => (
                                <div key={c._id} className="rounded-2xl p-4 flex items-start justify-between" style={GLASS}>
                                    <div>
                                        <span className="text-xs uppercase tracking-widest block mb-1" style={{ color: '#9a6070', fontFamily: SERIF, letterSpacing: '0.18em' }}>{c.sender}</span>
                                        <p className="text-sm" style={{ fontFamily: SERIF, color: '#4a3040' }}>{c.message}</p>
                                    </div>
                                    <button onClick={() => deleteConvo(c._id)} className="text-xs px-3 py-1 rounded-full cursor-pointer ml-4 shrink-0"
                                        style={{ color: '#c0607a', background: 'rgba(255,200,210,0.25)', border: '1px solid rgba(220,160,180,0.3)' }}>
                                        Delete
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminContent;
