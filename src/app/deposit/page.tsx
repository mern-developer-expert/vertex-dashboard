"use client"

import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Copy, Check, Info, ShieldCheck, Wallet, UploadCloud } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { motion } from 'framer-motion';

export default function DepositPage() {
    const [copied, setCopied] = useState(false);
    const [amount, setAmount] = useState('1000.00');
    const walletAddress = "TY67Xb8Q9r4mWp3N1L5ZkW9vH7G3J2kLpx";

    const handleCopy = () => {
        navigator.clipboard.writeText(walletAddress);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="min-h-screen bg-dark-bg pt-28 md:pt-36 pb-20 px-4 md:px-6">
            <div className="container mx-auto max-w-5xl">
                <div className="text-center mb-10 md:mb-16">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-3xl md:text-5xl font-black mb-4 tracking-tight"
                    >
                        Deposit <span className="gold-text-gradient">Funds</span>
                    </motion.h1>
                    <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto">
                        Add funds to your account securely via USDT (TRC20). All transactions are monitored.
                    </p>
                </div>

                <div className="grid lg:grid-cols-12 gap-6 md:gap-10 items-start">
                    {/* Left Side: QR & Address */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:col-span-12 xl:col-span-5 glass rounded-[2rem] p-6 md:p-10 border-gold-500/20"
                    >
                        <div className="flex items-center gap-4 mb-8 md:mb-12">
                            <div className="w-12 h-12 bg-gold-500 rounded-2xl flex items-center justify-center shadow-lg shadow-gold-500/20">
                                <Wallet className="text-dark-bg w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-lg md:text-xl font-black text-white">Cryptocurrency</h3>
                                <p className="text-[10px] md:text-xs text-gold-500 font-bold uppercase tracking-widest">USDT - TRC20 Network Only</p>
                            </div>
                        </div>

                        <div className="bg-white p-6 md:p-8 rounded-[2rem] mx-auto w-fit mb-10 md:mb-12 shadow-[0_0_40px_rgba(212,175,55,0.15)] relative group">
                            <div className="absolute inset-0 bg-gold-500/5 blur-xl group-hover:bg-gold-500/10 transition-colors rounded-full" />
                            <div className="relative">
                                <QRCodeSVG value={walletAddress} size={180} />
                            </div>
                        </div>

                        <div className="space-y-4">
                            <p className="text-xs md:text-sm font-bold text-gray-500 uppercase tracking-widest">Wallet Address</p>
                            <div className="relative group">
                                <div className="w-full bg-dark-bg/50 border border-dark-border rounded-2xl px-5 py-5 font-mono text-xs md:text-sm break-all text-gold-500 pr-14 group-hover:border-gold-500/30 transition-colors">
                                    {walletAddress}
                                </div>
                                <button
                                    onClick={handleCopy}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 p-3 text-gray-400 hover:text-gold-500 transition-colors bg-white/5 rounded-xl"
                                >
                                    {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
                                </button>
                            </div>
                        </div>

                        <div className="mt-8 md:mt-12 p-5 bg-gold-500/5 rounded-2xl border border-gold-500/10 flex gap-4">
                            <Info className="text-gold-500 shrink-0" size={20} />
                            <p className="text-xs text-gray-400 leading-relaxed font-medium">
                                Send only <span className="text-gold-500 font-bold">USDT</span> via the <span className="text-white font-bold underline decoration-gold-500/30">TRC20 network</span> to this address. Sending any other currency or using a different network may result in permanent loss.
                            </p>
                        </div>
                    </motion.div>

                    {/* Right Side: Step 2 & Upload */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:col-span-12 xl:col-span-7 space-y-6 md:gap-8"
                    >
                        <div className="glass rounded-[2rem] p-6 md:p-10 border-white/5">
                            <h3 className="text-xl md:text-2xl font-black mb-8 md:mb-12">Confirm Payment</h3>

                            <div className="space-y-8 md:space-y-10">
                                <div>
                                    <label className="text-xs md:text-sm text-gray-500 block mb-4 font-bold uppercase tracking-widest">Deposit Amount (USD)</label>
                                    <div className="relative group">
                                        <span className="absolute left-6 top-1/2 -translate-y-1/2 text-gold-500 font-black text-2xl md:text-3xl">$</span>
                                        <input
                                            type="text"
                                            value={amount}
                                            onChange={(e) => setAmount(e.target.value)}
                                            className="w-full bg-dark-bg/50 border border-dark-border rounded-2xl px-12 md:px-14 py-5 md:py-6 font-black text-3xl md:text-4xl text-white focus:border-gold-500/50 outline-none transition-all placeholder:text-gray-800"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <label className="text-xs md:text-sm text-gray-500 block font-bold uppercase tracking-widest">Upload Transaction Proof</label>
                                    <label className="block border-2 border-dashed border-dark-border rounded-[2rem] p-10 md:p-16 text-center hover:border-gold-500/30 transition-all bg-white/[0.02] cursor-pointer group active:scale-[0.98]">
                                        <input type="file" className="hidden" />
                                        <div className="w-14 h-14 md:w-16 md:h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-gold-500/10 transition-all border border-white/5">
                                            <UploadCloud className="text-gray-500 group-hover:text-gold-500 transition-colors" />
                                        </div>
                                        <p className="text-base md:text-lg font-black text-gray-400 group-hover:text-white transition-colors">Click or drag screenshot</p>
                                        <p className="text-xs text-gray-600 mt-2 font-medium">Maximum size: 5MB (PNG, JPG, PDF)</p>
                                    </label>
                                </div>

                                <Button className="w-full h-16 md:h-20 text-lg md:text-xl font-black premium-shadow rounded-2xl">
                                    Submit Deposit Request
                                </Button>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 text-gray-500 text-[10px] md:text-xs uppercase tracking-[0.2em] font-black justify-center p-4">
                            <ShieldCheck size={16} className="text-green-500" />
                            <span>All transactions are secure and encrypted</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
