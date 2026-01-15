"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function Specialties() {
    return (
        <section className="py-24 px-4 bg-white relative overflow-hidden">
            <div className="container mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="order-2 md:order-1"
                    >
                        <span className="text-primary font-bold tracking-widest uppercase text-sm">Nuestra Estrella</span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-marine-950 mt-2 mb-6">
                            Cascos de Mula
                        </h2>
                        <p className="text-slate-600 text-lg leading-relaxed mb-6">
                            Reconocidos por su sabor intenso y textura única, nuestros Cascos de Mula son seleccionados diariamente para garantizar la máxima frescura. Servidos en su concha con nuestra salsa de la casa, son una experiencia culinaria que no te puedes perder.
                        </p>
                        <ul className="space-y-3 mb-8">
                            {['Frescura garantizada', 'Salsa secreta de la casa', 'Preparación artesanal'].map((item) => (
                                <li key={item} className="flex items-center gap-3 text-slate-700">
                                    <div className="w-2 h-2 rounded-full bg-primary" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* 3D Image Effect */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="order-1 md:order-2 flex justify-center perspective-1000"
                    >
                        <motion.div
                            className="relative w-full max-w-md aspect-square rounded-2xl overflow-hidden shadow-2xl cursor-pointer"
                            whileHover={{
                                rotateY: 5,
                                rotateX: -5,
                                scale: 1.02,
                                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
                            }}
                            transition={{ type: "spring", stiffness: 300 }}
                            style={{ transformStyle: "preserve-3d" }}
                        >
                            <div
                                className="absolute inset-0 bg-cover bg-center"
                                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1615141982880-13f55e3ce85a?q=80&w=2070&auto=format&fit=crop')" }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                                <span className="text-white text-xl font-bold font-serif">La Especialidad</span>
                            </div>
                        </motion.div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
