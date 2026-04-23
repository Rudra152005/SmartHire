import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Briefcase, ShieldCheck, Zap, Users, ArrowRight } from 'lucide-react';

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-white">
            {/* Navbar */}
            <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 premium-gradient rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
                            <Briefcase className="text-white w-6 h-6" />
                        </div>
                        <span className="text-2xl font-bold text-slate-900 tracking-tight">SmartHire</span>
                    </div>
                    <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
                        <a href="#features" className="hover:text-indigo-600 transition-colors">Features</a>
                        <a href="#about" className="hover:text-indigo-600 transition-colors">About</a>
                        <Link to="/login" className="hover:text-indigo-600 transition-colors">Sign In</Link>
                        <Link to="/register" className="px-6 py-2.5 premium-gradient text-white rounded-full shadow-lg shadow-indigo-100 hover:scale-105 transition-all">Get Started</Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="pt-40 pb-20 px-6">
                <div className="max-w-7xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <span className="px-4 py-1.5 bg-indigo-50 text-indigo-600 text-xs font-bold rounded-full uppercase tracking-wider mb-6 inline-block">
                            AI-Powered Recruitment
                        </span>
                        <h1 className="text-6xl md:text-7xl font-black text-slate-900 mb-8 leading-[1.1]">
                            Hire Smarter, <br />
                            <span className="text-transparent bg-clip-text premium-gradient">Not Harder.</span>
                        </h1>
                        <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
                            The intelligent ATS platform that uses advanced algorithms to rank resumes and find your perfect candidate in seconds.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <Link to="/register" className="px-8 py-4 bg-indigo-600 text-white font-bold rounded-2xl flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 group">
                                Start Hiring Now <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <button className="px-8 py-4 bg-white text-slate-900 font-bold rounded-2xl border border-slate-200 hover:bg-slate-50 transition-all">
                                View Demo
                            </button>
                        </div>
                    </motion.div>

                    {/* Dashboard Preview */}
                    <motion.div 
                        initial={{ opacity: 0, y: 100 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="mt-20 relative"
                    >
                        <div className="absolute inset-0 bg-indigo-500 blur-[120px] opacity-20 -z-10 rounded-full"></div>
                        <div className="bg-slate-900 rounded-3xl p-4 shadow-2xl border border-slate-800">
                            <img 
                                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2426" 
                                alt="Dashboard" 
                                className="rounded-2xl w-full h-auto opacity-90"
                            />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Features */}
            <section id="features" className="py-20 bg-slate-50 dark:bg-slate-900/50">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-16">Everything you need to hire faster</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="p-8 bg-white dark:bg-slate-800 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all">
                            <div className="w-14 h-14 bg-indigo-100 dark:bg-indigo-900/50 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                                <Zap className="text-indigo-600 w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold mb-4">AI Resume Parsing</h3>
                            <p className="text-slate-600 dark:text-slate-400">Automatically extract skills, experience, and education from PDF and DOC resumes.</p>
                        </div>
                        <div className="p-8 bg-white dark:bg-slate-800 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all">
                            <div className="w-14 h-14 bg-purple-100 dark:bg-purple-900/50 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                                <ShieldCheck className="text-purple-600 w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold mb-4">ATS Ranking</h3>
                            <p className="text-slate-600 dark:text-slate-400">Rank candidates based on how well they match your job requirements and skills.</p>
                        </div>
                        <div className="p-8 bg-white dark:bg-slate-800 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all">
                            <div className="w-14 h-14 bg-pink-100 dark:bg-pink-900/50 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                                <Users className="text-pink-600 w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold mb-4">Unified Dashboard</h3>
                            <p className="text-slate-600 dark:text-slate-400">Manage jobs, applications, and candidates from a single, beautiful interface.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
