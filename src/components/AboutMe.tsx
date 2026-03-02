"use client";

import { motion } from 'framer-motion';
import { Award, Briefcase, TrendingUp } from 'lucide-react';

export default function AboutMe() {
    return (
        <section id="about" className="py-24 bg-white relative">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col lg:flex-row items-center gap-16">

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="w-full lg:w-1/2 relative"
                    >
                        <div className="absolute inset-0 bg-primary/10 rounded-[3rem] -rotate-6 scale-105 z-0" />
                        <img
                            src="/assets/portfolio.jpg"
                            alt="Media Buyer Portrait"
                            className="relative z-10 w-full max-h-[500px] object-cover object-top rounded-3xl shadow-2xl"
                        />

                        <div className="absolute -bottom-8 -right-8 glass-card p-6 z-20 flex items-center gap-4">
                            <div className="bg-primary/10 p-3 rounded-xl text-primary">
                                <Award size={28} />
                            </div>
                            <div>
                                <p className="text-3xl font-extrabold text-slate-800">7+</p>
                                <p className="text-sm font-medium text-slate-500">سنوات خبرة</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="w-full lg:w-1/2"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">
                            أنا <span className="text-primary">زياد مؤمن</span>، خبير ميديا باينج معتمد
                        </h2>

                        <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                            أنا متخصص في إدارة الحملات الإعلانية المدفوعة على منصات التواصل الاجتماعي ومحركات البحث. شغفي هو تحويل البيانات المعقدة إلى استراتيجيات نمو ترفع من مبيعات الشركات بشكل ملحوظ والمساعدة في بناء مسارات بيعية تضمن استمرارية تدفق العملاء المحتملين بأقل تكلفة ممكنة.
                        </p>

                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <div className="mt-1 bg-blue-50 w-12 h-12 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
                                    <Briefcase size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg text-slate-800">إدارة ميزانيات ضخمة</h4>
                                    <p className="text-slate-600">خبرة في إدارة وإنفاق ملايين الدولارات بحكمة على مدار سنوات لتحقيق أفضل عائد.</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="mt-1 bg-green-50 w-12 h-12 rounded-xl flex items-center justify-center text-green-600 shrink-0">
                                    <TrendingUp size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg text-slate-800">شهادات واعتمادات</h4>
                                    <p className="text-slate-600">شريك معتمد من منصات الإعلانات العالمية (Meta Blueprint, Google Ads Search/Display).</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
