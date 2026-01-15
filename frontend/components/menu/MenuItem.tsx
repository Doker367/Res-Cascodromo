import { MenuItem as MenuItemType } from '@/types';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import Image from 'next/image';

interface Props {
    item: MenuItemType;
}

export function MenuItem({ item }: Props) {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group border border-slate-100"
        >
            <div className="relative h-48 overflow-hidden">
                {item.image ? (
                    <div
                        className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                        style={{ backgroundImage: `url(${item.image.startsWith('/') ? 'https://placehold.co/600x400?text=' + item.name.replace(/ /g, '+') : item.image})` }}
                    />
                ) : (
                    <div className="w-full h-full bg-slate-200 flex items-center justify-center text-slate-400">
                        No Image
                    </div>
                )}
                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur rounded-full px-3 py-1 text-sm font-bold text-primary shadow-sm">
                    ${item.price}
                </div>
            </div>

            <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-serif font-bold text-lg text-marine-900 leading-tight">{item.name}</h3>
                </div>
                <p className="text-slate-500 text-sm line-clamp-2 md:line-clamp-3 mb-4 h-10">
                    {item.description}
                </p>
                <button className="w-full py-2 rounded-lg border border-primary text-primary hover:bg-primary hover:text-white transition-colors text-sm font-medium flex items-center justify-center gap-2">
                    <Plus size={16} /> Agregar
                </button>
            </div>
        </motion.div>
    );
}
