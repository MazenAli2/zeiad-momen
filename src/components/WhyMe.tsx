"use client";

import { motion } from 'framer-motion';
import { CheckCircle2, XCircle } from 'lucide-react';

export default function WhyMe() {
    const comparison = [
        {
            feature: "التركيز على المبيعات (ROAS)",
            me: true,
            agency: false,
        },
        {
            feature: "تواصل مباشر مع الخبير",
            me: true,
            agency: false,
        },
        {
            feature: "سرعة التنفيذ والتعديل",
            me: true,
            agency: false,
        },
        {
            feature: "تكاليف إدارية مخفية",
            me: false,
            agency: true,
        },
        {
            feature: "ربط تقني متقدم (Pixel/CAPI)",
            me: true,
            agency: false,
        }
    ];

    return (
        <section id="why-me" className="py-24 bg-slate-50 relative">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold text-slate-900 mb-6"
                    >
                        لماذا تختار <span className="text-primary">ميديا باير مستقل؟</span>
                    </motion.h2>
                    <p className="text-lg text-slate-600">
                        العمل مع الخبير مباشرة يضمن لك تخصيص الوقت والجهد الكامل لمشروعك، بعكس الوكالات التقليدية التي توزع الجهد.
                    </p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto glass-card overflow-hidden"
                >
                    <div className="grid grid-cols-3 bg-white border-b border-slate-100 p-6 font-bold text-center">
                        <div className="text-right text-slate-500 text-sm md:text-base">الميزة</div>
                        <div className="text-primary text-xl">خبير مستقل (أنا)</div>
                        <div className="text-slate-400 text-xl">الوكالات التقليدية</div>
                    </div>

                    <div className="bg-white/50">
                        {comparison.map((item, index) => (
                            <div key={index} className="grid grid-cols-3 p-6 border-b border-slate-100/50 hover:bg-white transition-colors items-center text-center">
                                <div className="text-right font-medium text-slate-700 text-sm md:text-base">{item.feature}</div>
                                <div className="flex justify-center">
                                    {item.me ? <CheckCircle2 className="text-green-500" size={24} /> : <XCircle className="text-red-400" size={24} />}
                                </div>
                                <div className="flex justify-center">
                                    {item.agency ? <CheckCircle2 className="text-green-500" size={24} /> : <XCircle className="text-slate-300" size={24} />}
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
