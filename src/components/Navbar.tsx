"use client";

import { useState, useEffect } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'الخدمات', href: '#services' },
        { name: 'آلية العمل', href: '#process' },
        { name: 'دراسات الحالة', href: '#case-studies' },
        { name: 'آراء العملاء', href: '#testimonials' },
    ];

    const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const elem = document.querySelector(href);
        if (elem) {
            const top = elem.getBoundingClientRect().top + window.scrollY - 80;
            window.scrollTo({ top, behavior: 'smooth' });
        }
        setIsMobileMenuOpen(false);
    };

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass py-3' : 'bg-transparent py-5'}`}>
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex items-center justify-between">
                    <a href="#" onClick={(e) => scrollToSection(e, '#hero')} className="text-2xl font-bold text-primary flex items-center gap-2">
                        <span className="w-8 h-8 bg-primary text-white rounded-lg flex items-center justify-center text-xl">Z</span>
                        <span>زياد مؤمن</span>
                    </a>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-8">
                        <ul className="flex items-center gap-6">
                            {navLinks.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        onClick={(e) => scrollToSection(e, link.href)}
                                        className="text-slate-600 hover:text-primary transition-colors font-medium text-sm lg:text-base"
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <a href="#contact" onClick={(e) => scrollToSection(e, '#contact')} className="bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-full font-medium transition-all shadow-md shadow-primary/20 flex items-center gap-2">
                            <MessageCircle size={18} />
                            استشارة مجانية
                        </a>
                    </nav>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden text-slate-800"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Nav */}
            {isMobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="md:hidden absolute top-full left-0 right-0 glass-card m-4 p-4 flex flex-col gap-4 shadow-xl"
                >
                    <ul className="flex flex-col gap-3">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <a
                                    href={link.href}
                                    onClick={(e) => scrollToSection(e, link.href)}
                                    className="block text-slate-700 hover:text-primary font-medium py-2 border-b border-slate-100/50"
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <a href="#contact" onClick={(e) => scrollToSection(e, '#contact')} className="w-full bg-primary hover:bg-primary-hover text-white px-5 py-3 rounded-xl font-medium transition-all shadow-md flex items-center justify-center gap-2 mt-2">
                        <MessageCircle size={18} />
                        استشارة مجانية
                    </a>
                </motion.div>
            )}
        </header>
    );
}
