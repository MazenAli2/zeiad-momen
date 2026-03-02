"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const faqs = [
        {
            q: "كم هي الميزانية الإعلانية المناسبة للبدء؟",
            a: "تختلف الميزانية حسب نوع البيزنس وأهدافه. كخبير ميديا باير، استطيع توجيهك للميزانية المثلى بعد دراسة السوق وحجم المنافسة، وننصح دائماً بالبدء بميزانية اختبار قبل التوسع."
        },
        {
            q: "متى سأرى النتائج الملموسة؟",
            a: "عادةً تبدأ النتائج المبدئية في الظهور خلال أول أسبوعين من مرحلة الاختبار (Testing Phase). لكن النتائج المستقرة والمحسنة (Optimized) تتطلب 3-4 أسابيع للوصول إلى أقل CPA ممكن."
        },
        {
            q: "هل تعمل بعقود شهرية أم نسبة من الأرباح؟",
            a: "العمل يكون مبنياً على الاحتياج، لدينا باقات إدارة شهرية ثابتة للمتاجر الناشئة والمتوسطة، ونعمل بنظام النسبة على الأداء أو النسبة من الإنفاق الاعلاني للمتاجر الكبيرة."
        },
        {
            q: "كيف أتأكد من أن الأرقام والنتائج حقيقية؟",
            a: "سنقوم بربط تحليلات دقيقة (مثل Google Analytics 4 والـ Pixel/CAPI) لضمان تتبع دقيق لكل خطوة للعميل من النقر إلى الشراء. التقارير الدورية (أسبوعية/شهرية) ستكون متاحة لك بشفافية تامة."
        }
    ];

    return (
        <section id="faq" className="py-24 bg-slate-50 relative">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold text-slate-900 mb-6"
                    >
                        الأسئلة <span className="text-primary">الشائعة</span>
                    </motion.h2>
                </div>

                <div className="max-w-3xl mx-auto flex flex-col gap-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden"
                        >
                            <button
                                className="w-full text-right px-6 py-5 flex justify-between items-center font-bold text-slate-800 focus:outline-none"
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            >
                                <span>{faq.q}</span>
                                <span className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${openIndex === index ? 'bg-primary text-white' : 'bg-slate-100 text-slate-500'}`}>
                                    {openIndex === index ? <Minus size={18} /> : <Plus size={18} />}
                                </span>
                            </button>

                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <div className="px-6 pb-6 pt-2 text-slate-600 leading-relaxed border-t border-slate-50">
                                            {faq.a}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
