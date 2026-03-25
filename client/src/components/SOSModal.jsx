import React, { useState } from 'react';
import { X, ShieldAlert, MapPin, Phone, MessageSquare, ChevronRight, Activity } from 'lucide-react';

const SOSModal = ({ onClose, userLocation }) => {
    const [status, setStatus] = useState('active'); // active, sent, tracking

    const handleConfirm = () => {
        setStatus('sent');
        // In a real app, this would trigger backend SOS event via Socket.io
        setTimeout(() => setStatus('tracking'), 2000);
    };

    return (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-6 bg-[#0F172A]/40 backdrop-blur-md animate-fade-in">
            <div className="w-full max-w-[440px] bg-white p-10 rounded-[2.5rem] shadow-2xl border border-slate-100 text-center relative overflow-hidden">
                {/* Decorative background glow */}
                <div className={`absolute -top-24 -right-24 w-48 h-48 ${status === 'tracking' ? 'bg-teal-500/10' : 'bg-red-500/10'} rounded-full blur-[60px] transition-colors duration-700`}></div>

                {status === 'active' && (
                    <div className="animate-fade-in-up">
                        <div className="w-24 h-24 bg-red-600 rounded-full mx-auto mb-8 flex items-center justify-center shadow-2xl shadow-red-500/40 relative">
                            <div className="absolute inset-0 rounded-full bg-red-600 animate-ping opacity-20"></div>
                            <ShieldAlert size={48} className="text-white relative z-10" />
                        </div>
                        <h2 className="text-4xl font-black font-heading mb-4 text-[#0F172A] tracking-tight">Confirm SOS?</h2>
                        <p className="text-slate-500 font-medium mb-10 leading-relaxed text-sm">
                            This will broadcast your live coordinates and an emergency alert to all your guardian contacts immediately. This cannot be undone.
                        </p>
                        <div className="flex flex-col gap-4">
                            <button
                                onClick={handleConfirm}
                                className="w-full py-5 bg-red-600 hover:bg-red-700 text-white rounded-[1.5rem] font-black text-lg shadow-xl shadow-red-500/20 transition-all active:scale-[0.97] flex items-center justify-center gap-3"
                            >
                                SEND EMERGENCY ALERT <ChevronRight size={20} />
                            </button>
                            <button onClick={onClose} className="w-full py-5 text-slate-400 font-black text-sm uppercase tracking-widest hover:text-slate-600 transition-colors">
                                I'm Safe, Cancel
                            </button>
                        </div>
                    </div>
                )}

                {status === 'sent' && (
                    <div className="animate-fade-in-scale py-10">
                        <div className="w-24 h-24 bg-teal-500 rounded-full mx-auto mb-8 flex items-center justify-center shadow-2xl shadow-teal-500/40">
                            <Activity size={48} className="text-white animate-pulse" />
                        </div>
                        <h2 className="text-3xl font-black font-heading mb-4 text-[#0F172A]">Broadcasting...</h2>
                        <p className="text-slate-500 font-bold">Connecting to global safety network...</p>
                    </div>
                )}

                {status === 'tracking' && (
                    <div className="animate-fade-in-up">
                        <div className="flex justify-between items-center mb-10">
                            <div className="flex items-center gap-2 px-4 py-2 bg-red-50 rounded-full text-red-600 font-black text-[10px] uppercase tracking-widest border border-red-100 shadow-sm animate-pulse">
                                <Activity size={12} className="mr-1" />
                                LIVE SOS ACTIVE
                            </div>
                            <button onClick={onClose} className="p-2 hover:bg-slate-50 rounded-xl transition-colors">
                                <X size={20} className="text-slate-400" />
                            </button>
                        </div>

                        <div className="space-y-4 mb-10">
                            <div className="flex items-center gap-5 p-5 bg-slate-50 rounded-[1.5rem] border border-slate-100 text-left group hover:border-red-200 transition-colors">
                                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-red-500 shadow-sm border border-slate-100"><MapPin size={24} /></div>
                                <div>
                                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Live Coordinates</div>
                                    <div className="text-sm font-black text-[#0F172A]">{userLocation?.lat.toFixed(5)}, {userLocation?.lng.toFixed(5)}</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-5 p-5 bg-slate-50 rounded-[1.5rem] border border-slate-100 text-left group hover:border-teal-200 transition-colors">
                                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-teal-500 shadow-sm border border-slate-100"><Phone size={24} /></div>
                                <div>
                                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Guardians Notified</div>
                                    <div className="text-sm font-black text-[#0F172A]">John Doe, Family Group</div>
                                </div>
                            </div>
                        </div>

                        <p className="text-[10px] font-bold text-slate-400 mb-8 px-4 leading-relaxed">
                            Your guardians can now see your live movement on <span className="text-teal-600">SafeVoyage Core</span>. Do not close this app until you are safe.
                        </p>

                        <button onClick={onClose} className="w-full py-4 bg-[#0F172A] text-white rounded-[1.5rem] font-black text-sm uppercase tracking-widest shadow-xl shadow-slate-900/10 hover:bg-slate-800 transition-colors active:scale-[0.97]">
                            End SOS Protocol
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SOSModal;
