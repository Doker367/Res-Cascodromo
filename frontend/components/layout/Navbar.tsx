"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Menu, X, Anchor } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const links = [
        { href: "/", label: "Inicio" },
        { href: "/menu", label: "Menú" },
    ];

    return (
        <header
            className={cn(
                "fixed top-0 w-full z-50 transition-all duration-300",
                scrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-2" : "bg-transparent py-4"
            )}
        >
            <div className="container mx-auto px-4 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="p-2 bg-primary rounded-full text-white transform transition-transform group-hover:rotate-12">
                        <Anchor size={24} />
                    </div>
                    <span className={cn(
                        "text-2xl font-bold font-serif tracking-tighter",
                        scrolled ? "text-primary-dark" : "text-white drop-shadow-md"
                    )}>
                        Cascos de Mula
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={cn(
                                "font-medium transition-colors hover:text-primary",
                                pathname === link.href
                                    ? "text-primary font-bold"
                                    : (scrolled ? "text-slate-600" : "text-white/90 hover:text-white")
                            )}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <button
                        className="bg-primary text-white px-5 py-2 rounded-full hover:bg-primary-dark transition-colors font-medium shadow-lg"
                        onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
                    >
                        Reservar
                    </button>
                </nav>

                {/* Mobile Toggle */}
                <button
                    className={cn("md:hidden p-2", scrolled ? "text-slate-800" : "text-white")}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-t"
                    >
                        <div className="flex flex-col p-4 gap-4">
                            {links.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="text-lg font-medium text-slate-700 py-2 border-b border-slate-100"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <button
                                className="bg-primary text-white py-3 rounded-lg font-bold w-full"
                                onClick={() => { setIsOpen(false); window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }); }}
                            >
                                Reservar
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
