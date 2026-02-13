import React from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook, MessageCircle, ArrowUpRight } from 'lucide-react';

const Footer = () => {
    // Defensive icon rendering to prevent crashes if name mismatch
    const socialIcons = [
        { Icon: Instagram, link: '#' },
        { Icon: Facebook, link: '#' },
        { Icon: MessageCircle, link: '#' }
    ];

    return (
        <footer id="contact" className="py-32 bg-[var(--clr-bg)] relative border-t border-white/5 texture-soul">
            <div className="container mx-auto px-6 relative z-10">

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 mb-32">

                    {/* Left: Glaze Brand */}
                    <div className="lg:col-span-5">
                        <div className="text-4xl font-black tracking-tighter mb-10">
                            GLAZE<span className="text-[var(--clr-accent)]">.</span>
                        </div>
                        <p className="text-xl font-light opacity-50 leading-relaxed mb-12 max-w-sm">
                            Speciality Dental Clinic & Implant Centre. Hadapsar's premium destination for high-tech, anxiety-free dentistry.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-2xl bg-white/5">
                                    <MapPin size={20} className="text-[var(--clr-accent)]" />
                                </div>
                                <div className="text-xs opacity-60 leading-relaxed pt-1">
                                    Shop 7, Gandharv Serenity, Near Villoo Poonawala Hospital, <br />
                                    Bhosale Nagar, Hadapsar, Pune - 411028
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="p-3 rounded-2xl bg-white/5">
                                    <Phone size={20} className="text-[var(--clr-accent)]" />
                                </div>
                                <div className="text-sm font-bold opacity-60">+91 96239 89689</div>
                            </div>
                        </div>
                    </div>

                    {/* Middle: Open Hours */}
                    <div className="lg:col-span-3">
                        <h4 className="text-meta mb-10 block opacity-40">The Sunday Advantage</h4>
                        <div className="space-y-6">
                            <div className="flex justify-between items-center pb-4 border-b border-white/5">
                                <span className="text-[10px] font-bold opacity-40 uppercase tracking-widest">Mon - Sat</span>
                                <span className="text-xs font-black">10:00 - 22:00</span>
                            </div>
                            <div className="flex justify-between items-center pb-4 border-b border-white/5 relative">
                                <span className="text-[10px] font-bold opacity-100 uppercase tracking-widest text-[var(--clr-accent)]">Sunday</span>
                                <span className="text-xs font-black text-[var(--clr-accent)]">10:00 - 22:00</span>
                            </div>
                            <p className="text-[10px] opacity-30 uppercase tracking-widest leading-relaxed">
                                We are one of the few boutique clinics open on Sundays for your convenience.
                            </p>
                        </div>
                    </div>

                    {/* Right: Connect */}
                    <div className="lg:col-span-4">
                        <h4 className="text-meta mb-10 block opacity-40">Connect</h4>
                        <div className="flex gap-4 mb-20">
                            {socialIcons.map((item, i) => (
                                <div key={i} className="w-14 h-14 rounded-3xl glass-panel flex items-center justify-center hover:bg-[var(--clr-accent)] hover:text-[var(--clr-bg)] transition-all cursor-pointer group">
                                    {item.Icon && <item.Icon size={24} strokeWidth={1} />}
                                </div>
                            ))}
                        </div>
                        <div className="glass-panel p-8 group relative overflow-hidden">
                            <div className="relative z-10">
                                <h5 className="text-lg font-bold mb-4">Immediate Audience?</h5>
                                <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[var(--clr-accent)]">
                                    Direct WhatsApp <ArrowUpRight size={14} />
                                </button>
                            </div>
                        </div>
                    </div>

                </div>

                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[9px] font-black uppercase tracking-[0.4em] opacity-30">
                    <div>© 2024 GLAZE DENTAL CLINIC PUNE. CURATED EXCELLENCE.</div>
                    <div className="flex gap-8">
                        <span>Hadapsar</span>
                        <span>Magarpatta</span>
                        <span>Pune</span>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;