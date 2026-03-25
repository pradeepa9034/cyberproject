import React, { useState, useEffect } from 'react';
import SafeMap from '../components/SafeMap';
import { reportAPI, riskAPI } from '../services/api';
import {
    Shield, AlertCircle, Plus, Navigation, LogOut, Settings,
    MessageCircle, X, Home, Map as MapIcon, Users, ChevronLeft,
    ChevronRight, Bell, Search, Info
} from 'lucide-react';
import SOSModal from '../components/SOSModal';
import SafetyChatbot from '../components/SafetyChatbot';
import ReportForm from '../components/ReportForm';

const Dashboard = ({ user, onLogout }) => {
    const [reports, setReports] = useState([]);
    const [userLoc, setUserLoc] = useState(null);
    const [risk, setRisk] = useState(100);
    const [loading, setLoading] = useState(true);
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

    // Modals
    const [isSOSOpen, setIsSOSOpen] = useState(false);
    const [isChatOpen, setIsChatOpen] = useState(false);
    const [isReportOpen, setIsReportOpen] = useState(false);
    const [showAlert, setShowAlert] = useState(false);

    useEffect(() => {
        // Get user location
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
                setUserLoc(loc);
                fetchRisk(loc.lat, loc.lng);
            },
            () => {
                const fallback = { lat: 40.7128, lng: -74.0060 }; // NYC
                setUserLoc(fallback);
                fetchRisk(fallback.lat, fallback.lng);
            }
        );

        fetchReports();
    }, []);

    useEffect(() => {
        if (risk < 50) {
            setShowAlert(true);
            const timer = setTimeout(() => setShowAlert(false), 8000);
            return () => clearTimeout(timer);
        }
    }, [risk]);

    const fetchReports = async () => {
        try {
            const res = await reportAPI.getReports();
            setReports(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchRisk = async (lat, lng) => {
        try {
            const res = await riskAPI.getScore(lat, lng);
            setRisk(res.data.riskScore);
        } catch (err) {
            console.error(err);
        }
    };

    const getRiskStatus = (score) => {
        if (score >= 80) return { label: 'Extremely Safe', color: 'bg-green-500', text: 'text-green-500' };
        if (score >= 50) return { label: 'Moderate Risk', color: 'bg-yellow-500', text: 'text-yellow-500' };
        return { label: 'High Danger Zone', color: 'bg-red-500', text: 'text-red-500' };
    };

    const riskStatus = getRiskStatus(risk);

    return (
        <div className="flex h-screen bg-[#F8FAFC] overflow-hidden text-[#0F172A]">
            {/* Sidebar */}
            <aside className={`${isSidebarCollapsed ? 'w-24' : 'w-72'} bg-[#0F172A] flex flex-col transition-all duration-300 z-50 relative`}>
                <div className="p-8 flex items-center gap-4 mb-6">
                    <div className="w-10 h-10 bg-teal-500/10 rounded-xl flex items-center justify-center shrink-0 border border-teal-500/20">
                        <Shield className="text-teal-400 w-6 h-6" />
                    </div>
                    {!isSidebarCollapsed && <span className="text-xl font-bold font-heading text-white tracking-tight">SafeVoyage</span>}
                </div>

                <nav className="flex-1 px-4 space-y-2">
                    <div className="sidebar-item active">
                        <Home size={22} />
                        {!isSidebarCollapsed && <span className="font-semibold text-[15px]">Home</span>}
                    </div>
                    <div className="sidebar-item">
                        <MapIcon size={22} />
                        {!isSidebarCollapsed && <span className="font-semibold text-[15px]">Safety Map</span>}
                    </div>
                    <div onClick={() => setIsReportOpen(true)} className="sidebar-item">
                        <AlertCircle size={22} />
                        {!isSidebarCollapsed && <span className="font-semibold text-[15px]">Report Incident</span>}
                    </div>
                    <div className="sidebar-item">
                        <Navigation size={22} />
                        {!isSidebarCollapsed && <span className="font-semibold text-[15px]">Safe Routes</span>}
                    </div>
                    <div className="sidebar-item">
                        <Users size={22} />
                        {!isSidebarCollapsed && <span className="font-semibold text-[15px]">Emergency Contacts</span>}
                    </div>
                    <div className="sidebar-item">
                        <Settings size={22} />
                        {!isSidebarCollapsed && <span className="font-semibold text-[15px]">Settings</span>}
                    </div>
                </nav>

                <div className="p-4 mt-auto">
                    <div className={`p-4 ${isSidebarCollapsed ? 'items-center' : ''} bg-white/5 rounded-2xl border border-white/5 flex flex-col gap-4 mb-4`}>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center font-bold text-white shrink-0 shadow-lg shadow-teal-500/20">{user?.name?.[0] || 'U'}</div>
                            {!isSidebarCollapsed && (
                                <div className="overflow-hidden">
                                    <p className="text-sm font-bold text-white truncate">{user?.name || 'User Name'}</p>
                                    <p className="text-xs text-slate-500 truncate">{user?.email || 'user@example.com'}</p>
                                </div>
                            )}
                        </div>
                        {!isSidebarCollapsed && (
                            <button onClick={onLogout} className="flex items-center gap-2 text-xs font-bold text-red-400 hover:text-red-300 transition-colors uppercase tracking-widest pl-1">
                                <LogOut size={14} /> Log out Account
                            </button>
                        )}
                    </div>
                </div>

                {/* Collapse Toggle */}
                <button
                    onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                    className="absolute -right-4 top-24 w-8 h-8 bg-white rounded-full shadow-lg border border-slate-100 items-center justify-center hidden md:flex hover:scale-110 transition-transform"
                >
                    {isSidebarCollapsed ? <ChevronRight size={18} className="text-slate-400" /> : <ChevronLeft size={18} className="text-slate-400" />}
                </button>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 relative bg-slate-100">
                {/* Search Bar & Stats - Top Floating */}
                <div className="absolute top-8 left-8 right-8 z-40 flex justify-between items-center pointer-events-none">
                    <div className="flex gap-4 pointer-events-auto">
                        <div className="bg-white rounded-2xl shadow-premium border border-slate-100 flex items-center px-4 py-3 min-w-[300px] focus-within:ring-2 ring-teal-500/20 transition-all">
                            <Search size={18} className="text-slate-400 mr-3" />
                            <input type="text" placeholder="Search safety by location..." className="bg-transparent border-none outline-none text-sm w-full font-medium" />
                        </div>
                        <div className="bg-white rounded-2xl shadow-premium border border-slate-100 flex items-center px-6 py-3 gap-3">
                            <div className={`w-2.5 h-2.5 rounded-full ${riskStatus.color} animate-pulse`}></div>
                            <span className="text-sm font-bold uppercase tracking-widest leading-none">{riskStatus.label}</span>
                            <div className="h-4 w-[1px] bg-slate-100 mx-1"></div>
                            <span className="text-sm font-black text-slate-400">{risk}/100</span>
                        </div>
                    </div>

                    <div className="flex gap-4 pointer-events-auto items-center">
                        <button className="w-12 h-12 bg-white rounded-2xl shadow-premium border border-slate-100 flex items-center justify-center hover:bg-slate-50 transition-colors relative">
                            <Bell size={20} className="text-slate-600" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>
                        <div className="bg-[#0F172A] text-white rounded-2xl px-6 py-3 shadow-premium flex items-center gap-3 font-bold text-sm">
                            <Info size={16} className="text-teal-400" />
                            Live Network Active
                        </div>
                    </div>
                </div>

                {/* Map Area */}
                <div className="absolute inset-0 z-0">
                    {userLoc && (
                        <SafeMap reports={reports} userLocation={userLoc} riskScore={risk} />
                    )}
                </div>

                {/* Safety Alert Animated Popup */}
                {showAlert && (
                    <div className="absolute top-24 left-1/2 -translate-x-1/2 z-[1000] animate-fadeInUp">
                        <div className="bg-red-600 text-white px-8 py-5 rounded-[2rem] shadow-2xl flex items-center gap-6 border-b-4 border-red-800 animate-glow-red">
                            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                                <AlertCircle size={24} />
                            </div>
                            <div>
                                <h4 className="font-black text-lg leading-tight">Danger Alert</h4>
                                <p className="text-sm font-bold opacity-80">You've entered a high-risk area. Take precautions.</p>
                            </div>
                            <div className="flex gap-2">
                                <button className="px-4 py-2 bg-white text-red-600 rounded-xl text-xs font-black uppercase hover:bg-red-50 transition-colors">Find Safe Route</button>
                                <button onClick={() => setShowAlert(false)} className="p-2 hover:bg-white/10 rounded-xl transition-colors"><X size={18} /></button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Floating Action Buttons (FABs) */}
                <div className="absolute bottom-10 right-10 z-[1100] flex flex-col items-end gap-6 h-full justify-end pointer-events-none">
                    <div className="flex flex-col gap-4 pointer-events-auto items-end">
                        {isChatOpen && (
                            <div className="animate-fadeInScale origin-bottom-right mb-4">
                                <SafetyChatbot onClose={() => setIsChatOpen(false)} userLocation={userLoc} />
                            </div>
                        )}

                        <div className="flex gap-4">
                            {/* Navigation FAB */}
                            <button className="w-16 h-16 bg-white rounded-[1.5rem] shadow-premium flex items-center justify-center hover:scale-110 active:scale-95 transition-all text-[#0F172A] border border-slate-100 group">
                                <Navigation size={24} className="group-hover:text-teal-500 transition-colors" />
                            </button>

                            {/* Report FAB */}
                            <button
                                onClick={() => setIsReportOpen(true)}
                                className="w-16 h-16 bg-white rounded-[1.5rem] shadow-premium flex items-center justify-center hover:scale-110 active:scale-95 transition-all text-[#0F172A] border border-slate-100 group"
                            >
                                <Plus size={24} className="group-hover:text-teal-500 transition-colors" />
                            </button>

                            {/* Chatbot FAB */}
                            <button
                                onClick={() => setIsChatOpen(!isChatOpen)}
                                className={`w-16 h-16 ${isChatOpen ? 'bg-[#0F172A] text-white' : 'bg-white text-[#0F172A]'} rounded-[1.5rem] shadow-premium flex items-center justify-center hover:scale-110 active:scale-95 transition-all border border-slate-100`}
                            >
                                {isChatOpen ? <X size={24} /> : <MessageCircle size={24} />}
                            </button>
                        </div>

                        {/* SOS BUTTON - Modern Glow Style */}
                        <div className="mt-4">
                            <button
                                onClick={() => setIsSOSOpen(true)}
                                className="w-24 h-24 bg-red-600 rounded-full shadow-[0_20px_50px_rgba(239,68,68,0.4)] flex items-center justify-center border-8 border-white group relative animate-glow-red hover:scale-105 active:scale-95 transition-all"
                            >
                                <div className="absolute inset-2 border-2 border-dashed border-white/20 rounded-full animate-spin-slow"></div>
                                <span className="text-white text-2xl font-black tracking-tighter z-10">SOS</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Modals */}
                {isSOSOpen && <SOSModal onClose={() => setIsSOSOpen(false)} userLocation={userLoc} />}
                {isReportOpen && (
                    <ReportForm
                        onClose={() => setIsReportOpen(false)}
                        userLocation={userLoc}
                        onReportSubmit={fetchReports}
                    />
                )}
            </main>
        </div>
    );
};

export default Dashboard;
