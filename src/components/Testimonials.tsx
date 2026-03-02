"use client";

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
    const reviews = [
        {
            name: 'أحمد سعيد',
            role: 'مؤسس متجر إلكتروني',
            text: 'بعد العمل لمدة شهرين، انخفضت تكلفة شراء العميل CPA بنسبة 45% وتضاعفت مبيعاتنا بشكل لم نكن نتوقعه أبداً. احترافية عالية وشفافية في التقارير.',
        },
        {
            name: 'سارة خالد',
            role: 'مديرة تسويق لعيادة تجميل',
            text: 'عانينا مع العديد من الوكالات التي لم تحقق وعودها. لكن الخطة التي تم وضعها هنا حققت لنا عائد 5x على الاستثمار من الشهر الأول. شكراً جزيلاً.',
        },
        {
            name: 'محمد عبدالله',
            role: 'صاحب شركة خدمات',
            text: 'ما يميز العمل هنا هو الفهم العميق لرحلة العميل وليس فقط مجرد تشغيل الحملات. تم بناء مسار بيعي ضاعف أرباحنا بفضل تحليلاتهم الدقيقة.',
        }
    ];

    return (
        <section id="testimonials" className="py-24 bg-white relative">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold text-slate-900 mb-6"
                    >
                        ماذا يقول عنّا <span className="text-primary">شركاء النجاح؟</span>
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {reviews.map((review, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15 }}
                            className="glass-card p-8 border border-slate-100 hover:border-primary/20"
                        >
                            <div className="flex justify-between items-start mb-6">
                                <Quote size={40} className="text-primary/20 transform rotate-180" />
                                <div className="flex gap-1 text-yellow-400">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} size={18} fill="currentColor" />
                                    ))}
                                </div>
                            </div>
                            <p className="text-slate-600 leading-relaxed mb-8 italic">
                                &quot;{review.text}&quot;
                            </p>
                            <div className="flex items-center gap-4 border-t border-slate-100 pt-6">
                                <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center text-xl font-bold text-slate-500">
                                    {review.name.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-800">{review.name}</h4>
                                    <p className="text-sm text-slate-500">{review.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
