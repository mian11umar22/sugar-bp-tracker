'use client';

export default function ReadingTable({ readings, type, onEdit, onDelete }) {
    const groupedReadings = readings.reduce((acc, curr) => {
        const date = new Date(curr.date).toLocaleDateString(undefined, {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
        if (!acc[date]) acc[date] = {};
        acc[date][curr.timeSlot] = curr;
        return acc;
    }, {});

    const getStatusColor = (reading, type, slot) => {
        if (type === 'sugar') {
            const val = parseInt(reading);
            if (val < 70) return 'text-rose-600 bg-rose-50 border-rose-100';
            if (val <= 140) return 'text-emerald-600 bg-emerald-50 border-emerald-100';
            if (val <= 199) return 'text-amber-600 bg-amber-50 border-amber-100';
            return 'text-rose-600 bg-rose-50 border-rose-100';
        } else {
            const [sys, dia] = reading.split('/').map(Number);
            if (sys < 120 && dia < 80) return 'text-emerald-600 bg-emerald-50 border-emerald-100';
            if (sys < 140 || dia < 90) return 'text-amber-600 bg-amber-50 border-amber-100';
            return 'text-rose-600 bg-rose-50 border-rose-100';
        }
    };

    const slots = ['morning', 'afternoon', 'evening'];

    return (
        <div className="glass-card rounded-[2rem] overflow-hidden border border-slate-200/60 shadow-xl shadow-slate-200/50">
            <div className="overflow-x-auto scrollbar-hide">
                <table className="w-full text-left border-collapse min-w-[950px] lg:min-w-full">
                    <thead>
                        <tr className="bg-slate-50/50 border-b border-slate-200/60">
                            <th className="pl-6 pr-2 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400 min-w-[140px]">Date Log</th>
                            <th className="px-3 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400 text-center">Morning</th>
                            <th className="px-3 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400 text-center">Afternoon</th>
                            <th className="px-3 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400 text-center">Evening</th>
                            <th className="px-4 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Medicine</th>
                            <th className="px-4 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Extra Notes</th>
                            <th className="px-6 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {Object.keys(groupedReadings).length === 0 ? (
                            <tr>
                                <td colSpan="7" className="px-6 py-20 text-center text-slate-400 font-medium italic text-sm">
                                    No health data points recorded for this period.
                                </td>
                            </tr>
                        ) : (
                            Object.keys(groupedReadings).map((date) => (
                                <tr key={date} className="hover:bg-slate-50/30 transition-colors group">
                                    <td className="pl-6 pr-2 py-5 border-r border-slate-100/50">
                                        <span className="text-xs font-black text-slate-900 block leading-tight">{date}</span>
                                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter mt-1 whitespace-nowrap">Daily Entry</span>
                                    </td>
                                    {slots.map((slot) => {
                                        const data = groupedReadings[date][slot];
                                        return (
                                            <td key={slot} className="px-3 py-5 text-center">
                                                {data ? (
                                                    <span className={`inline-block px-3 py-1.5 rounded-lg text-xs font-black border tracking-tighter ${getStatusColor(type === 'sugar' ? data.reading : `${data.systolic}/${data.diastolic}`, type, slot)}`}>
                                                        {type === 'sugar' ? data.reading : `${data.systolic}/${data.diastolic}`}
                                                    </span>
                                                ) : (
                                                    <span className="text-[10px] font-black text-slate-100 italic">--</span>
                                                )}
                                            </td>
                                        );
                                    })}

                                    {/* Separate Medicine Column */}
                                    <td className="px-4 py-5 min-w-[150px]">
                                        <div className="space-y-1">
                                            {slots.map(slot => {
                                                const data = groupedReadings[date][slot];
                                                if (!data || !data.medicine) return null;
                                                return (
                                                    <div key={`${slot}-pill`} className="text-[10px] leading-tight flex items-start gap-1.5">
                                                        <span className="font-black text-[#5eba24] uppercase tracking-tighter min-w-[12px] pt-0.5">{slot[0]}:</span>
                                                        <span className="text-slate-900 font-bold">{data.medicine}</span>
                                                    </div>
                                                );
                                            })}
                                            {!slots.some(s => groupedReadings[date][s]?.medicine) && <span className="text-[10px] text-slate-200">-</span>}
                                        </div>
                                    </td>

                                    {/* Separate Notes Column */}
                                    <td className="px-4 py-5 min-w-[180px]">
                                        <div className="space-y-1">
                                            {slots.map(slot => {
                                                const data = groupedReadings[date][slot];
                                                if (!data || !data.notes) return null;
                                                return (
                                                    <div key={`${slot}-note`} className="text-[10px] leading-tight flex items-start gap-1.5">
                                                        <span className="font-black text-slate-300 uppercase tracking-tighter min-w-[12px] pt-0.5">{slot[0]}:</span>
                                                        <span className="text-slate-400 italic font-medium">{data.notes}</span>
                                                    </div>
                                                );
                                            })}
                                            {!slots.some(s => groupedReadings[date][s]?.notes) && <span className="text-[10px] text-slate-200">-</span>}
                                        </div>
                                    </td>

                                    <td className="px-6 py-5 text-right space-y-2">
                                        {slots.map(slot => {
                                            const data = groupedReadings[date][slot];
                                            if (!data) return null;
                                            return (
                                                <div key={data._id} className="flex items-center justify-end gap-2.5 group/act">
                                                    <span className="text-[9px] font-black text-slate-300 uppercase tracking-tighter group-hover/act:text-[#5eba24] transition-colors">{slot}</span>
                                                    <button
                                                        onClick={() => onEdit(data)}
                                                        className="p-1.5 bg-[#5eba24] rounded-lg text-white shadow-sm hover:bg-[#4ea51f] active:scale-90 transition-all"
                                                        title={`Edit ${slot}`}
                                                    >
                                                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                                                    </button>
                                                    <button
                                                        onClick={() => onDelete(data._id)}
                                                        className="p-1.5 bg-rose-500 rounded-lg text-white shadow-sm hover:bg-rose-600 active:scale-90 transition-all"
                                                        title={`Delete ${slot}`}
                                                    >
                                                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                                    </button>
                                                </div>
                                            );
                                        })}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
