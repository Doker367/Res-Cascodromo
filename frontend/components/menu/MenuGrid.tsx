"use client";

import { useState, useEffect } from 'react';
import { MenuItem as MenuItemType } from '@/types';
import { MenuItem } from './MenuItem';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../ui/Button';

interface Props {
    initialItems: MenuItemType[];
}

export function MenuGrid({ initialItems }: Props) {
    const [items, setItems] = useState<MenuItemType[]>(initialItems);
    const [filter, setFilter] = useState("Todos");
    const [categories, setCategories] = useState<string[]>([]);

    useEffect(() => {
        // Extract unique categories
        const cats = ["Todos", ...Array.from(new Set(initialItems.map(i => i.category)))];
        setCategories(cats);
    }, [initialItems]);

    const filteredItems = filter === "Todos"
        ? initialItems
        : initialItems.filter(item => item.category === filter);

    return (
        <div>
            {/* Filters */}
            <div className="flex flex-wrap gap-2 mb-10 justify-center">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setFilter(cat)}
                        className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${filter === cat
                                ? 'bg-primary text-white shadow-lg scale-105'
                                : 'bg-white text-slate-600 hover:bg-slate-100'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Grid */}
            <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
                <AnimatePresence>
                    {filteredItems.map((item) => (
                        <MenuItem key={item.id} item={item} />
                    ))}
                </AnimatePresence>
            </motion.div>

            {filteredItems.length === 0 && (
                <div className="text-center py-20 text-slate-400">
                    No hay platillos en esta categoría.
                </div>
            )}
        </div>
    );
}
