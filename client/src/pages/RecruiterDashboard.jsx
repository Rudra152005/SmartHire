import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Briefcase, Users, FileText, Check, X, LogOut, Layout, BarChart3, TrendingUp, MoreVertical } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const RecruiterDashboard = () => {
    const [jobs, setJobs] = useState([]);
    const [selectedJob, setSelectedJob] = useState(null);
    const [applications, setApplications] = useState([]);
    const [showPostJob, setShowPostJob] = useState(false);
    const [loading, setLoading] = useState(true);
    const [view, setView] = useState('overview'); // Added this
    const { logout, user } = useAuth();
    const navigate = useNavigate();

    // Form state
    const [newJob, setNewJob] = useState({
        title: '', company: '', location: '', type: 'Full-time', salary: '', description: '', requirements: '', skills: ''
    });

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            const { data } = await axios.get('http://localhost:5001/api/jobs/recruiter');
            setJobs(data);
            if (data.length > 0 && !selectedJob) handleJobSelect(data[0]);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleJobSelect = async (job) => {
        setSelectedJob(job);
        try {
            const { data } = await axios.get(`http://localhost:5001/api/applications/job/${job._id}`);
            setApplications(data);
        } catch (err) {
            console.error(err);
        }
    };

    const handlePostJob = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                ...newJob,
                requirements: newJob.requirements.split(',').map(s => s.trim()),
                skills: newJob.skills.split(',').map(s => s.trim())
            };
            await axios.post('http://localhost:5001/api/jobs', payload);
            setShowPostJob(false);
            fetchJobs();
        } catch (err) {
            alert('Failed to post job.');
        }
    };

    const handleStatusUpdate = async (appId, status) => {
        try {
            await axios.put(`http://localhost:5001/api/applications/${appId}/status`, { status });
            handleJobSelect(selectedJob);
        } catch (err) {
            alert('Failed to update status.');
        }
    };

    return (
        <div className="min-h-screen bg-white flex text-slate-900">
            {/* Sidebar */}
            <div className="w-64 bg-slate-50 border-r border-slate-200 hidden md:flex flex-col">
                <div className="p-8 flex items-center gap-3">
                    <div className="w-10 h-10 premium-gradient rounded-xl flex items-center justify-center shadow-lg shadow-indigo-100">
                        <Briefcase className="text-white w-6 h-6" />
                    </div>
                    <span className="text-2xl font-bold tracking-tight">SmartHire</span>
                </div>
                <nav className="flex-1 px-4 space-y-2 mt-4">
                    <button 
                        onClick={() => setView('overview')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${view === 'overview' ? 'bg-indigo-50 text-indigo-600 shadow-sm' : 'text-slate-600 hover:bg-white hover:shadow-sm'}`}
                    >
                        <Layout className="w-5 h-5" /> Overview
                    </button>
                    <button 
                        onClick={() => setView('jobs')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${view === 'jobs' ? 'bg-indigo-50 text-indigo-600 shadow-sm' : 'text-slate-600 hover:bg-white hover:shadow-sm'}`}
                    >
                        <Briefcase className="w-5 h-5" /> My Jobs
                    </button>
                    <button 
                        onClick={() => setView('candidates')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${view === 'candidates' ? 'bg-indigo-50 text-indigo-600 shadow-sm' : 'text-slate-600 hover:bg-white hover:shadow-sm'}`}
                    >
                        <Users className="w-5 h-5" /> Candidates
                    </button>
                </nav>
                <div className="p-4 border-t border-slate-200">
                    <button onClick={() => { logout(); navigate('/login'); }} className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition-all font-medium">
                        <LogOut className="w-5 h-5" /> Logout
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 p-10 overflow-y-auto h-screen bg-white">
                <header className="flex justify-between items-start mb-12">
                    <div>
                        <h1 className="text-4xl font-black tracking-tight text-slate-900 mb-1">Recruiter Panel</h1>
                        <p className="text-slate-500 font-medium">Manage your postings and screen applicants.</p>
                    </div>
                    <button 
                        onClick={() => setShowPostJob(true)}
                        className="px-8 py-4 bg-indigo-600 text-white font-bold rounded-2xl flex items-center gap-3 hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-100"
                    >
                        <Plus className="w-6 h-6" /> Post New Job
                    </button>
                </header>

                <div className="grid lg:grid-cols-4 gap-8">
                    {/* Jobs List */}
                    <div className="lg:col-span-1 space-y-4">
                        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Active Postings</h2>
                        <div className="space-y-3">
                            {jobs.map(job => (
                                <button 
                                    key={job._id}
                                    onClick={() => handleJobSelect(job)}
                                    className={`w-full text-left p-4 rounded-2xl border transition-all ${selectedJob?._id === job._id ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg' : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-indigo-300'}`}
                                >
                                    <h3 className="font-bold text-sm truncate">{job.title}</h3>
                                    <p className={`text-[10px] uppercase font-bold mt-1 ${selectedJob?._id === job._id ? 'text-indigo-100' : 'text-slate-400'}`}>{job.location} • {job.type}</p>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Applicant Screening */}
                    <div className="lg:col-span-3">
                        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 overflow-hidden shadow-sm">
                            <div className="p-6 border-b border-slate-50 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
                                <div>
                                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                                        {selectedJob ? `Applicants for ${selectedJob.title}` : 'Select a job to view applicants'}
                                    </h2>
                                    <p className="text-xs text-slate-500 mt-1">Sorted by ATS Match Score</p>
                                </div>
                                <div className="flex gap-2">
                                    <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 text-xs font-bold rounded-full">
                                        {applications.length} Candidates
                                    </span>
                                </div>
                            </div>
                            <div className="divide-y divide-slate-50 dark:divide-slate-800">
                                {applications.length === 0 ? (
                                    <div className="p-20 text-center text-slate-400">
                                        <Users className="w-12 h-12 mx-auto mb-4 opacity-20" />
                                        <p>No applications received yet for this position.</p>
                                    </div>
                                ) : (
                                    applications.map(app => (
                                        <div key={app._id} className="p-6 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all flex items-center justify-between">
                                            <div className="flex items-center gap-6">
                                                <div className="relative">
                                                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-xl ${app.atsScore > 80 ? 'bg-green-100 text-green-600' : app.atsScore > 50 ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-600'}`}>
                                                        {app.candidate?.name?.[0]}
                                                    </div>
                                                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-white dark:bg-slate-700 rounded-lg shadow-sm flex items-center justify-center text-[10px] font-black border border-slate-100 dark:border-slate-600">
                                                        {app.atsScore}%
                                                    </div>
                                                </div>
                                                <div>
                                                    <h4 className="font-bold text-slate-900 dark:text-white">{app.candidate?.name}</h4>
                                                    <p className="text-sm text-slate-500">{app.candidate?.email}</p>
                                                    <div className="flex gap-2 mt-2">
                                                        {app.candidate?.profile?.skills?.slice(0, 3).map(s => (
                                                            <span key={s} className="text-[10px] px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded-md font-medium">{s}</span>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <a 
                                                    href={`http://localhost:5001/${app.resumeUrl}`} 
                                                    target="_blank" 
                                                    rel="noreferrer"
                                                    className="p-3 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-xl transition-all"
                                                    title="View Resume"
                                                >
                                                    <FileText className="w-5 h-5" />
                                                </a>
                                                <button 
                                                    onClick={() => handleStatusUpdate(app._id, 'shortlisted')}
                                                    className={`p-3 rounded-xl transition-all ${app.status === 'shortlisted' ? 'bg-green-600 text-white shadow-lg' : 'text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20'}`}
                                                    title="Shortlist"
                                                >
                                                    <Check className="w-5 h-5" />
                                                </button>
                                                <button 
                                                    onClick={() => handleStatusUpdate(app._id, 'rejected')}
                                                    className={`p-3 rounded-xl transition-all ${app.status === 'rejected' ? 'bg-red-600 text-white shadow-lg' : 'text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20'}`}
                                                    title="Reject"
                                                >
                                                    <X className="w-5 h-5" />
                                                </button>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Post Job Modal */}
            <AnimatePresence>
                {showPostJob && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
                        <motion.div 
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
                            onClick={() => setShowPostJob(false)}
                        />
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden"
                        >
                            <div className="p-8 border-b border-slate-50 dark:border-slate-800">
                                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Post New Job Opening</h2>
                                <p className="text-slate-500">Fill in the details to attract the best talent.</p>
                            </div>
                            <form onSubmit={handlePostJob} className="p-8 grid md:grid-cols-2 gap-6">
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Company Name</label>
                                        <input 
                                            type="text" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                                            value={newJob.company} onChange={e => setNewJob({...newJob, company: e.target.value})} placeholder="Acme Corp" required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Job Title</label>
                                        <input 
                                            type="text" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                                            value={newJob.title} onChange={e => setNewJob({...newJob, title: e.target.value})} required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Location</label>
                                        <input 
                                            type="text" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                                            value={newJob.location} onChange={e => setNewJob({...newJob, location: e.target.value})} required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Salary Range</label>
                                        <input 
                                            type="text" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                                            value={newJob.salary} onChange={e => setNewJob({...newJob, salary: e.target.value})} placeholder="$100k - $120k"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Required Skills (comma separated)</label>
                                        <input 
                                            type="text" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                                            value={newJob.skills} onChange={e => setNewJob({...newJob, skills: e.target.value})} placeholder="React, Node.js, AWS"
                                        />
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Description</label>
                                        <textarea 
                                            rows="4" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                                            value={newJob.description} onChange={e => setNewJob({...newJob, description: e.target.value})} required
                                        />
                                    </div>
                                </div>
                                <div className="md:col-span-2 flex gap-4 pt-4">
                                    <button type="submit" className="flex-1 py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-lg">Post Position</button>
                                    <button type="button" onClick={() => setShowPostJob(false)} className="px-8 py-4 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold rounded-xl hover:bg-slate-200 transition-all">Cancel</button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default RecruiterDashboard;
