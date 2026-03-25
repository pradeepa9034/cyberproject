import React from 'react';
import { Shield, MapPin, Navigation, Bell, MessageSquare, AlertTriangle, ShieldCheck, ArrowRight, Globe, Lock, CheckCircle, Smartphone } from 'lucide-react';

const LandingPage = ({ onStart, onLogin }) => {
    return (
        <div className="min-h-screen bg-white text-[#0F172A] selection:bg-teal-500/20">
            {/* Navbar */}
            <nav className="fixed top-0 w-full z-50 glass-light px-8 py-5 flex justify-between items-center border-b border-slate-100">
                <div className="flex items-center gap-3 group cursor-pointer">
                    <div className="w-12 h-12 bg-[#0F172A] rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-500">
                        <Shield className="text-[#14B8A6] w-7 h-7" />
                    </div>
                    <span className="text-2xl font-bold font-heading tracking-tight">SafeTour.</span>
                </div>
                <div className="flex items-center gap-6">
                    <button onClick={onLogin} className="hidden sm:block text-[15px] font-bold text-slate-500 hover:text-[#0F172A] transition-colors">Login</button>
                    <button onClick={onStart} className="btn-teal">
                        Start Exploring Safely
                    </button>
                </div>
            </nav>

            {/* Hero Section */}
            <header className="relative pt-48 pb-32 px-8 overflow-hidden bg-[#F8FAFC]">
                {/* Decorative background circle */}
                <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-teal-500/5 rounded-full blur-[120px]"></div>

                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
                    <div className="flex-1 text-center lg:text-left">
                        <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-slate-200 shadow-sm text-teal-600 text-xs font-bold uppercase tracking-widest mb-10 animate-fade-in-up">
                            <Globe size={16} className="text-teal-400" /> AI-Powered Protection for Every Journey
                        </div>

                        <h1 className="text-6xl lg:text-[5.5rem] font-bold font-heading leading-[1.05] tracking-tight mb-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                            Travel Safely with <br />
                            <span className="gradient-text-startup underline decoration-teal-500/20 underline-offset-[12px]">AI Protection.</span>
                        </h1>

                        <p className="text-lg lg:text-xl text-slate-500 mb-14 max-w-2xl mx-auto lg:mx-0 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                            Navigate cities with confidence. SafeVoyage uses real-time behavioral data and AI to identify safe zones, ensuring you and your loved ones are always protected.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                            <button onClick={onStart} className="btn-teal text-lg px-10">
                                Start Exploring Safely <ArrowRight size={20} />
                            </button>

                        </div>
                    </div>

                    <div className="flex-1 relative animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
                        <div className="relative z-10 p-4 bg-white rounded-[3rem] shadow-2xl border border-slate-100 overflow-hidden transform lg:rotate-2">
                            {/* Map Illustration Mockup */}
                            <div className="bg-slate-50 aspect-square lg:aspect-[4/5] rounded-[2.5rem] relative overflow-hidden flex items-center justify-center">
                                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#0F172A 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
                                <div className="p-8 text-center relative z-20">
                                    <div className="w-40 h-40 bg-[#14B8A6]/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-[#14B8A6]/20 animate-float">
                                        <MapPin size={60} className="text-[#14B8A6]" />
                                    </div>
                                    <h3 className="text-3xl font-bold mb-4">Precision Safety Map</h3>
                                    <p className="text-slate-500 max-w-xs mx-auto">Real-time safety indices for 5,000+ cities worldwide.</p>
                                </div>

                                {/* Floating Overlay UI */}
                                <div className="absolute top-10 right-10 bg-white p-5 rounded-3xl shadow-xl border border-slate-100 flex items-center gap-4 animate-float" style={{ animationDelay: '1s' }}>
                                    <div className="w-12 h-12 bg-green-500 rounded-2xl flex items-center justify-center text-white font-bold">A+</div>
                                    <div>
                                        <div className="text-[10px] text-slate-400 font-bold uppercase">Safety Rating</div>
                                        <div className="text-sm font-bold">Secure Corridor</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Shadow accent */}
                        <div className="absolute -bottom-10 -left-10 w-full h-full bg-[#14B8A6]/10 rounded-[4rem] -z-10 blur-3xl"></div>
                    </div>
                </div>
            </header>

            {/* Features Section */}
            <section id="features" className="py-40 px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-10">
                        <div className="max-w-2xl">
                            <h2 className="text-5xl font-bold font-heading mb-6 tracking-tight">World-Class Safety Layer</h2>
                            <p className="text-xl text-slate-500">Enterprise-grade security features for individual travelers and groups.</p>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-10">
                        {[
                            { icon: <ShieldCheck className="w-12 h-12 text-[#14B8A6]" />, title: "AI Safety Map", desc: "Dynamic heatmap showing high-risk and secure zones based on real-time crowdsourced reports." },
                            { icon: <Navigation className="w-12 h-12 text-blue-500" />, title: "Safe Route Navigation", desc: "Proprietary algorithm that steers you clear of danger zones, even if it adds a few blocks." },
                            { icon: <AlertTriangle className="w-12 h-12 text-red-500" />, title: "SOS Emergency Alerts", desc: "Double-tap SOS to broadcast your live vitals and location to selected guardians instantly." },
                            { icon: <Bell className="w-12 h-12 text-orange-500" />, title: "Guardian Tracking", desc: "Grant temporary access to your route for loved ones to watch your progress in real-time." },
                            { icon: <MessageSquare className="w-12 h-12 text-[#14B8A6]" />, title: "AI Safety Chatbot", desc: "Instant local intelligence. Ask about customs, local scams, and emergency services any time." },
                            { icon: <Smartphone className="w-12 h-12 text-slate-600" />, title: "Mobile Integration", desc: "Optimized for one-handed operation. Quick-access safety tools at your fingertips." }
                        ].map((feature, i) => (
                            <div key={i} className="card-startup group">
                                <div className="mb-10 w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center group-hover:bg-teal-500 group-hover:text-white transition-colors duration-500 shadow-sm">
                                    {feature.icon}
                                </div>
                                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                                <p className="text-slate-500 leading-relaxed leading-[1.6]">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* AI Engine Section */}
            <section id="ai" className="py-32 px-8 bg-[#0F172A] text-white">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-24">
                    <div className="flex-1 space-y-10">
                        <div className="text-teal-400 font-bold uppercase tracking-[0.2em] text-sm">Deep Learning Engine</div>
                        <h2 className="text-5xl font-bold font-heading tracking-tight leading-tight">Predicting Risk Before <br /> It Occurs.</h2>
                        <div className="space-y-6">
                            {[
                                "Behavioral Pattern Recognition",
                                "Real-time Crime API Integration",
                                "Hyper-local Incident Analysis",
                                "Low-light Environment Detection"
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-4 text-slate-300">
                                    <CheckCircle size={20} className="text-teal-400" />
                                    <span className="text-lg font-medium">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="flex-1 w-full glass-dark p-12 rounded-[3.5rem] border-white/10 text-center">
                        <div className="aspect-square bg-white/5 rounded-[2.5rem] flex items-center justify-center relative">
                            <Lock size={120} className="text-teal-500/20 absolute" />
                            <div className="space-y-4 relative z-10">
                                <div className="text-7xl font-bold font-heading">99.2%</div>
                                <div className="text-teal-400 font-bold uppercase tracking-widest text-sm">Prediction Accuracy</div>
                                <p className="text-slate-400 max-w-xs mx-auto text-sm pt-8">Our neural network processes millions of data points hourly to keep our map precise.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-24 px-8 border-t border-slate-100 text-center">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10 opacity-70">
                    <div className="flex items-center gap-3">
                        <Shield className="text-[#14B8A6] w-6 h-6" />
                        <span className="text-xl font-bold font-heading">SafeVoyage.</span>
                    </div>
                    <p className="text-slate-500 text-sm">© 2026 SafeVoyage Technologies Inc. Built for global protection.</p>
                    <div className="flex gap-8 text-sm font-bold text-slate-400">
                        <a href="#" className="hover:text-teal-600">Privacy</a>
                        <a href="#" className="hover:text-teal-600">Compliance</a>
                        <a href="#" className="hover:text-teal-600">Terms</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
