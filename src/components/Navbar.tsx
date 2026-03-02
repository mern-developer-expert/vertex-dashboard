"use client"

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Shield, ChevronUp, LayoutDashboard, Wallet } from 'lucide-react';
import { Button } from './ui/Button';
import { cn } from '@/lib/utils';

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={cn(
            "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
            isScrolled ? "bg-dark-bg/90 backdrop-blur-xl border-gold-500/20 py-3" : "bg-transparent border-transparent py-5"
        )}>
            <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group shrink-0">
                    <div className="w-9 h-9 md:w-10 md:h-10 bg-gold-500 rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform shadow-[0_0_15px_rgba(212,175,55,0.4)]">
                        <Shield className="text-dark-bg w-5 h-5 md:w-6 md:h-6" />
                    </div>
                    <span className="text-xl md:text-2xl font-bold tracking-tight">
                        Vertex <span className="gold-text-gradient">Markets</span>
                    </span>
                </Link>

                {/* Desktop & Tablet Nav */}
                <div className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium text-gray-400">
                    <div className="relative group/features">
                        <button className="flex items-center gap-1.5 hover:text-gold-400 transition-colors py-2 mb-[-8px]">
                            Features
                            <ChevronUp className="w-4 h-4 transition-transform duration-300 group-hover/features:rotate-180" />
                        </button>

                        <div className="absolute top-full left-0 pt-2 w-48 opacity-0 translate-y-2 pointer-events-none group-hover/features:opacity-100 group-hover/features:translate-y-0 group-hover/features:pointer-events-auto transition-all duration-300">
                            <div className="bg-dark-card border border-gold-500/20 rounded-xl p-2 shadow-2xl backdrop-blur-xl">
                                <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gold-500 hover:text-dark-bg transition-all group/item">
                                    <LayoutDashboard size={16} />
                                    <span className="font-bold">Dashboard</span>
                                </Link>
                                <Link href="/deposit" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gold-500 hover:text-dark-bg transition-all group/item">
                                    <Wallet size={16} />
                                    <span className="font-bold">Deposit</span>
                                </Link>
                            </div>
                        </div>
                    </div>

                    <Link href="#security" className="hover:text-gold-400 transition-colors">Security</Link>
                    <Link href="#markets" className="hover:text-gold-400 transition-colors">Markets</Link>
                    <div className="flex items-center gap-4 ml-4">
                        <Link href="/auth/login" className="hover:text-gold-400 transition-colors">Sign In</Link>
                        <Link href="/auth/signup">
                            <Button className='cursor-pointer' size="sm">Get Started</Button>
                        </Link>
                    </div>
                </div>

                {/* Mobile & Tablet Toggle (Middle-ish screens) */}
                <div className="lg:hidden flex items-center gap-4">
                    <Link href="/auth/login" className="hidden sm:block text-sm text-gray-400 hover:text-gold-400 transition-colors">Sign In</Link>
                    <button
                        className="text-gold-500 p-2 hover:bg-white/5 rounded-lg transition-colors"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle Menu"
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile/Tablet Menu Overlay */}
            <div className={cn(
                "lg:hidden fixed inset-x-0 bg-dark-bg/95 backdrop-blur-2xl border-b border-gold-500/20 overflow-hidden transition-all duration-300 ease-in-out",
                isMenuOpen ? "top-[73px] h-[calc(100vh-73px)] opacity-100" : "top-[-100%] h-0 opacity-0"
            )}>
                <div className="p-8 flex flex-col gap-8 text-center sm:text-left">
                    <nav className="flex flex-col gap-6 text-xl font-medium">
                        <Link href="/dashboard" className="text-gold-500 transition-colors" onClick={() => setIsMenuOpen(false)}>Dashboard</Link>
                        <Link href="/deposit" className="text-gold-300 transition-colors" onClick={() => setIsMenuOpen(false)}>Deposit</Link>
                        <Link href="#features" className="hover:text-gold-500 transition-colors" onClick={() => setIsMenuOpen(false)}>Features</Link>
                        <Link href="#security" className="hover:text-gold-500 transition-colors" onClick={() => setIsMenuOpen(false)}>Security</Link>
                        <Link href="#markets" className="hover:text-gold-500 transition-colors" onClick={() => setIsMenuOpen(false)}>Markets</Link>
                    </nav>
                    <div className="flex flex-col gap-4 mt-auto sm:mt-0 pt-8 border-t border-white/5">
                        <Link href="/auth/login" onClick={() => setIsMenuOpen(false)}>
                            <Button variant="outline" className="w-full h-14">Sign In</Button>
                        </Link>
                        <Link href="/auth/signup" onClick={() => setIsMenuOpen(false)}>
                            <Button className="w-full h-14">Get Started</Button>
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};
