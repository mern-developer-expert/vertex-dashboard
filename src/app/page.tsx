"use client"

import { motion } from 'framer-motion';
import { Shield, Lock, Zap, BarChart3, ChevronRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen pt-24 overflow-hidden">
      {/* Hero Section */}
      <section className="relative container mx-auto px-4 md:px-8 py-12 md:py-20 lg:py-32">
        {/* Abstract Background Decoration */}
        <div className="absolute top-0 right-0 -z-10 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-gold-500/10 blur-[80px] md:blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 -z-10 w-[200px] md:w-[400px] h-[200px] md:h-[400px] bg-gold-600/5 blur-[70px] md:blur-[100px] rounded-full" />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-500 text-xs md:text-sm font-medium mb-6 md:mb-8 mx-auto lg:mx-0">
              <Shield size={14} />
              <span>Certified Bank-Grade Security</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6 md:mb-8 tracking-tight">
              Powering Your <br />
              <span className="gold-text-gradient underline decoration-gold-500/30">Trading Success</span>
            </h1>

            <p className="text-gray-400 text-base md:text-lg lg:text-xl mb-8 md:mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Trade with confidence on our secure and ultra-fast platform.
              Deposit funds instantly and start trading in minutes with vertex technology.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10 md:mb-12 justify-center lg:justify-start">
              <Link href="/auth/signup" className="w-full sm:w-auto">
                <Button size="lg" className="h-14 px-10 text-base w-full sm:w-auto">
                  Get Started <ChevronRight className="ml-2" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="h-14 px-10 text-base w-full sm:w-auto">
                Watch Demo
              </Button>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 text-gray-500 text-[10px] md:text-xs uppercase tracking-[0.2em] font-bold justify-center lg:justify-start">
              <span className="opacity-50">AS FEATURED ON:</span>
              <div className="flex flex-wrap gap-4 md:gap-8 opacity-30 grayscale hover:grayscale-0 transition-all duration-500 justify-center">
                <span className="font-black hover:opacity-100 transition-opacity">Bloomberg</span>
                <span className="font-black hover:opacity-100 transition-opacity">Yahoo! Finance</span>
                <span className="font-black hover:opacity-100 transition-opacity">CoinDesk</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative mt-8 lg:mt-0"
          >
            {/* Mockup Dashboard Card */}
            <div className="glass rounded-[2rem] p-6 md:p-10 border-gold-500/20 premium-shadow relative overflow-hidden">
              <div className="flex justify-between items-center mb-6 md:mb-10">
                <div>
                  <p className="text-gray-400 text-xs md:text-sm font-medium">Portfolio Balance</p>
                  <h3 className="text-2xl md:text-4xl font-black mt-1">$10,000.00</h3>
                </div>
                <div className="flex gap-2">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                    <div className="w-4 h-4 md:w-5 md:h-5 bg-gold-500 rounded-sm rotate-45" />
                  </div>
                </div>
              </div>

              {/* Mock Chart */}
              <div className="h-48 md:h-64 flex items-end gap-1.5 md:gap-3 mb-8 md:mb-10 px-2">
                {[40, 60, 45, 70, 55, 85, 65, 95, 80, 100].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ duration: 1.2, delay: i * 0.08, ease: "easeOut" }}
                    className="flex-1 bg-gradient-to-t from-gold-600/40 via-gold-500/60 to-gold-400 rounded-full md:rounded-t-lg"
                  />
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white/[0.03] rounded-2xl p-4 md:p-5 flex items-center justify-between border border-white/5">
                  <div>
                    <p className="text-[10px] md:text-xs text-gray-500 font-bold uppercase tracking-wider">EUR/USD</p>
                    <p className="text-sm md:text-base font-black text-green-400 mt-1">+1.1745</p>
                  </div>
                  <BarChart3 className="text-gray-600" size={20} />
                </div>
                <div className="bg-white/[0.03] rounded-2xl p-4 md:p-5 flex items-center justify-between border border-white/5">
                  <div>
                    <p className="text-[10px] md:text-xs text-gray-500 font-bold uppercase tracking-wider">GBP/USD</p>
                    <p className="text-sm md:text-base font-black text-red-500 mt-1">-0.1245</p>
                  </div>
                  <BarChart3 className="text-gray-600" size={20} />
                </div>
              </div>
            </div>

            {/* Float Badge */}
            <div className="absolute -top-4 -right-4 md:-top-8 md:-right-8 glass px-4 md:px-6 py-3 md:py-4 rounded-2xl flex items-center gap-2 md:gap-3 border-gold-500/30 shadow-2xl animate-bounce duration-[3000ms]">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-green-500/20 rounded-full flex items-center justify-center">
                <CheckCircle2 className="text-green-500 w-5 h-5 md:w-6 md:h-6" />
              </div>
              <div className="hidden sm:block">
                <p className="text-[10px] md:text-xs text-gray-400 font-bold uppercase tracking-wider">Security Status</p>
                <p className="text-xs md:text-sm font-black">100% Encrypted</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Security Proof Section */}
      <section id="security" className="py-20 md:py-32 bg-dark-card/50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16 md:mb-24">
            <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tight">Unbreakable <span className="gold-text-gradient">Security Layers</span></h2>
            <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed px-4">
              We employ military-grade encryption and multi-layered protection to ensure your assets and data remain bulletproof.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                icon: <Shield className="text-gold-500" size={32} />,
                title: "Anti-Hack Protection",
                desc: "Protected against SQL Injection, XSS, and CSRF with automated real-time monitoring and instant threat mitigation."
              },
              {
                icon: <Lock className="text-gold-500" size={32} />,
                title: "Advanced 2FA",
                desc: "Mandatory multi-factor authentication for all sensitive account actions, ensuring only you have access to your funds."
              },
              {
                icon: <Zap className="text-gold-500" size={32} />,
                title: "DDoS Mitigation",
                desc: "Enterprise-level Cloudflare integration with advanced WAF to prevent service disruption and handle massive traffic spikes."
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass p-8 md:p-10 rounded-3xl border-white/5 hover:border-gold-500/40 transition-all cursor-default group"
              >
                <div className="w-14 h-14 md:w-16 md:h-16 bg-gold-500/10 rounded-2xl flex items-center justify-center mb-6 px-1 group-hover:bg-gold-500/20 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl md:text-2xl font-black mb-4 group-hover:text-gold-400 transition-colors">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed text-sm md:text-base">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
