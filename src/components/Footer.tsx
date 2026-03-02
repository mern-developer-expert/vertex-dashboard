import Link from 'next/link';
import { Shield, Twitter, Github, Linkedin } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="bg-dark-bg border-t border-gold-500/10 pt-16 pb-8">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-6">
                            <div className="w-8 h-8 bg-gold-500 rounded flex items-center justify-center">
                                <Shield className="text-dark-bg w-5 h-5" />
                            </div>
                            <span className="text-xl font-bold tracking-tight">
                                Vertex <span className="gold-text-gradient">Markets</span>
                            </span>
                        </Link>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            The world's most secure crypto trading platform. Built for the next generation of financial freedom with unbreakable security.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6">Platform</h4>
                        <ul className="space-y-4 text-sm text-gray-500">
                            <li><Link href="#" className="hover:text-gold-400 transition-colors">Markets</Link></li>
                            <li><Link href="#" className="hover:text-gold-400 transition-colors">Trading</Link></li>
                            <li><Link href="#" className="hover:text-gold-400 transition-colors">Security</Link></li>
                            <li><Link href="#" className="hover:text-gold-400 transition-colors">Fees</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6">Resources</h4>
                        <ul className="space-y-4 text-sm text-gray-500">
                            <li><Link href="#" className="hover:text-gold-400 transition-colors">Documentation</Link></li>
                            <li><Link href="#" className="hover:text-gold-400 transition-colors">Help Center</Link></li>
                            <li><Link href="#" className="hover:text-gold-400 transition-colors">Community</Link></li>
                            <li><Link href="#" className="hover:text-gold-400 transition-colors">API Reference</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6">Legal</h4>
                        <ul className="space-y-4 text-sm text-gray-500">
                            <li><Link href="#" className="hover:text-gold-400 transition-colors">Privacy Policy</Link></li>
                            <li><Link href="#" className="hover:text-gold-400 transition-colors">Terms of Service</Link></li>
                            <li><Link href="#" className="hover:text-gold-400 transition-colors">Cookie Policy</Link></li>
                            <li><Link href="#" className="hover:text-gold-400 transition-colors">Compliance</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-600 text-sm">
                        © 2026 Vertex Markets. All rights reserved. Registered in UAE & Qatar.
                    </p>
                    <div className="flex items-center gap-6">
                        <Link href="#" className="text-gray-500 hover:text-gold-500 transition-colors"><Twitter size={20} /></Link>
                        <Link href="#" className="text-gray-500 hover:text-gold-500 transition-colors"><Github size={20} /></Link>
                        <Link href="#" className="text-gray-500 hover:text-gold-500 transition-colors"><Linkedin size={20} /></Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};
