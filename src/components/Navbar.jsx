'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const { logout } = useAuth();
    const pathname = usePathname();

    const links = [
        { name: 'Overview', href: '/dashboard' },
        { name: 'Glucose Log', href: '/dashboard/sugar' },
        { name: 'Blood Pressure', href: '/dashboard/bp' },
    ];

    return (
        <nav className="bg-white border-b border-slate-200/60 sticky top-0 z-50 backdrop-blur-md bg-white/80">
            <div className="max-w-5xl mx-auto px-6">
                <div className="flex justify-between h-20 items-center">
                    <Link href="/dashboard" className="flex items-center gap-2 group">
                        <div className="w-10 h-10 bg-[#5eba24] rounded-xl flex items-center justify-center text-white font-black text-xs group-hover:bg-[#4ea51f] transition-all shadow-lg shadow-[#5eba24]/20 group-hover:scale-105 active:scale-95">
                            UH
                        </div>
                        <span className="text-xl font-extrabold text-slate-900 tracking-tight">
                            Umar<span className="text-[#5eba24]">Health</span>
                        </span>
                    </Link>

                    <div className="hidden md:flex items-center space-x-1">
                        {links.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`text-sm font-bold px-4 py-2.5 rounded-xl transition-all ${pathname === link.href
                                    ? 'text-[#5eba24] bg-[#5eba24]/5'
                                    : 'text-slate-600 hover:text-[#5eba24] hover:bg-[#5eba24]/5'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="w-px h-6 bg-slate-200 mx-4" />
                        <button
                            onClick={logout}
                            className="text-sm font-black text-rose-500 hover:text-rose-600 hover:bg-rose-50 px-4 py-2.5 rounded-xl transition-all uppercase tracking-widest"
                        >
                            Sign Out
                        </button>
                    </div>

                    <div className="md:hidden flex items-center gap-3">
                        <button
                            onClick={logout}
                            className="text-[10px] font-black text-rose-600 bg-rose-50 px-4 py-2 rounded-xl active:scale-95 transition-all uppercase tracking-widest"
                        >
                            Sign Out
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Nav Links */}
            <div className="md:hidden px-4 pb-4 overflow-x-auto">
                <div className="flex bg-slate-100/50 p-1.5 rounded-2xl gap-1">
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`flex-1 text-center py-2.5 px-2 rounded-xl text-[10px] font-black tracking-widest uppercase transition-all ${pathname === link.href
                                ? 'bg-white text-[#5eba24] shadow-sm border border-[#5eba24]/10'
                                : 'text-slate-500 hover:text-[#5eba24]'
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>
            </div>
        </nav>
    );
}
