"use client";

import { motion } from 'framer-motion';
import { MonitorPlay, Smartphone, Search, BarChart3, TrendingUp } from 'lucide-react';

export default function ServicesStats() {
    const services = [
        {
            title: 'إعلانات Meta (فيسبوك وانستجرام)',
            description: 'حملات مدفوعة بالبيانات تستهدف عملائك المحتملين بدقة عالية، مع تحسين مستمر للـ CPA.',
            icon: <Smartphone size={32} className="text-blue-600" />,
            color: 'bg-blue-50 border-blue-100',
        },
        {
            title: 'إعلانات Google',
            description: 'الظهور في اللحظة التي يبحث فيها عميلك، سواء عبر شبكة البحث (Search) أو اليوتيوب.',
            icon: <Search size={32} className="text-red-500" />,
            color: 'bg-red-50 border-red-100',
        },
        {
            title: 'إعلانات TikTok',
            description: 'استغلال تريندات الفيديو القصير للوصول إلى جمهور واسع بأقل تكلفة ممكنة.',
            icon: <MonitorPlay size={32} className="text-slate-800" />,
            color: 'bg-slate-100 border-slate-200',
        },
        {
            title: 'تحسين التحويلات (CRO)',
            description: 'لا يكفي جلب الزيارات، نقوم بصناعة مسارات بيعية (Funnels) تضاعف نسبة الشراء.',
            icon: <BarChart3 size={32} className="text-green-600" />,
            color: 'bg-green-50 border-green-100',
        }
    ];

    return (
        <section id="services" className="py-24 bg-white relative">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold text-slate-900 mb-6"
                    >
                        حلول متكاملة <span className="text-primary">لمضاعفة أرباحك</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-slate-600"
                    >
                        نحن لا نبيع إعجابات أو مشاهدات مفرغة؛ هدفنا الوحيد هو زيادة مبيعاتك وتقليل تكلفة الاستحواذ على العميل (CPA) من خلال خطط واستراتيجيات مدروسة.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`p-8 rounded-2xl border ${service.color} hover:shadow-xl transition-all duration-300 group`}
                        >
                            <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold text-slate-800 mb-3">{service.title}</h3>
                            <p className="text-slate-600 leading-relaxed text-sm">{service.description}</p>
                        </motion.div>
                    ))}
                </div>


            </div>
        </section>
    );
}
