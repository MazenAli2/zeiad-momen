"use client";

import { motion } from 'framer-motion';
import { Gift, ArrowLeft } from 'lucide-react';

export default function SpecialOffer() {
    const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        const elem = document.querySelector('#contact');
        if (elem) {
            const top = elem.getBoundingClientRect().top + window.scrollY - 80;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    };

    return (
        <section id="special-offer" className="py-24 bg-primary relative overflow-hidden">
            {/* Dynamic Background Patterns */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10">
                <div className="absolute rounded-full bg-white blur-3xl w-64 h-64 top-10 left-10" />
                <div className="absolute rounded-full bg-white blur-3xl w-48 h-48 top-1/2 right-20" />
                <div className="absolute rounded-full bg-white blur-3xl w-96 h-96 bottom-10 left-1/3" />
                <div className="absolute rounded-full bg-white blur-3xl w-80 h-80 -top-20 right-1/3" />
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="max-w-3xl mx-auto glass border border-white/20 rounded-3xl p-10 md:p-16 shadow-2xl"
                >
                    <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-8 text-primary shadow-lg">
                        <Gift size={40} />
                    </div>

                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                        هل أنت مستعد لنقل أرباحك للمستوى التالي؟
                    </h2>
                    <p className="text-lg md:text-xl text-blue-100 mb-10">
                        احصل على مراجعة مجانية (Audit) لحسابك الإعلاني الحالي بقيمة 500$، سنكتشف خلالها الثغرات ونرسم خطة عملية للنمو الفوري. العدد محدود شهرياً لضمان الجودة.
                    </p>

                    <a
                        href="#contact"
                        onClick={scrollToContact}
                        className="inline-flex items-center justify-center gap-3 bg-white text-primary font-bold text-lg px-8 py-5 rounded-2xl shadow-xl hover:bg-slate-50 transition-all hover:scale-105 group"
                    >
                        <span>احجز مكالمة الاستكشاف المجانية</span>
                        <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
