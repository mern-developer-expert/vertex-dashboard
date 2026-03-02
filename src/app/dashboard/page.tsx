"use client"

import { useState } from 'react';
import {
    BarChart3,
    TrendingUp,
    TrendingDown,
    ArrowUpRight,
    ArrowDownRight,
    User,
    LayoutDashboard,
    Wallet,
    Settings,
    ShieldAlert,
    Menu,
    Bell,
    X,
    History,
    Activity
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

export default function DashboardDemo() {
    const [view, setView] = useState('trading');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-[#070708] flex">
            {/* Mobile Sidebar Overlay */}
            <AnimatePresence>
                {isSidebarOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsSidebarOpen(false)}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60] lg:hidden"
                    />
                )}
            </AnimatePresence>

            {/* Sidebar - Drawer on Mobile/Tablet */}
            <aside className={cn(
                "fixed inset-y-0 left-0 w-72 bg-dark-bg border-r border-gold-500/10 z-[70] transition-transform duration-300 transform lg:translate-x-0 lg:static flex flex-col p-6 gap-2",
                isSidebarOpen ? "translate-x-0" : "-translate-x-full"
            )}>
                <div className="flex items-center justify-between mb-10 px-3">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gold-500 rounded flex items-center justify-center">
                            <LayoutDashboard size={18} className="text-dark-bg" />
                        </div>
                        <span className="font-black text-white tracking-tight">VERTEX</span>
                    </Link>
                    <button className="lg:hidden text-gray-500 hover:text-white" onClick={() => setIsSidebarOpen(false)}>
                        <X size={24} />
                    </button>
                </div>

                <nav className="flex-1 space-y-2">
                    <SidebarItem icon={<LayoutDashboard size={20} />} label="Dashboard" active />
                    <SidebarItem icon={<BarChart3 size={20} />} label="Markets" />
                    <SidebarItem icon={<Wallet size={20} />} label="Portfolio" />
                    <SidebarItem icon={<History size={20} />} label="Order History" />

                    <div className="mt-12 mb-4 px-3 text-[10px] font-black text-gray-700 uppercase tracking-[0.2em]">Platform</div>
                    <SidebarItem icon={<ShieldAlert size={20} />} label="Security" />
                    <SidebarItem icon={<Settings size={20} />} label="Settings" />
                    <SidebarItem icon={<Activity size={20} />} label="System Status" />
                </nav>

                <div className="mt-auto glass p-6 rounded-[1.5rem] border-gold-500/10 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gold-500/5 blur-2xl rounded-full -mr-10 -mt-10" />
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-2 relative">Total Balance</p>
                    <p className="text-2xl font-black text-white ml-px relative">$10,000.00</p>
                    <div className="mt-6 pt-6 border-t border-white/5 relative">
                        <Link href="/deposit">
                            <button className="w-full bg-gold-500 text-dark-bg font-black py-3 rounded-xl hover:bg-gold-400 transition-all text-xs flex items-center justify-center gap-2 group">
                                DEPOSIT FUNDS <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </button>
                        </Link>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 w-full flex flex-col min-w-0">
                {/* Header */}
                <header className="h-20 border-b border-white/5 bg-dark-bg/50 backdrop-blur-xl px-4 md:px-10 flex items-center justify-between sticky top-0 z-50">
                    <div className="flex items-center gap-4">
                        <button className="lg:hidden text-gold-500 p-2 hover:bg-white/5 rounded-lg transition-colors" onClick={() => setIsSidebarOpen(true)}>
                            <Menu size={24} />
                        </button>
                        <div>
                            <h1 className="text-base md:text-xl font-black tracking-tight flex items-center gap-2">
                                <span className="hidden sm:inline text-gray-500">Welcome,</span> Hatty <span className="gold-text-gradient">D</span>
                            </h1>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 md:gap-5">
                        <div className="hidden sm:flex items-center gap-2 glass px-3 py-1.5 rounded-full border-green-500/20">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            <span className="text-[10px] font-black text-green-500 uppercase tracking-widest">Live Markets</span>
                        </div>

                        <div className="flex items-center gap-2 md:gap-3">
                            <div className="w-10 h-10 rounded-full glass border-white/5 flex items-center justify-center text-gray-500 hover:text-gold-500 transition-all cursor-pointer relative group">
                                <Bell size={18} />
                                <span className="absolute top-2 right-2 w-2 h-2 bg-gold-500 rounded-full border-2 border-dark-bg" />
                            </div>
                            <div className="flex items-center gap-3 glass border-white/5 pl-2 pr-4 py-2 rounded-full cursor-pointer hover:border-gold-500/30 transition-all group">
                                <div className="w-8 min-w-[32px] h-8 rounded-full bg-gradient-to-br from-gold-600 to-gold-400 flex items-center justify-center text-dark-bg font-black text-xs shadow-lg shadow-gold-500/20">JD</div>
                                <span className="hidden md:block text-xs font-black uppercase tracking-widest group-hover:text-gold-500">Hatty D</span>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Scrollable Content */}
                <div className="flex-1 p-4 md:p-8 lg:p-10 space-y-8 overflow-x-hidden">
                    {/* Top Stats Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                        <StatCard title="Daily Revenue" value="+$1,590.20" change="+12.4%" positive icon={<TrendingUp size={20} />} />
                        <StatCard title="Active Users" value="2,421" change="+8.1%" positive icon={<User size={20} />} />
                        <StatCard title="Pending Withdrawals" value="0.00" change="Safe" positive icon={<ShieldAlert size={20} />} />
                    </div>

                    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 md:gap-8 items-start">
                        {/* Main Trading Area */}
                        <div className="xl:col-span-8 space-y-6 md:space-y-8">
                            <div className="glass rounded-[2rem] p-6 md:p-10 border-white/5 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/[0.02] blur-3xl rounded-full" />
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10 relative">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-2xl bg-white/[0.03] flex items-center justify-center border border-white/10">
                                            <BarChart3 className="text-gold-500" size={24} />
                                        </div>
                                        <div>
                                            <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest mb-1">Market Trend</p>
                                            <h3 className="text-xl font-black">BTC / USDT <span className="text-green-500 text-sm ml-2 font-black">+2.45%</span></h3>
                                        </div>
                                    </div>
                                    <div className="flex bg-white/5 p-1 rounded-xl w-fit">
                                        {['1D', '1W', '1M', '1Y', 'ALL'].map(t => (
                                            <button key={t} className={cn("px-4 py-2 text-[10px] font-black rounded-lg transition-all tracking-widest", t === '1D' ? "bg-gold-500 text-dark-bg" : "text-gray-500 hover:text-white uppercase")}>
                                                {t}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="h-[300px] md:h-[450px] w-full relative flex items-end gap-1 px-4 py-8">
                                    {/* Backdrop Lines */}
                                    <div className="absolute inset-0 flex flex-col justify-between opacity-10 pointer-events-none py-12">
                                        {[1, 2, 3, 4, 5].map(i => <div key={i} className="border-t border-white border-dashed w-full" />)}
                                    </div>

                                    {/* Advanced Mock Chart Visualization */}
                                    {Array.from({ length: 48 }).map((_, i) => (
                                        <motion.div
                                            key={i}
                                            className={cn(
                                                "flex-1 min-w-[2px] md:min-w-[4px] rounded-full transition-all relative group",
                                                i > 30 ? "bg-red-500/30 group-hover:bg-red-500" : "bg-gold-500/20 group-hover:bg-gold-500"
                                            )}
                                            style={{ height: `${20 + Math.random() * 80}%` }}
                                            initial={{ scaleY: 0 }}
                                            animate={{ scaleY: 1 }}
                                            transition={{ delay: i * 0.01 }}
                                        >
                                            <div className="absolute -top-8 left-1/2 -translate-x-1/2 glass px-2 py-1 rounded text-[8px] font-black opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                                                ${(40000 + Math.random() * 2000).toFixed(2)}
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            {/* Transaction List on Tablets/Mobile, hidden on side column for Desktop */}
                            <div className="xl:hidden glass rounded-[2rem] p-6 md:p-10 border-white/5">
                                <RecentTrades />
                            </div>
                        </div>

                        {/* Side Analytics Column - Hidden on small, shown on Desktop */}
                        <div className="xl:col-span-4 space-y-6 md:space-y-8 hidden xl:block">
                            <div className="glass rounded-[2rem] p-8 border-white/5 premium-shadow">
                                <RecentTrades />
                            </div>

                            <div className="glass rounded-[2rem] p-8 border-gold-500/20 bg-gold-500/[0.01] relative overflow-hidden group">
                                <div className="absolute inset-0 bg-gradient-to-br from-gold-500/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                <ShieldAlert className="text-gold-500 mb-4 opacity-50" size={32} />
                                <h3 className="font-black text-xl mb-4 tracking-tight">Security Checkup</h3>
                                <p className="text-xs text-gray-400 leading-relaxed mb-8 font-medium">
                                    Your account security is 85%. Enable Hardware 2FA to reach 100% and unlock lower trading fees.
                                </p>
                                <button className="w-full bg-white/5 text-white border border-white/10 font-black py-4 rounded-2xl hover:bg-gold-500 hover:text-dark-bg hover:border-gold-500 transition-all text-[10px] uppercase tracking-[0.2em] relative">
                                    Enable Advanced 2FA
                                </button>
                            </div>
                        </div>

                        {/* Mobile/Tablet Fallback for Security Checkup */}
                        <div className="xl:hidden glass rounded-[2rem] p-8 border-gold-500/20 bg-gold-500/[0.02] flex items-center justify-between gap-6">
                            <div className="flex-1">
                                <h3 className="font-black text-lg mb-2 tracking-tight">Boost Account Security</h3>
                                <p className="text-xs text-gray-500 font-medium">Unlock priority execution and lower fees.</p>
                            </div>
                            <button className="whitespace-nowrap bg-gold-500 text-dark-bg font-black px-6 py-3 rounded-xl text-[10px] uppercase tracking-widest shadow-lg shadow-gold-500/20">
                                Setup
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

function RecentTrades() {
    return (
        <>
            <h3 className="font-black text-lg md:text-xl mb-8 flex items-center justify-between">
                Recent Trades
                <span className="text-[10px] text-gold-500 font-black uppercase tracking-widest hover:underline cursor-pointer">Live Feed</span>
            </h3>
            <div className="space-y-8">
                <TradeItem pair="BTC/USDT" amount="+0.042 BTC" status="Invested" time="2m ago" positive />
                <TradeItem pair="ETH/USDT" amount="+1.24 ETH" status="Profit" time="15m ago" positive />
                <TradeItem pair="SOL/USDT" amount="-12.00 SOL" status="Loss" time="1h ago" negative />
                <TradeItem pair="XRP/USDT" amount="+420.0 XRP" status="Profit" time="2h ago" positive />
                <TradeItem pair="AVAX/USDT" amount="+5.5 AVAX" status="Invested" time="5h ago" positive />
            </div>
        </>
    );
}

function SidebarItem({ icon, label, active = false }: { icon: any, label: string, active?: boolean }) {
    return (
        <div className={cn(
            "flex items-center gap-4 px-4 py-4 rounded-xl cursor-pointer transition-all group relative",
            active ? "bg-gold-500/10 text-gold-500 border border-gold-500/20 shadow-[0_0_20px_rgba(212,175,55,0.1)]" : "text-gray-500 hover:bg-white/[0.03] hover:text-white"
        )}>
            {active && <div className="absolute left-0 top-3 bottom-3 w-1 bg-gold-500 rounded-full" />}
            <span className={cn("transition-colors", active ? "text-gold-500" : "group-hover:text-gold-500")}>{icon}</span>
            <span className="font-black text-[10px] uppercase tracking-[0.2em] leading-none">{label}</span>
            {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-gold-500 shadow-[0_0_10px_rgba(212,175,55,1)]" />}
        </div>
    );
}

function StatCard({ title, value, change, positive, icon }: { title: string, value: string, change: string, positive: boolean, icon: any }) {
    return (
        <div className="glass rounded-[2rem] p-6 md:p-8 border-white/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
                {icon}
            </div>
            <p className="text-[10px] text-gray-500 mb-4 uppercase tracking-[0.2em] font-black relative">{title}</p>
            <div className="flex items-end justify-between relative">
                <h4 className="text-xl md:text-3xl font-black text-white">{value}</h4>
                <div className={cn("flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest", positive ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500")}>
                    {positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                    {change}
                </div>
            </div>
        </div>
    );
}

function TradeItem({ pair, amount, status, time, positive = false, negative = false }: any) {
    return (
        <div className="flex items-center justify-between group cursor-default">
            <div className="flex items-center gap-4 md:gap-5">
                <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center transition-all border shadow-sm",
                    positive ? "bg-green-500/5 text-green-500 border-green-500/10" : "bg-red-500/5 text-red-500 border-red-500/10"
                )}>
                    {positive ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
                </div>
                <div>
                    <p className="text-sm md:text-base font-black tracking-tight group-hover:text-gold-400 transition-colors">{pair}</p>
                    <p className="text-[10px] text-gray-600 uppercase font-black tracking-[0.2em] leading-none mt-1.5">{time}</p>
                </div>
            </div>
            <div className="text-right">
                <p className={cn("text-sm md:text-base font-black tracking-tight", positive ? "text-green-500" : "text-red-500")}>{amount}</p>
                <p className={cn("text-[10px] font-black uppercase tracking-widest mt-1.5", positive ? "text-green-500/60" : "text-red-500/60")}>{status}</p>
            </div>
        </div>
    );
}
