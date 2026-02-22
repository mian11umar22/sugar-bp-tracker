'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import Navbar from '@/components/Navbar';

export default function Dashboard() {
    const { user, loading } = useAuth();
    const [latestSugar, setLatestSugar] = useState(null);
    const [latestBP, setLatestBP] = useState(null);

    useEffect(() => {
        if (!loading && user) {
            fetchLatest();
        }
    }, [user, loading]);

    const fetchLatest = async () => {
        const token = localStorage.getItem('token');
        const [sugarRes, bpRes] = await Promise.all([
            fetch('/api/sugar/latest', { headers: { Authorization: `Bearer ${token}` } }),
            fetch('/api/bp/latest', { headers: { Authorization: `Bearer ${token}` } })
        ]);

        if (sugarRes.ok) {
            const data = await sugarRes.json();
            setLatestSugar(data.latest);
        }
        if (bpRes.ok) {
            const data = await bpRes.json();
            setLatestBP(data.latest);
        }
    };

    if (loading) return (
        <div className="flex items-center justify-center min-h-screen bg-slate-50">
            <div className="animate-pulse flex flex-col items-center gap-4">
                <div className="w-12 h-12 bg-[#5eba24]/20 rounded-full"></div>
                <div className="h-4 w-32 bg-[#5eba24]/10 rounded-full"></div>
            </div>
        </div>
    );

    return (
        <div className="bg-slate-50 min-h-screen">
            <Navbar />

            <main className="max-w-5xl mx-auto px-6 py-12">
                <header className="mb-12">
                    <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
                        Hi, <span className="text-[#5eba24] font-black">{user?.name}</span>
                    </h1>
                    <p className="text-slate-500 mt-2 font-medium">
                        Here's a summary of your latest health vitals.
                    </p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                    {/* Blood Glucose Card */}
                    <div className="glass-card p-8 rounded-[2rem] hover:translate-y-[-4px] transition-all duration-300">
                        <div className="flex justify-between items-center mb-8">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                </div>
                                <h2 className="text-xl font-bold text-slate-800">Blood Glucose</h2>
                            </div>
                            <span className="bg-emerald-50 text-emerald-600 text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest border border-emerald-100">
                                Latest
                            </span>
                        </div>

                        <div className="mb-8">
                            {latestSugar ? (
                                <div>
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-5xl font-black text-slate-900 leading-none tracking-tight">
                                            {latestSugar.reading}
                                        </span>
                                        <span className="text-lg font-bold text-slate-400">mg/dL</span>
                                    </div>
                                    <p className="text-slate-400 text-sm mt-3 font-medium flex items-center gap-2">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        {new Date(latestSugar.date).toDateString()} • {latestSugar.timeSlot.charAt(0).toUpperCase() + latestSugar.timeSlot.slice(1)}
                                    </p>
                                </div>
                            ) : (
                                <p className="text-slate-400 font-medium italic">No records found yet</p>
                            )}
                        </div>

                        <Link href="/dashboard/sugar" className="w-full flex justify-center items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-2xl transition-all shadow-xl shadow-slate-200 active:scale-[0.98]">
                            View Glucose Log
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                    </div>

                    {/* Blood Pressure Card */}
                    <div className="glass-card p-8 rounded-[2rem] hover:translate-y-[-4px] transition-all duration-300">
                        <div className="flex justify-between items-center mb-8">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-rose-100 rounded-2xl flex items-center justify-center text-rose-600">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                    </svg>
                                </div>
                                <h2 className="text-xl font-bold text-slate-800">Blood Pressure</h2>
                            </div>
                            <span className="bg-rose-50 text-rose-600 text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest border border-rose-100">
                                Latest
                            </span>
                        </div>

                        <div className="mb-8">
                            {latestBP ? (
                                <div>
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-5xl font-black text-slate-900 leading-none tracking-tight">
                                            {latestBP.systolic}<span className="text-slate-300 mx-1">/</span>{latestBP.diastolic}
                                        </span>
                                        <span className="text-lg font-bold text-slate-400">mmHg</span>
                                    </div>
                                    <p className="text-slate-400 text-sm mt-3 font-medium flex items-center gap-2">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        {new Date(latestBP.date).toDateString()} • {latestBP.timeSlot.charAt(0).toUpperCase() + latestBP.timeSlot.slice(1)}
                                    </p>
                                </div>
                            ) : (
                                <p className="text-slate-400 font-medium italic">No records found yet</p>
                            )}
                        </div>

                        <Link href="/dashboard/bp" className="w-full flex justify-center items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-2xl transition-all shadow-xl shadow-slate-200 active:scale-[0.98]">
                            View BP Log
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                    </div>
                </div>

                <section className="bg-gradient-to-br from-[#5eba24] to-[#4ea51f] p-10 rounded-[2.5rem] text-white shadow-2xl shadow-[#5eba24]/20 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-500">
                        <svg className="w-48 h-48" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                        </svg>
                    </div>
                    <div className="relative z-10">
                        <h3 className="text-3xl font-black mb-3 italic">Precision Monitoring. Better Health.</h3>
                        <p className="text-emerald-50 max-w-xl text-lg font-medium leading-relaxed">
                            Consistently tracking your vitals is the first step towards a healthier life. Keep your records up to date for better medical consultation.
                        </p>
                    </div>
                </section>
            </main>
        </div>
    );
}
