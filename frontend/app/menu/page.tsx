"use client";

import { useState, useEffect } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { MenuGrid } from '@/components/menu/MenuGrid';
import { MenuItem } from '@/types';
import { ChatWidget } from '@/components/chat/ChatWidget'; // Added import

export default function MenuPage() {
    const [items, setItems] = useState<MenuItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchMenu() {
            try {
                const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/api/menu`);
                if (!res.ok) throw new Error('Failed to fetch menu');
                const data = await res.json();
                setItems(data);
            } catch (error) {
                console.error(error);
                // Fallback or empty state
            } finally {
                setLoading(false);
            }
        }

        fetchMenu();
    }, []);

    return (
        <main className="min-h-screen bg-[#F5F5F5]">
            <div className="bg-marine-950 pb-20">
                <Navbar />
                <div className="pt-32 pb-12 container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-4">Nuestro Menú</h1>
                    <p className="text-marine-200 text-lg max-w-2xl mx-auto">
                        Descubre nuestra selección de mariscos frescos, preparados al momento con el sazón tradicional de Mazatlán.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 -mt-10 pb-20 relative z-10">
                {loading ? (
                    <div className="flex justify-center items-center py-40">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
                    </div>
                ) : (
                    <MenuGrid initialItems={items} />
                )}
            </div>

            <Footer />
            <ChatWidget />
        </main>
    );
}
