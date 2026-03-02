"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Phone, User, MessageSquare } from 'lucide-react';

export default function Contact() {
    const [formData, setFormData] = useState({ name: '', phone: '', details: '' });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Replace this with actual phone number in international format without +
        const phoneNumber = "201280005856";
        const message = `مرحباً زياد، لقد تواصلت معك عبر الموقع الإلكتروني.
الاسم: ${formData.name}
الهاتف: ${formData.phone}
تفاصيل المشروع: ${formData.details}`;

        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    return (
        <section id="contact" className="py-24 bg-white relative">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50 rounded-l-[100px] -z-10" />

            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col lg:flex-row gap-16 items-center">

                    <div className="w-full lg:w-5/12 text-right">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-5xl font-bold text-slate-900 mb-6"
                        >
                            خطوة واحدة تفصلك عن <span className="text-primary">مضاعفة أرباحك</span>
                        </motion.h2>
                        <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                            املأ النموذج المرفق أو تواصل عبر واتساب مباشرة لنحدد موعد المكالمة الاستكشافية ونبدأ في وضع الخطة المناسبة لعملك.
                        </p>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="w-full lg:w-7/12"
                    >
                        <form onSubmit={handleSubmit} className="glass-card p-8 md:p-10 shadow-2xl shadow-slate-200">
                            <h3 className="text-2xl font-bold text-slate-800 mb-8 text-center">احجز مكالمتك المجانية الآن</h3>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">الاسم الكريم</label>
                                    <div className="relative">
                                        <User className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                                        <input
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 pr-12 pl-4 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-slate-800"
                                            placeholder="أحمد محمود"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">رقم الجوال (يفضل واتساب)</label>
                                    <div className="relative">
                                        <Phone className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                                        <input
                                            type="tel"
                                            required
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 pr-12 pl-4 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-slate-800"
                                            placeholder="05X XXX XXXX"
                                            dir="ltr"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">نبذة عن النشاط التجاري والميزانية الشهرية المتوقعة</label>
                                    <div className="relative">
                                        <MessageSquare className="absolute right-4 top-4 text-slate-400" size={20} />
                                        <textarea
                                            required
                                            rows={4}
                                            value={formData.details}
                                            onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                                            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 pr-12 pl-4 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none text-slate-800"
                                            placeholder="متجر إلكتروني يبيع منتجات تجميل، الميزانية الشهرية للإعلانات 2000$..."
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-primary hover:bg-primary-hover text-white font-bold text-lg py-5 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-3 group"
                                >
                                    <span>إرسال الطلب عبر واتساب</span>
                                    <Send size={20} className="group-hover:-translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </form>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
