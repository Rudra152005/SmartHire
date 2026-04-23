import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Search, Briefcase, MapPin, DollarSign, Clock, CheckCircle, FileText, Layout, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const CandidateDashboard = () => {
    const [jobs, setJobs] = useState([]);
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [view, setView] = useState('dashboard'); // Added this
    const { logout, user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [jobsRes, appsRes] = await Promise.all([
                axios.get('http://localhost:5001/api/jobs'),
                axios.get('http://localhost:5001/api/applications/my-applications')
            ]);
            setJobs(jobsRes.data);
            setApplications(appsRes.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleApply = async (jobId, e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('jobId', jobId);
        formData.append('resume', file);

        try {
            await axios.post('http://localhost:5001/api/applications/apply', formData);
            alert('Application submitted successfully!');
            fetchData();
        } catch (err) {
            alert('Failed to apply. Check console.');
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex">
            {/* Sidebar */}
            <div className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 hidden md:flex flex-col">
                <div className="p-6 flex items-center gap-2">
                    <div className="w-8 h-8 premium-gradient rounded-lg flex items-center justify-center">
                        <Briefcase className="text-white w-5 h-5" />
                    </div>
                    <span className="text-xl font-bold text-slate-900 dark:text-white">SmartHire</span>
                </div>
                <nav className="flex-1 px-4 space-y-2 mt-4">
                    <button 
                        onClick={() => setView('dashboard')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${view === 'dashboard' ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                    >
                        <Layout className="w-5 h-5" /> Dashboard
                    </button>
                    <button 
                        onClick={() => setView('find')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${view === 'find' ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                    >
                        <Briefcase className="w-5 h-5" /> Find Jobs
                    </button>
                    <button 
                        onClick={() => setView('apps')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${view === 'apps' ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                    >
                        <CheckCircle className="w-5 h-5" /> Applications
                    </button>
                </nav>
                <div className="p-4 border-t border-slate-200 dark:border-slate-800">
                    <button 
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl transition-all font-medium"
                    >
                        <LogOut className="w-5 h-5" /> Logout
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 p-8">
                <header className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Welcome back, {user?.name}!</h1>
                        <p className="text-slate-500">Explore new opportunities today.</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="relative hidden sm:block">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input 
                                type="text" 
                                placeholder="Search jobs..."
                                className="pl-10 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="w-10 h-10 bg-slate-200 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 font-bold">
                            {user?.name?.[0]}
                        </div>
                    </div>
                </header>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Job Listings (Shown in Dashboard or Find Jobs) */}
                    {(view === 'dashboard' || view === 'find') && (
                        <div className="lg:col-span-2 space-y-6">
                            <div className="flex justify-between items-center">
                                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                                    {view === 'dashboard' ? 'Latest Job Openings' : 'All Available Jobs'}
                                </h2>
                            </div>
                            {loading ? (
                                <div className="animate-pulse space-y-4">
                                    {[1, 2, 3].map(i => <div key={i} className="h-32 bg-slate-200 dark:bg-slate-800 rounded-3xl"></div>)}
                                </div>
                            ) : (
                                jobs.filter(j => j.title.toLowerCase().includes(searchTerm.toLowerCase())).map(job => (
                                    <motion.div 
                                        key={job._id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 hover:shadow-lg transition-all"
                                    >
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="flex gap-4">
                                                <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl flex items-center justify-center text-indigo-600 font-bold text-xl">
                                                    {job.company?.[0]}
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-lg text-slate-900 dark:text-white">{job.title}</h3>
                                                    <p className="text-slate-500 text-sm">{job.company} • {job.location}</p>
                                                </div>
                                            </div>
                                            <span className="px-3 py-1 bg-green-50 dark:bg-green-900/20 text-green-600 text-xs font-bold rounded-full uppercase">
                                                {job.type}
                                            </span>
                                        </div>
                                        <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 line-clamp-2">{job.description}</p>
                                        <div className="flex items-center justify-between pt-4 border-t border-slate-50 dark:border-slate-800">
                                            <div className="flex gap-4 text-xs font-medium text-slate-400">
                                                <span className="flex items-center gap-1"><DollarSign className="w-3.5 h-3.5" /> {job.salary || 'Competitive'}</span>
                                                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {new Date(job.createdAt).toLocaleDateString()}</span>
                                            </div>
                                            <label className="cursor-pointer px-5 py-2 bg-indigo-600 text-white text-sm font-bold rounded-xl hover:bg-indigo-700 transition-all">
                                                Apply with Resume
                                                <input type="file" className="hidden" accept=".pdf,.doc,.docx" onChange={(e) => handleApply(job._id, e)} />
                                            </label>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </div>
                    )}

                    {/* Applications Tracker (Shown in Dashboard or Applications) */}
                    {(view === 'dashboard' || view === 'apps') && (
                        <div className={`${view === 'apps' ? 'lg:col-span-3' : 'lg:col-span-1'} space-y-6`}>
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Your Applications</h2>
                            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 space-y-6">
                                {applications.length === 0 ? (
                                    <p className="text-slate-400 text-center py-10">No applications yet.</p>
                                ) : (
                                    <div className={view === 'apps' ? 'grid md:grid-cols-2 gap-6' : 'space-y-6'}>
                                        {applications.map(app => (
                                            <div key={app._id} className="flex gap-4 pb-6 border-b border-slate-50 dark:border-slate-800 last:border-0 last:pb-0">
                                                <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center">
                                                    <FileText className="text-slate-400 w-5 h-5" />
                                                </div>
                                                <div className="flex-1">
                                                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">{app.job?.title}</h4>
                                                    <p className="text-xs text-slate-400 mb-2">{app.job?.company}</p>
                                                    <div className="flex items-center justify-between">
                                                        <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                                                            app.status === 'applied' ? 'bg-blue-50 text-blue-600' :
                                                            app.status === 'shortlisted' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                                                        }`}>
                                                            {app.status}
                                                        </span>
                                                        <span className="text-[10px] font-bold text-slate-400">Score: {app.atsScore}%</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CandidateDashboard;
