'use client';

import { useState, useEffect } from 'react';

export default function ReadingModal({ isOpen, onClose, onSave, type, initialData }) {
    const [formData, setFormData] = useState({
        date: new Date().toISOString().split('T')[0],
        timeSlot: 'morning',
        reading: '',
        systolic: '',
        diastolic: '',
        medicine: '',
        notes: ''
    });

    useEffect(() => {
        if (initialData) {
            setFormData({
                ...initialData,
                date: new Date(initialData.date).toISOString().split('T')[0]
            });
        } else {
            setFormData({
                date: new Date().toISOString().split('T')[0],
                timeSlot: 'morning',
                reading: '',
                systolic: '',
                diastolic: '',
                medicine: '',
                notes: ''
            });
        }
    }, [initialData, isOpen]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();

        // Final check for 3-digit readings
        if (type === 'sugar') {
            if (formData.reading > 999) return alert('Reading cannot exceed 999');
        } else {
            if (formData.systolic > 999 || formData.diastolic > 999) return alert('BP values cannot exceed 999');
        }

        onSave(formData);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-6 overflow-hidden">
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]" onClick={onClose}></div>

            <div className="relative w-full max-w-xl bg-white rounded-t-[2.5rem] sm:rounded-[2.5rem] shadow-2xl overflow-hidden animate-in slide-in-from-bottom sm:zoom-in-95 duration-300 max-h-[92vh] flex flex-col">
                <div className="px-6 py-5 sm:px-8 sm:py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/30 sticky top-0 z-10 backdrop-blur-md">
                    <div>
                        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                            {initialData ? 'Edit Entry' : 'Log Entry'}
                        </h2>
                        <p className="text-slate-400 text-[10px] sm:text-xs font-bold uppercase tracking-widest mt-0.5">
                            Secure {type === 'sugar' ? 'Glucose' : 'BP'} record
                        </p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-400">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 sm:p-8 overflow-y-auto space-y-6 sm:space-y-8 pb-10">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                        <div className="space-y-1.5">
                            <label className="text-[10px] sm:text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Date</label>
                            <div className="relative">
                                <input
                                    type="date"
                                    required
                                    className="input-field h-11 sm:h-12 text-sm pl-4 pr-10 cursor-pointer"
                                    value={formData.date}
                                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                />
                                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-[10px] sm:text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Period</label>
                            <select
                                className="input-field h-11 sm:h-12 text-sm appearance-none cursor-pointer"
                                value={formData.timeSlot}
                                onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                            >
                                <option value="morning">Morning (Fasting)</option>
                                <option value="afternoon">Afternoon (Post Meal)</option>
                                <option value="evening">Evening (Bedtime)</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <label className="text-[10px] sm:text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Reading Details</label>
                        {type === 'sugar' ? (
                            <div className="relative group">
                                <input
                                    type="number"
                                    required
                                    min="0"
                                    max="999"
                                    placeholder="e.g. 110"
                                    className="input-field h-11 sm:h-12 text-base font-bold pr-16"
                                    value={formData.reading}
                                    onChange={(e) => setFormData({ ...formData, reading: e.target.value.slice(0, 3) })}
                                />
                                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 font-black text-[10px] uppercase">mg/dL</span>
                            </div>
                        ) : (
                            <div className="grid grid-cols-2 gap-4">
                                <div className="relative group">
                                    <input
                                        type="number"
                                        required
                                        min="0"
                                        max="999"
                                        placeholder="Sys"
                                        className="input-field h-11 sm:h-12 text-base font-bold pr-12"
                                        value={formData.systolic}
                                        onChange={(e) => setFormData({ ...formData, systolic: e.target.value.slice(0, 3) })}
                                    />
                                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-300 font-black text-[9px] uppercase">SYS</span>
                                </div>
                                <div className="relative group">
                                    <input
                                        type="number"
                                        required
                                        min="0"
                                        max="999"
                                        placeholder="Dia"
                                        className="input-field h-11 sm:h-12 text-base font-bold pr-12"
                                        value={formData.diastolic}
                                        onChange={(e) => setFormData({ ...formData, diastolic: e.target.value.slice(0, 3) })}
                                    />
                                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-300 font-black text-[9px] uppercase">DIA</span>
                                </div>
                            </div>
                        )}
                        <p className="text-[9px] text-slate-400 font-medium ml-1">Enter valid 1-3 digit numeric health readings.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                        <div className="space-y-1.5">
                            <label className="text-[10px] sm:text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Pill Name</label>
                            <input
                                type="text"
                                placeholder="Medicine"
                                maxLength="50"
                                className="input-field h-11 sm:h-12 text-sm"
                                value={formData.medicine}
                                onChange={(e) => setFormData({ ...formData, medicine: e.target.value })}
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[10px] sm:text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Extra Notes</label>
                            <input
                                type="text"
                                placeholder="Diet or symptoms"
                                maxLength="100"
                                className="input-field h-11 sm:h-12 text-sm"
                                value={formData.notes}
                                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="pt-2 sm:pt-4 space-y-3">
                        <button type="submit" className="btn-primary w-full py-4 text-base shadow-[#5eba24]/20">
                            {initialData ? 'Update Record' : 'Save Health Entry'}
                        </button>
                        <button
                            type="button"
                            onClick={onClose}
                            className="w-full py-2 text-slate-400 font-bold text-[11px] uppercase tracking-widest hover:text-rose-500 transition-colors"
                        >
                            Discard Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
