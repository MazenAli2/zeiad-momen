"use client";

import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function FloatingWhatsApp() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const phoneNumber = "201280005856"; // Replace with actual number
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent("مرحباً، أود الاستفسار عن خدماتك بصفتك خبير ميديا باير.")}`;

    return (
        <motion.div
            className="fixed bottom-6 left-6 z-[100]"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0.5 }}
            transition={{ duration: 0.3 }}
            style={{ pointerEvents: isVisible ? 'auto' : 'none' }}
        >
            <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white shadow-[0_0_20px_rgba(34,197,94,0.5)] hover:bg-green-600 transition-colors group relative"
            >
                <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute inset-0 bg-green-500/30 rounded-full"
                />
                <MessageCircle size={32} className="relative z-10" />
            </a>
        </motion.div>
    );
}
