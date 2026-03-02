"use client";

import { motion } from 'framer-motion';
import { ArrowLeft, TrendingUp, Users, Target } from 'lucide-react';

export default function Hero() {
    const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        const elem = document.querySelector('#contact');
        if (elem) {
            const top = elem.getBoundingClientRect().top + window.scrollY - 80;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    };

    return (
        <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden min-h-[90vh] flex items-center">
            {/* Background Elements */}
            <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-primary/10 rounded-full blur-[100px] -z-10" />
            <div className="absolute bottom-[10%] left-[-10%] w-80 h-80 bg-secondary/10 rounded-full blur-[80px] -z-10" />

            <div className="container mx-auto px-4 md:px-6 z-10">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">

                    {/* Text Content */}
                    <div className="w-full lg:w-1/2 flex flex-col items-start text-right">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-primary border border-blue-100 font-medium text-sm mb-6"
                        >
                            <TrendingUp size={16} />
                            <span className="mt-1">شريكك الاستراتيجي في النمو المالي</span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-slate-900 leading-tight mb-6"
                        >
                            ضاعف مبيعاتك بـ <span className="text-primary">ROAS</span> أعلى وتكلفة أقل
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl leading-relaxed"
                        >
                            أدرير حملاتك الإعلانية على منصات Meta و Google و TikTok باحترافية، لتحويل كل دولار تنفقه إلى أرباح ملموسة. اترك التخمين وابدأ بالنمو القائم على البيانات.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
                        >
                            <a
                                href="#contact"
                                onClick={scrollToContact}
                                className="relative inline-flex items-center justify-center gap-2 group overflow-hidden bg-primary text-white font-bold px-8 py-4 rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.4)]"
                            >
                                <motion.div
                                    className="absolute inset-0 bg-white/20"
                                    animate={{
                                        x: ['-100%', '100%']
                                    }}
                                    transition={{
                                        repeat: Infinity,
                                        duration: 2,
                                        ease: "linear",
                                        repeatDelay: 1
                                    }}
                                />
                                <span className="relative">احجز استشارتك المجانية</span>
                                <ArrowLeft size={20} className="relative group-hover:-translate-x-1 transition-transform" />
                            </a>
                            <a
                                href="#case-studies"
                                className="inline-flex items-center justify-center bg-white text-slate-700 font-semibold px-8 py-4 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors"
                            >
                                شاهد قصص النجاح
                            </a>
                        </motion.div>
                    </div>

                    {/* Hero Image/Stats Graphic */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="w-full lg:w-1/2 relative mt-8 lg:mt-0"
                    >
                        <div className="relative w-full max-w-md mx-auto aspect-square">
                            {/* Main abstract card */}
                            <div className="absolute inset-x-8 inset-y-8 glass-card rounded-2xl p-6 flex flex-col justify-between overflow-hidden shadow-2xl shadow-primary/10 border-white/60 z-20">
                                <div className="flex justify-between items-center mb-4">
                                    <div>
                                        <p className="text-slate-500 text-sm font-medium">العائد على الإعلان (ROAS)</p>
                                        <p className="text-3xl font-bold text-slate-800 mt-1">4.5x</p>
                                    </div>
                                    <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-500">
                                        <TrendingUp size={24} />
                                    </div>
                                </div>

                                {/* Mock Chart */}
                                <div className="h-32 w-full flex items-end gap-2 mt-4 pt-4 border-t border-slate-100">
                                    <div className="w-1/6 bg-blue-100 rounded-t-sm h-[30%]"></div>
                                    <div className="w-1/6 bg-blue-200 rounded-t-sm h-[45%]"></div>
                                    <div className="w-1/6 bg-blue-300 rounded-t-sm h-[60%]"></div>
                                    <div className="w-1/6 bg-primary/70 rounded-t-sm h-[80%]"></div>
                                    <div className="w-1/6 bg-primary/80 rounded-t-sm h-[90%]"></div>
                                    <div className="w-1/6 bg-primary rounded-t-sm h-[100%] relative">
                                        <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs font-bold py-1 px-2 rounded">+320%</span>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Stat Card 1 */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                                className="absolute -right-4 top-16 glass-card p-4 rounded-xl shadow-lg z-30 flex items-center gap-3 w-48"
                            >
                                <div className="bg-primary/10 p-2 rounded-lg text-primary">
                                    <Target size={20} />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 font-medium">تخفيض التكلفة</p>
                                    <p className="text-lg font-bold text-slate-800">-40% CPA</p>
                                </div>
                            </motion.div>

                            {/* Floating Stat Card 2 */}
                            <motion.div
                                animate={{ y: [0, 10, 0] }}
                                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                                className="absolute -left-6 bottom-16 glass-card p-4 rounded-xl shadow-lg z-30 flex items-center gap-3 w-52"
                            >
                                <div className="bg-orange-50 p-2 rounded-lg text-orange-500">
                                    <Users size={20} />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 font-medium">عملاء محتملين</p>
                                    <p className="text-lg font-bold text-slate-800">+10k شهرياً</p>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>

                {/* Trust Bar */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="mt-20 pt-10 border-t border-slate-200/60"
                >
                    <p className="text-center text-sm font-semibold text-slate-400 mb-6 uppercase tracking-wider">منصات الإعلانات المعتمدة</p>
                    <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                        <h3 className="text-2xl font-bold font-sans text-blue-600">Meta</h3>
                        <h3 className="text-xl font-bold font-sans text-slate-800"><span className="text-blue-500">G</span><span className="text-red-500">o</span><span className="text-yellow-500">o</span><span className="text-blue-500">g</span><span className="text-green-500">l</span><span className="text-red-500">e</span></h3>
                        <h3 className="text-2xl font-bold font-sans text-black"><span className="text-cyan-400">Tik</span><span className="text-pink-500">Tok</span></h3>
                        <h3 className="text-xl font-bold font-sans text-blue-500">LinkedIn</h3>
                        <h3 className="text-2xl font-bold font-sans text-red-600">Snapchat</h3>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
