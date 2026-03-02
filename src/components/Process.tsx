"use client";

import { motion } from 'framer-motion';
import { FileSearch, Rocket, Settings, LineChart } from 'lucide-react';

export default function Process() {
    const steps = [
        {
            title: 'دراسة وتحليل (Audit)',
            desc: 'تحليل حساباتك الإعلانية الحالية، منافسيك، ومسار العميل (Funnel) لمعرفة نقاط الضعف وفرص النمو.',
            icon: <FileSearch size={28} className="text-white" />,
        },
        {
            title: 'بناء الاستراتيجية والإطلاق',
            desc: 'إعداد خطة إعلامية شاملة (Media Plan)، تقسيم الميزانية، وتجهيز حملات لاختبار أفضل الزوايا الإعلانية.',
            icon: <Rocket size={28} className="text-white" />,
        },
        {
            title: 'التحسين المستمر (Optimization)',
            desc: 'قراءة البيانات يومياً، إيقاف الإعلانات الخاسرة، وإعادة توجيه الميزانية للإعلانات التي تحقق أقل CPA.',
            icon: <Settings size={28} className="text-white" />,
        },
        {
            title: 'التوسع والمضاعفة (Scaling)',
            desc: 'بعد العثور على الإعلانات الرابحة بحجم عينة كافٍ، نقوم بزيادة الميزانية تدريجياً لمضاعفة المبيعات بأمان.',
            icon: <LineChart size={28} className="text-white" />,
        }
    ];

    return (
        <section id="process" className="py-24 bg-slate-50 relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold text-slate-900 mb-6"
                    >
                        آلية عمل <span className="text-primary">شفافة ومبنية على البيانات</span>
                    </motion.h2>
                </div>

                <div className="relative">
                    {/* Connecting Line */}
                    <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-slate-200 -translate-y-1/2 z-0" />
                    <div className="hidden md:block absolute top-1/2 right-0 w-full h-1 bg-primary transform origin-right -translate-y-1/2 z-0 scale-x-0" id="progress-line" />

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-6 relative z-10">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ margin: "-100px", once: true }}
                                transition={{ delay: index * 0.2, duration: 0.6 }}
                                className="flex flex-col items-center text-center group"
                            >
                                <div className="w-20 h-20 rounded-full bg-slate-200 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-500 shadow-xl relative">
                                    <div className="absolute inset-2 bg-primary group-hover:bg-primary-hover rounded-full flex items-center justify-center transition-colors shadow-inner">
                                        {step.icon}
                                    </div>
                                    {/* Step Number */}
                                    <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-white text-slate-900 font-bold border-2 border-slate-100 flex items-center justify-center shadow-sm">
                                        {index + 1}
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold text-slate-800 mb-3">{step.title}</h3>
                                <p className="text-slate-600 text-sm leading-relaxed">{step.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
