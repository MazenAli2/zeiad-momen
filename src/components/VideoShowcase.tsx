"use client";

import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { useState } from 'react';

export default function VideoShowcase() {
    const [isPlaying, setIsPlaying] = useState(false);

    return (
        <section id="video-showcase" className="py-24 bg-white relative">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold text-slate-900 mb-6"
                    >
                        تعرف على <span className="text-primary">أسلوب العمل</span>
                    </motion.h2>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto aspect-video glass-card overflow-hidden relative cursor-pointer group rounded-3xl"
                    onClick={() => setIsPlaying(true)}
                >
                    {!isPlaying ? (
                        <>
                            {/* Custom Thumbnail Placeholder */}
                            <div className="absolute inset-0 bg-slate-900/5 transition-all group-hover:bg-slate-900/10 z-10" />
                            <img
                                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80"
                                alt="Video Thumbnail"
                                className="w-full h-full object-cover"
                            />

                            <div className="absolute inset-0 flex items-center justify-center z-20">
                                <motion.div
                                    whileHover={{ scale: 1.1 }}
                                    className="w-20 h-20 bg-primary text-white rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(37,99,235,0.6)]"
                                >
                                    <motion.div
                                        className="absolute inset-0 rounded-full border-2 border-primary"
                                        animate={{ scale: [1, 1.5], opacity: [1, 0] }}
                                        transition={{ repeat: Infinity, duration: 1.5 }}
                                    />
                                    <Play size={32} className="ml-2" fill="currentColor" />
                                </motion.div>
                            </div>
                        </>
                    ) : (
                        <div className="w-full h-full bg-slate-900 flex items-center justify-center text-white">
                            <p>سيتم تضمين الفيديو هنا (YouTube/Vimeo Embed)</p>
                        </div>
                    )}
                </motion.div>
            </div>
        </section>
    );
}
