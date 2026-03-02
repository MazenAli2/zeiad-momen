"use client";

import { motion } from 'framer-motion';
import { ArrowUpRight, TrendingUp, BarChart } from 'lucide-react';

export default function CaseStudies() {
    const cases = [
        {
            title: "متجر ملابس إلكتروني",
            metric: "+320%",
            metricDesc: "زيادة في المبيعات الشهرية",
            details: ["CPA انخفض بنسبة 40%", "ROAS وصل إلى 6x", "تشغيل حملات Advantage+ Shopping"],
            color: "blue"
        },
        {
            title: "عيادة تجميل وأسنان",
            metric: "5x",
            metricDesc: "عائد الاستثمار (ROI)",
            details: ["توليد 1500 عميل محتمل شهرياً", "تكلفة العميل (CPL) انخفضت 35%", "تحسين مسار الحجز (CRO)"],
            color: "green"
        },
        {
            title: "تطبيق لخدمات التوصيل",
            metric: "50K+",
            metricDesc: "تحميل جديد للتطبيق",
            details: ["استخدام استراتيجية إعلانات TikTok", "تكلفة التحميل (CPI) $0.4", "استهداف ذكي للجمهور المتفاعل"],
            color: "orange"
        }
    ];

    return (
        <section id="case-studies" className="py-24 bg-slate-900 text-white relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -z-10" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] -z-10" />

            <div className="container mx-auto px-4 md:px-6 z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                    <div className="max-w-2xl">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-5xl font-bold mb-6"
                        >
                            نتائج تحكي عن نفسها وتصنع <span className="text-primary-400 text-blue-400">الفارق</span>
                        </motion.h2>
                        <p className="text-slate-400 text-lg">ألقِ نظرة على أبرز التحديات التي تم تحويلها إلى فرص نمو استثنائية من خلال استراتيجياتنا.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {cases.map((study, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15 }}
                            className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-colors group cursor-pointer relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-white/5 to-transparent rounded-bl-full" />

                            <h3 className="text-2xl font-bold mb-2">{study.title}</h3>

                            <div className="my-8 pb-8 border-b border-white/10">
                                <p className="text-5xl font-extrabold text-blue-400 mb-2">{study.metric}</p>
                                <p className="text-slate-400 font-medium">{study.metricDesc}</p>
                            </div>

                            <ul className="space-y-4 mb-8">
                                {study.details.map((detail, i) => (
                                    <li key={i} className="flex items-center gap-3 text-sm text-slate-300">
                                        <CheckCircle2 size={16} className="text-blue-500" />
                                        <span>{detail}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// Temporary inline CheckCircle icon
function CheckCircle2(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <circle cx="12" cy="12" r="10" />
            <path d="m9 12 2 2 4-4" />
        </svg>
    );
}
