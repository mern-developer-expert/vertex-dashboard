"use client"

import { User, Mail, Lock, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function SignUpPage() {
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

                    <h1 className="text-3xl font-bold mb-2">Get Started!</h1>
                    <p className="text-gray-400 mb-10">Create your account in seconds. Please fill out the form to begin.</p>

                    <form className="space-y-6 text-left">
                        <Input
                            icon={<User size={18} />}
                            placeholder="Full Name"
                            type="text"
                            required
                        />
                        <Input
                            icon={<Mail size={18} />}
                            placeholder="Email Address"
                            type="email"
                            required
                        />
                        <Input
                            icon={<Lock size={18} />}
                            placeholder="Password"
                            type="password"
                            required
                        />
                        <Input
                            icon={<Lock size={18} />}
                            placeholder="Confirm Password"
                            type="password"
                            required
                        />

                        <div className="flex items-start gap-3 px-1">
                            <input
                                type="checkbox"
                                id="terms"
                                className="mt-1 accent-gold-500 w-4 h-4 rounded cursor-pointer"
                            />
                            <label htmlFor="terms" className="text-sm text-gray-500 leading-tight">
                                I agree to the <Link href="#" className="text-gold-500 hover:underline">Terms and Conditions</Link> and <Link href="#" className="text-gold-500 hover:underline">Privacy Policy</Link>
                            </label>
                        </div>

                        <Button className="w-full h-14 text-lg font-bold">
                            Sign Up
                        </Button>
                    </form>

                    <p className="mt-8 text-gray-500 text-sm">
                        Already have an account? <Link href="/auth/login" className="text-gold-500 hover:underline">Sign In</Link>
                    </p>
                </div>

                {/* Security Badge */}
                <div className="mt-8 flex items-center justify-center gap-2 text-gray-500 text-xs uppercase tracking-widest font-semibold">
                    <Lock size={12} className="text-gold-500" />
                    <span>AES-256 Bit Encrypted Connection</span>
                </div>
            </motion.div>
        </div>
    );
}
