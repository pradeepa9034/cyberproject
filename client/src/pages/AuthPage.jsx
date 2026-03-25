import React, { useState } from 'react';
import { Shield, Mail, Lock, User, ArrowRight, Loader2, AlertCircle, ChevronLeft } from 'lucide-react';
import { authAPI } from '../services/api';

const AuthPage = ({ onAuthSuccess, onBack }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const res = isLogin
                ? await authAPI.login({ email: formData.email, password: formData.password })
                : await authAPI.register(formData);

            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));
            onAuthSuccess(res.data.user);
        } catch (err) {
            setError(err.response?.data?.message || 'Authentication failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-[#F8FAFC] relative overflow-hidden selection:bg-teal-500/20">
            {/* Background Decorative Elements */}
            <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-teal-500/5 rounded-full blur-[100px]"></div>
            <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px]"></div>

            <div className="w-full max-w-[480px] z-10 animate-fade-in-up">
                <div className="text-center mb-10">
                    <button
                        onClick={onBack}
                        className="inline-flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-teal-600 transition-colors mb-8 group"
                    >
                        <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to home
                    </button>

                    <div className="flex justify-center mb-6">
                        <div className="w-16 h-16 bg-[#0F172A] rounded-[1.5rem] flex items-center justify-center shadow-xl shadow-slate-900/10">
                            <Shield className="text-[#14B8A6] w-8 h-8" />
                        </div>
                    </div>

                    <h1 className="text-4xl font-black font-heading tracking-tight mb-3 text-[#0F172A]">
                        {isLogin ? 'Welcome back.' : 'Create account.'}
                    </h1>
                    <p className="text-slate-500 font-medium">
                        {isLogin ? 'Enter your credentials to access your dashboard.' : 'Join 50k+ travelers securing their journeys.'}
                    </p>
                </div>

                <div className="bg-white p-10 rounded-[2.5rem] shadow-premium border border-slate-100">
                    {error && (
                        <div className="mb-8 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600 text-sm font-bold">
                            <AlertCircle size={18} />
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {!isLogin && (
                            <div className="space-y-2">
                                <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Full Name</label>
                                <div className="relative group">
                                    <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-teal-500 transition-colors" />
                                    <input
                                        type="text"
                                        required
                                        placeholder="John Doe"
                                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 pl-14 outline-none focus:border-teal-500/50 focus:ring-4 ring-teal-500/5 transition-all font-medium"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Email Address</label>
                            <div className="relative group">
                                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-teal-500 transition-colors" />
                                <input
                                    type="email"
                                    required
                                    placeholder="name@example.com"
                                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 pl-14 outline-none focus:border-teal-500/50 focus:ring-4 ring-teal-500/5 transition-all font-medium"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center ml-1">
                                <label className="text-xs font-black uppercase tracking-widest text-slate-400">Password</label>
                                {isLogin && <button type="button" className="text-[10px] font-black uppercase tracking-widest text-teal-600 hover:text-teal-700">Forgot?</button>}
                            </div>
                            <div className="relative group">
                                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-teal-500 transition-colors" />
                                <input
                                    type="password"
                                    required
                                    placeholder="••••••••"
                                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 pl-14 outline-none focus:border-teal-500/50 focus:ring-4 ring-teal-500/5 transition-all font-medium"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full btn-teal py-5 text-lg"
                        >
                            {loading ? <Loader2 className="animate-spin" /> : (isLogin ? 'Sign In' : 'Create Account')}
                            {!loading && <ArrowRight size={20} />}
                        </button>
                    </form>

                    <div className="mt-10 pt-8 border-t border-slate-50 text-center">
                        <p className="text-slate-400 font-bold text-sm">
                            {isLogin ? "Don't have an account?" : "Already have an account?"}
                            <button
                                onClick={() => setIsLogin(!isLogin)}
                                className="ml-2 text-teal-600 hover:text-teal-700 transition-colors"
                            >
                                {isLogin ? 'Sign up for free' : 'Log in here'}
                            </button>
                        </p>
                    </div>
                </div>

                <div className="mt-12 text-center">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-300">
                        Secured by SafeVoyage Enterprise Guard
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AuthPage;
