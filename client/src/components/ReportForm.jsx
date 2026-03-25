import React, { useState } from 'react';
import { X, AlertTriangle, Image as ImageIcon, MapPin, Send, Loader2 } from 'lucide-react';
import { reportAPI } from '../services/api';

const ReportForm = ({ onClose, userLocation, onReportSubmit }) => {
    const [category, setCategory] = useState('Suspicious Activity');
    const [description, setDescription] = useState('');
    const [severity, setSeverity] = useState(3);
    const [loading, setLoading] = useState(false);

    const categories = ['Theft', 'Harassment', 'Suspicious Activity', 'Poor Lighting', 'Tourist Scam'];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const reportData = {
                location: {
                    type: 'Point',
                    coordinates: [userLocation.lng, userLocation.lat]
                },
                category,
                description,
                severity
            };
            await reportAPI.submitReport(reportData);
            onReportSubmit();
            onClose();
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-6 bg-[#0F172A]/40 backdrop-blur-md animate-fade-in">
            <form onSubmit={handleSubmit} className="w-full max-w-[520px] bg-white p-10 rounded-[2.5rem] shadow-2xl border border-slate-100 relative animate-fade-in-up">
                <button type="button" onClick={onClose} className="absolute top-8 right-8 p-2 hover:bg-slate-50 rounded-xl transition-colors">
                    <X size={20} className="text-slate-400" />
                </button>

                <div className="flex items-center gap-4 mb-10">
                    <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-500 shadow-sm border border-orange-100">
                        <AlertTriangle size={28} />
                    </div>
                    <div>
                        <h2 className="text-2xl font-black font-heading tracking-tight text-[#0F172A]">Submit Incident</h2>
                        <p className="text-slate-500 text-sm font-medium leading-none mt-1">Help others by reporting local activity.</p>
                    </div>
                </div>

                <div className="space-y-8">
                    <div className="space-y-2">
                        <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Incident Category</label>
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 outline-none focus:border-teal-500/50 focus:ring-4 ring-teal-500/5 transition-all font-bold text-[#0F172A] appearance-none cursor-pointer"
                        >
                            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Detailed Description</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                            placeholder="Provide as much detail as possible about the incident or suspicious activity..."
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 h-32 outline-none focus:border-teal-500/50 focus:ring-4 ring-teal-500/5 transition-all font-medium text-[#0F172A] resize-none"
                        ></textarea>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Risk Severity: {severity}/5</label>
                            <div className="pt-2">
                                <input
                                    type="range" min="1" max="5"
                                    value={severity}
                                    onChange={(e) => setSeverity(parseInt(e.target.value))}
                                    className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-teal-500"
                                />
                                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400 mt-3">
                                    <span>Minor</span>
                                    <span>Critical</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-end">
                            <button type="button" className="w-full flex items-center justify-center gap-3 py-4 bg-slate-50 border-[2px] border-dashed border-slate-200 rounded-2xl text-slate-400 hover:text-teal-600 hover:border-teal-500/30 transition-all font-bold group">
                                <ImageIcon size={20} className="group-hover:scale-110 transition-transform" />
                                <span className="text-xs uppercase tracking-widest font-black">Upload Proof</span>
                            </button>
                        </div>
                    </div>

                    <div className="p-5 bg-teal-50 rounded-[1.5rem] border border-teal-100 flex items-start gap-4">
                        <MapPin className="text-teal-500 shrink-0 mt-0.5" size={20} />
                        <div>
                            <div className="text-[10px] font-black uppercase tracking-widest text-teal-600 mb-1 leading-none">Automatic Geotagging</div>
                            <p className="text-xs text-slate-600 font-medium">
                                This report will be anchored to your current location:
                                <span className="text-[#0F172A] font-bold ml-1">{userLocation?.lat.toFixed(4)}, {userLocation?.lng.toFixed(4)}</span>
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-4 pt-2">
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 btn-teal py-5 text-sm uppercase tracking-widest font-black"
                        >
                            {loading ? <Loader2 className="animate-spin" /> : <Send size={18} className="mr-2" />}
                            Broadcast Report
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default ReportForm;
