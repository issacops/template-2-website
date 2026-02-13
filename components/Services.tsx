import React from 'react';
import { ArrowUpRight, ShieldCheck, Zap, Sparkles } from 'lucide-react';

interface ServicesProps {
    onOpenTreatment: (id: string) => void;
}

const Services: React.FC<ServicesProps> = ({ onOpenTreatment }) => {
    return (
        <section id="services" className="py-40 bg-[var(--clr-bg)] relative overflow-hidden texture-soul">

            <div className="container mx-auto px-6 relative z-10">

                {/* Header Section */}
                <div className="flex flex-col xl:flex-row justify-between items-start xl:items-end mb-32 gap-12">
                    <div className="reveal-up">
                        <span className="text-meta mb-6 block">Clinical Expertise</span>
                        <h2 className="text-6xl md:text-9xl font-bold tracking-tighter leading-[0.8]">
                            Expert <br />
                            <span className="italic-serif text-[var(--clr-accent)]/80">Treatments</span>
                        </h2>
                    </div>
                    <div className="max-w-md reveal-up" style={{ animationDelay: '0.1s' }}>
                        <p className="text-xl font-light opacity-50 leading-relaxed">
                            Specializing in restorative excellence and aesthetic precision. Our practice is built on <span className="text-[var(--clr-accent)] opacity-100 italic-serif">hygiene obsession</span> and painless protocols.
                        </p>
                        <div className="flex gap-8 mt-10">
                            <div className="flex items-center gap-2">
                                <ShieldCheck size={14} className="text-[var(--clr-accent)]" />
                                <span className="text-[9px] font-bold uppercase tracking-widest opacity-40">100% Sterile Grade</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Zap size={14} className="text-[var(--clr-accent)]" />
                                <span className="text-[9px] font-bold uppercase tracking-widest opacity-40">Single-Sitting RCT</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* Featured Case: Dental Implants */}
                    <div className="lg:col-span-12 group reveal-up" onClick={() => onOpenTreatment('implants')}>
                        <div className="glass-panel overflow-hidden flex flex-col lg:flex-row shadow-vault border-white/5 hover:border-[var(--clr-accent)]/20 transition-all duration-700 cursor-none">
                            <div className="lg:w-1/2 h-[400px] lg:h-auto relative overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1629618035650-6a2c78f1359c?q=80&w=2671&auto=format&fit=crop"
                                    className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[2s]"
                                    alt="Advanced Implants"
                                />
                                <div className="absolute top-8 left-8 glass-nav-pill px-4 py-2">
                                    <span className="text-[9px] font-black uppercase tracking-widest">SPEC-IMPLANT // Restorative</span>
                                </div>
                            </div>
                            <div className="lg:w-1/2 p-12 lg:p-20 flex flex-col justify-center">
                                <div className="text-[var(--clr-accent)] mb-6 flex items-center gap-3">
                                    <Sparkles size={20} />
                                    <span className="text-xs font-black uppercase tracking-widest">Advanced Implant Centre</span>
                                </div>
                                <h3 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 leading-tight">
                                    Permanent <br />
                                    <span className="italic-serif text-white/50">Implant</span> Restoration
                                </h3>
                                <p className="text-lg opacity-60 font-light leading-relaxed mb-12">
                                    Regain your confidence with high-precision biocompatible implants. Our Hadapsar centre uses 3D planning for flawless osseointegration and natural aesthetics.
                                </p>
                                <button className="glass-nav-pill self-start px-8 py-4 bg-white text-black text-[10px] font-black uppercase tracking-widest hover:bg-[var(--clr-accent)] transition-all">
                                    View Procedure →
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Secondary Cases */}
                    <div className="lg:col-span-6 reveal-up" style={{ animationDelay: '0.2s' }} onClick={() => onOpenTreatment('rct')}>
                        <div className="glass-panel p-12 h-full group hover:bg-[var(--clr-accent-dim)] transition-colors duration-700 shadow-vault cursor-none">
                            <div className="aspect-video mb-10 overflow-hidden rounded-3xl relative">
                                <img
                                    src="https://images.unsplash.com/photo-1598256989590-753cac0062f6?q=80&w=2070&auto=format&fit=crop"
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
                                    alt="Painless RCT"
                                />
                            </div>
                            <span className="text-meta mb-4 block">SPEC-RCT</span>
                            <h4 className="text-3xl font-bold tracking-tighter mb-4">Single-Sitting Root Canal</h4>
                            <p className="opacity-50 font-light text-sm leading-relaxed mb-8">
                                Revolutionary painless endodontics. We save your natural tooth using rotary technology in just one sitting.
                            </p>
                            <div className="flex items-center justify-between pt-8 border-t border-white/5">
                                <span className="text-[9px] font-bold uppercase tracking-widest opacity-30">Anxiety-Free Protocol</span>
                                <ArrowUpRight size={20} className="text-[var(--clr-accent)]" />
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-6 reveal-up" style={{ animationDelay: '0.3s' }} onClick={() => onOpenTreatment('veneers')}>
                        <div className="glass-panel p-12 h-full group hover:bg-[var(--clr-accent-dim)] transition-colors duration-700 shadow-vault cursor-none">
                            <div className="aspect-video mb-10 overflow-hidden rounded-3xl relative">
                                <img
                                    src="https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=1780&auto=format&fit=crop"
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
                                    alt="Cosmetic Design"
                                />
                            </div>
                            <span className="text-meta mb-4 block">SPEC-COSMETIC</span>
                            <h4 className="text-3xl font-bold tracking-tighter mb-4">Artistic Smile Makeovers</h4>
                            <p className="opacity-50 font-light text-sm leading-relaxed mb-8">
                                Veneers and whitening curated for your face shape. High-definition porcelain meets biological architecture.
                            </p>
                            <div className="flex items-center justify-between pt-8 border-t border-white/5">
                                <span className="text-[9px] font-bold uppercase tracking-widest opacity-30">Hand-Layered Grade</span>
                                <ArrowUpRight size={20} className="text-[var(--clr-accent)]" />
                            </div>
                        </div>
                    </div>

                </div>

            </div>

        </section>
    );
};

export default Services;
