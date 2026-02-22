'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/Navbar';
import ReadingModal from '@/components/ReadingModal';
import ReadingTable from '@/components/ReadingTable';
import MonthFilter from '@/components/MonthFilter';
import { generatePDF } from '@/lib/generatePDF';

export default function BPPage() {
    const { user, loading } = useAuth();
    const [readings, setReadings] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [filter, setFilter] = useState({ month: new Date().getMonth() + 1, year: new Date().getFullYear() });

    useEffect(() => {
        if (!loading && user) {
            fetchReadings();
        }
    }, [user, loading, filter]);

    const fetchReadings = async () => {
        const token = localStorage.getItem('token');
        const res = await fetch(`/api/bp?month=${filter.month}&year=${filter.year}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
            const data = await res.json();
            setReadings(data.readings);
        }
    };

    const handleSave = async (formData) => {
        const token = localStorage.getItem('token');
        const url = editingItem ? `/api/bp/${editingItem._id}` : '/api/bp';
        const method = editingItem ? 'PUT' : 'POST';

        const res = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify(formData)
        });

        if (res.ok) {
            setIsModalOpen(false);
            setEditingItem(null);
            fetchReadings();
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this record?')) return;
        const token = localStorage.getItem('token');
        const res = await fetch(`/api/bp/${id}`, {
            method: 'DELETE',
            headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) fetchReadings();
    };

    const handleExport = () => {
        generatePDF('Blood Pressure Report', user.name, filter.month, filter.year, readings, 'bp');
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
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                    <div>
                        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Blood Pressure 💓</h1>
                        <p className="text-slate-500 mt-2 font-medium">Track your systolic and diastolic levels.</p>
                    </div>
                    <button
                        onClick={() => { setEditingItem(null); setIsModalOpen(true); }}
                        className="w-full md:w-auto btn-primary flex items-center justify-center gap-2 py-4 shadow-rose-100 bg-rose-600 hover:bg-rose-700"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
                        </svg>
                        Log New Reading
                    </button>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-10">
                    <MonthFilter
                        selectedMonth={filter.month}
                        selectedYear={filter.year}
                        onChange={(m, y) => setFilter({ month: m, year: y })}
                    />
                    <button
                        onClick={handleExport}
                        className="flex items-center gap-2 text-sm font-black text-rose-600 hover:text-rose-700 bg-white px-6 py-3 rounded-2xl border border-slate-200 transition-all shadow-sm hover:shadow-md active:scale-95 uppercase tracking-widest"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4-4v12" />
                        </svg>
                        Export PDF
                    </button>
                </div>

                <ReadingTable
                    readings={readings}
                    type="bp"
                    onEdit={(item) => { setEditingItem(item); setIsModalOpen(true); }}
                    onDelete={handleDelete}
                />
            </main>

            <ReadingModal
                isOpen={isModalOpen}
                onClose={() => { setIsModalOpen(false); setEditingItem(null); }}
                onSave={handleSave}
                type="bp"
                initialData={editingItem}
            />
        </div>
    );
}
