"use client"

import { Mail, Lock, ShieldCheck, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function LoginPage() {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="min-h-screen bg-dark-bg flex items-center justify-center px-6 py-20 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-[500px] h-[500px] bg-gold-500/10 blur-[120px] rounded-full" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md"
            >
                <div className="glass rounded-3xl p-10 border-gold-500/20 premium-shadow text-center">
                    <div className="w-16 h-16 bg-gold-500 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                        <ShieldCheck className="text-dark-bg w-8 h-8" />
                    </div>

                    <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
                    <p className="text-gray-400 mb-10">Sign in to your secure Vertex Markets portal.</p>

                    <form className="space-y-6 text-left">
                        <Input
                            icon={<Mail size={18} />}
                            placeholder="Email Address"
                            type="email"
                            required
                        />
                        <div className="relative">
                            <Input
                                icon={<Lock size={18} />}
                                placeholder="Password"
                                type={showPassword ? "text" : "password"}
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gold-500 transition-colors"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>

                        <div className="flex items-center justify-between px-1">
                            <div className="flex items-center gap-2">
                                <input type="checkbox" id="remember" className="accent-gold-500 w-4 h-4 cursor-pointer" />
                                <label htmlFor="remember" className="text-sm text-gray-500 cursor-pointer">Remember Me</label>
                            </div>
                            <Link href="#" className="text-xs text-gold-500 hover:underline">Forgot Password?</Link>
                        </div>

                        <Link href="/dashboard" className="block">
                            <Button className="w-full h-14 text-lg font-bold">
                                Sign In
                            </Button>
                        </Link>
                    </form>

                    <p className="mt-8 text-gray-500 text-sm">
                        New to Vertex? <Link href="/auth/signup" className="text-gold-500 hover:underline">Create Account</Link>
                    </p>
                </div>

                <div className="mt-8 flex items-center justify-center gap-2 text-gray-500 text-xs uppercase tracking-widest font-semibold">
                    <ShieldCheck size={12} className="text-green-500" />
                    <span>Multi-Layered Protection Active</span>
                </div>
            </motion.div>
        </div>
    );
}
