import React from 'react';
import { ArrowLeft, Clock, Shield, Target, Microscope } from 'lucide-react';

interface TreatmentData {
    id: string;
    title: string;
    description: string;
    longDesc: string;
    specs: { label: string; value: string }[];
}

const TreatmentView: React.FC<{ data: TreatmentData; onBack: () => void }> = ({ data, onBack }) => {
    return (
        <section className="min-h-screen bg-[var(--clr-bg)] text-[var(--clr-cream)] pt-32 pb-20 reveal-up">

            {/* Atmosphere Detail */}
            <div className="fixed inset-0 pointer-events-none z-0 opacity-20">
                <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[var(--clr-accent-dim)] blur-[150px] rounded-full" />
            </div>

            <div className="container mx-auto px-6 relative z-10">

                {/* Back Button */}
                <button
                    onClick={onBack}
                    className="flex items-center gap-4 text-xs font-black uppercase tracking-[0.3em] opacity-40 hover:opacity-100 hover:text-[var(--clr-accent)] transition-all mb-20 group"
                >
                    <ArrowLeft size={16} className="group-hover:-translate-x-2 transition-transform" />
                    Back to Portfolio
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">

                    {/* Left: Narrative */}
                    <div className="lg:col-span-12">
                        <span className="text-meta mb-6 block">Clinical Collection // {data.id}</span>
                        <h1 className="text-hero mb-12">
                            {data.title.split(' ').map((word, i) => (
                                i === 1 ? <span key={i} className="italic-serif text-[var(--clr-accent)]/80">{word} </span> : word + ' '
                            ))}
                        </h1>
                    </div>

                    <div className="lg:col-span-7">
                        <p className="text-2xl md:text-3xl font-light leading-relaxed opacity-70 mb-12">
                            {data.longDesc}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="glass-panel p-8 shadow-vault">
                                <div className="flex items-center gap-4 mb-6">
                                    <Clock size={20} className="text-[var(--clr-accent)]" />
                                    <h4 className="font-bold uppercase tracking-widest text-[10px]">Timeline</h4>
                                </div>
                                <p className="text-sm opacity-50">Advanced protocols optimized for minimal clinical hours without compromising biological integrity.</p>
                            </div>
                            <div className="glass-panel p-8 shadow-vault">
                                <div className="flex items-center gap-4 mb-6">
                                    <Shield size={20} className="text-[var(--clr-accent)]" />
                                    <h4 className="font-bold uppercase tracking-widest text-[10px]">Hygiene Standard</h4>
                                </div>
                                <p className="text-sm opacity-50">Every instrument undergoes Class-B sterilization. Spotless environment for high-success surgery.</p>
                            </div>
                        </div>
                    </div>

                    {/* Right: Specs Table (Bento Style) */}
                    <div className="lg:col-span-5">
                        <div className="glass-panel p-10 shadow-vault border-white/5 h-full">
                            <div className="flex items-center justify-between mb-10">
                                <h4 className="text-meta block opacity-40">Technical Specs</h4>
                                <Microscope size={16} className="text-[var(--clr-accent)] opacity-40" />
                            </div>

                            <div className="space-y-8">
                                {data.specs.map((spec, i) => (
                                    <div key={i} className="flex justify-between items-end pb-4 border-b border-white/5 group hover:border-[var(--clr-accent)]/20 transition-all">
                                        <span className="text-[10px] font-bold uppercase tracking-widest opacity-40 group-hover:opacity-100 transition-opacity">{spec.label}</span>
                                        <span className="text-base font-bold text-[var(--clr-accent)]">{spec.value}</span>
                                    </div>
                                ))}
                            </div>

                            <button className="w-full glass-nav-pill bg-[var(--clr-accent)] text-[var(--clr-bg)] mt-16 py-5 text-[10px] font-black uppercase tracking-[0.2em] hover:scale-105 transition-all">
                                Request Consultation Spec
                            </button>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default TreatmentView;
