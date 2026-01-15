import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-marine-950 text-white pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

                    {/* Brand */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-serif font-bold text-sand">Cascos de Mula</h3>
                        <p className="text-marine-200 leading-relaxed">
                            La auténtica experiencia de mariscos frescos.
                            Especialistas en su concha y sabores del mar a tu mesa.
                        </p>
                        <div className="flex gap-4 pt-2">
                            <a href="#" className="p-2 bg-marine-900 rounded-full hover:bg-primary transition-colors">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="p-2 bg-marine-900 rounded-full hover:bg-primary transition-colors">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="p-2 bg-marine-900 rounded-full hover:bg-primary transition-colors">
                                <Twitter size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Contact */}
                    <div className="space-y-4">
                        <h4 className="text-xl font-serif font-bold">Contacto</h4>
                        <div className="space-y-3">
                            <div className="flex items-start gap-3 text-marine-200">
                                <MapPin className="text-primary mt-1" size={18} />
                                <span>Av. del Mar 123, Zona Dorada,<br />Mazatlán, Sin.</span>
                            </div>
                            <div className="flex items-center gap-3 text-marine-200">
                                <Phone className="text-primary" size={18} />
                                <span>+52 (669) 123 4567</span>
                            </div>
                            <div className="flex items-center gap-3 text-marine-200">
                                <Mail className="text-primary" size={18} />
                                <span>reservas@cascosdemula.mx</span>
                            </div>
                        </div>
                    </div>

                    {/* Hours */}
                    <div className="space-y-4">
                        <h4 className="text-xl font-serif font-bold">Horario</h4>
                        <div className="space-y-2 text-marine-200">
                            <div className="flex justify-between border-b border-marine-800 pb-2">
                                <span>Lunes - Jueves</span>
                                <span>11:00 AM - 10:00 PM</span>
                            </div>
                            <div className="flex justify-between border-b border-marine-800 pb-2">
                                <span>Viernes - Sábado</span>
                                <span>11:00 AM - 12:00 AM</span>
                            </div>
                            <div className="flex justify-between pb-2">
                                <span>Domingo</span>
                                <span>11:00 AM - 09:00 PM</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-marine-800 pt-8 text-center text-marine-400 text-sm">
                    <p>&copy; {new Date().getFullYear()} Cascos de Mula. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    );
}
