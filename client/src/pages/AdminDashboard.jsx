import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Users, Briefcase, FileText, Settings, LogOut, BarChart3, ShieldCheck, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const [stats, setStats] = useState({ users: 0, recruiters: 0, jobs: 0, applications: 0 });
    const [loading, setLoading] = useState(true);
    const { logout, user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        // Mocking stats for demo purposes since we don't have a specific admin stats endpoint yet
        setStats({
            users: 1250,
            recruiters: 85,
            jobs: 320,
            applications: 4800
        });
        setLoading(false);
    }, []);

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex">
            {/* Sidebar */}
            <div className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 hidden md:flex flex-col">
                <div className="p-6 flex items-center gap-2">
                    <div className="w-8 h-8 premium-gradient rounded-lg flex items-center justify-center shadow-lg">
                        <ShieldCheck className="text-white w-5 h-5" />
                    </div>
                    <span className="text-xl font-bold text-slate-900 dark:text-white">AdminHub</span>
                </div>
                <nav className="flex-1 px-4 space-y-2 mt-4">
                    <button className="w-full flex items-center gap-3 px-4 py-3 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 rounded-xl font-medium">
                        <BarChart3 className="w-5 h-5" /> Analytics
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-all">
                        <Users className="w-5 h-5" /> User Management
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-all">
                        <Briefcase className="w-5 h-5" /> Job Moderation
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-all">
                        <Settings className="w-5 h-5" /> System Settings
                    </button>
                </nav>
                <div className="p-4 border-t border-slate-200 dark:border-slate-800">
                    <button onClick={() => { logout(); navigate('/login'); }} className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl transition-all font-medium">
                        <LogOut className="w-5 h-5" /> Logout
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 p-8 overflow-y-auto h-screen">
                <header className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Admin Dashboard</h1>
                        <p className="text-slate-500">System-wide overview and analytics.</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="flex -space-x-2">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-900 bg-slate-200 flex items-center justify-center font-bold text-xs">U{i}</div>
                            ))}
                        </div>
                        <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
                            {user?.name?.[0] || 'A'}
                        </div>
                    </div>
                </header>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                    <div className="p-6 bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800">
                        <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center text-blue-600 mb-4">
                            <Users className="w-6 h-6" />
                        </div>
                        <p className="text-slate-500 text-sm font-medium">Total Users</p>
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{stats.users.toLocaleString()}</h3>
                        <div className="mt-2 flex items-center text-xs text-green-500 font-bold">
                            <TrendingUp className="w-3 h-3 mr-1" /> +12% from last month
                        </div>
                    </div>
                    <div className="p-6 bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800">
                        <div className="w-12 h-12 bg-purple-50 dark:bg-purple-900/20 rounded-2xl flex items-center justify-center text-purple-600 mb-4">
                            <Briefcase className="w-6 h-6" />
                        </div>
                        <p className="text-slate-500 text-sm font-medium">Active Jobs</p>
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{stats.jobs.toLocaleString()}</h3>
                        <div className="mt-2 flex items-center text-xs text-green-500 font-bold">
                            <TrendingUp className="w-3 h-3 mr-1" /> +5% from last month
                        </div>
                    </div>
                    <div className="p-6 bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800">
                        <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl flex items-center justify-center text-indigo-600 mb-4">
                            <FileText className="w-6 h-6" />
                        </div>
                        <p className="text-slate-500 text-sm font-medium">Total Applications</p>
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{stats.applications.toLocaleString()}</h3>
                        <div className="mt-2 flex items-center text-xs text-green-500 font-bold">
                            <TrendingUp className="w-3 h-3 mr-1" /> +24% from last month
                        </div>
                    </div>
                    <div className="p-6 bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800">
                        <div className="w-12 h-12 bg-pink-50 dark:bg-pink-900/20 rounded-2xl flex items-center justify-center text-pink-600 mb-4">
                            <ShieldCheck className="w-6 h-6" />
                        </div>
                        <p className="text-slate-500 text-sm font-medium">Pending Approvals</p>
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">14</h3>
                        <div className="mt-2 flex items-center text-xs text-orange-500 font-bold">
                            <AlertCircle className="w-3 h-3 mr-1" /> Needs attention
                        </div>
                    </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                    {/* Recent Users Table */}
                    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 shadow-sm">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Recent Users</h2>
                            <button className="text-indigo-600 text-sm font-bold hover:underline">View all</button>
                        </div>
                        <div className="space-y-4">
                            {[
                                { name: 'Alex Johnson', email: 'alex@example.com', role: 'Candidate', status: 'Active' },
                                { name: 'Sarah Miller', email: 'sarah@techcorp.com', role: 'Recruiter', status: 'Pending' },
                                { name: 'Mike Ross', email: 'mike@dev.io', role: 'Candidate', status: 'Active' },
                                { name: 'Emma Wilson', email: 'emma@hrpro.com', role: 'Recruiter', status: 'Active' },
                            ].map((u, i) => (
                                <div key={i} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-white dark:bg-slate-700 rounded-xl flex items-center justify-center font-bold text-slate-400">
                                            {u.name[0]}
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-bold text-slate-900 dark:text-white">{u.name}</h4>
                                            <p className="text-xs text-slate-500">{u.email}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs font-bold text-slate-900 dark:text-white">{u.role}</p>
                                        <p className={`text-[10px] font-black uppercase ${u.status === 'Active' ? 'text-green-500' : 'text-orange-500'}`}>{u.status}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* System Health */}
                    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 shadow-sm">
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">System Health</h2>
                        <div className="space-y-6">
                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-slate-600 dark:text-slate-400 font-medium">Server Load</span>
                                    <span className="text-indigo-600 font-bold">24%</span>
                                </div>
                                <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-indigo-600 rounded-full" style={{ width: '24%' }}></div>
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-slate-600 dark:text-slate-400 font-medium">Database Usage</span>
                                    <span className="text-purple-600 font-bold">68%</span>
                                </div>
                                <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-purple-600 rounded-full" style={{ width: '68%' }}></div>
                                </div>
                            </div>
                            <div className="pt-4 grid grid-cols-2 gap-4">
                                <div className="p-4 bg-green-50 dark:bg-green-900/10 rounded-2xl border border-green-100 dark:border-green-900/20">
                                    <p className="text-xs font-bold text-green-600 uppercase mb-1">API Status</p>
                                    <p className="text-sm font-bold text-slate-900 dark:text-white">All systems operational</p>
                                </div>
                                <div className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-2xl border border-blue-100 dark:border-blue-900/20">
                                    <p className="text-xs font-bold text-blue-600 uppercase mb-1">Backup</p>
                                    <p className="text-sm font-bold text-slate-900 dark:text-white">Completed 2h ago</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
