'use client';

export default function MonthFilter({ selectedMonth, selectedYear, onChange }) {
    const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    const currentYear = new Date().getFullYear();
    const years = [currentYear, currentYear - 1, currentYear - 2];

    return (
        <div className="flex flex-wrap items-center gap-3 bg-white p-2 rounded-2xl border border-slate-200/60 shadow-sm shadow-slate-100/50 w-fit">
            <div className="relative group">
                <select
                    value={selectedMonth}
                    onChange={(e) => onChange(parseInt(e.target.value), selectedYear)}
                    className="appearance-none bg-slate-50 text-slate-900 text-xs font-black uppercase tracking-widest px-6 py-3 pr-10 rounded-xl border border-transparent focus:border-[#5eba24]/20 focus:ring-4 focus:ring-[#5eba24]/5 transition-all cursor-pointer outline-none"
                >
                    {months.map((m, i) => (
                        <option key={m} value={i + 1} className="font-sans normal-case tracking-normal">{m}</option>
                    ))}
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-hover:text-[#5eba24] transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" />
                    </svg>
                </div>
            </div>

            <div className="relative group">
                <select
                    value={selectedYear}
                    onChange={(e) => onChange(selectedMonth, parseInt(e.target.value))}
                    className="appearance-none bg-slate-50 text-slate-900 text-xs font-black uppercase tracking-widest px-6 py-3 pr-10 rounded-xl border border-transparent focus:border-[#5eba24]/20 focus:ring-4 focus:ring-[#5eba24]/5 transition-all cursor-pointer outline-none"
                >
                    {years.map((y) => (
                        <option key={y} value={y} className="font-sans normal-case tracking-normal">{y}</option>
                    ))}
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-hover:text-[#5eba24] transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" />
                    </svg>
                </div>
            </div>
        </div>
    );
}
