import React from 'react';
import { ArrowDown } from 'lucide-react';

const Process = () => {
    const steps = [
        {
            title: "The Audience",
            desc: "A private consultation to map your aesthetic desires and biological landscape using 3D bio-analysis.",
            label: "Phase 01"
        },
        {
            title: "The Blueprint",
            desc: "Our architects build a 'Digital Smile Clone' of your transformation, mapping pixels to your unique facial geometry.",
            label: "Phase 02"
        },
        {
            title: "The Trial Smile",
            desc: "Experience a temporary prototype of your new smile, allowing for precise intra-oral verification and feedback.",
            label: "Phase 03"
        },
        {
            title: "The Final Handover",
            desc: "Your hand-layered porcelain restorations are finalized and integrated, marking the reveal of your new confidence.",
            label: "Phase 04"
        }
    ];

    return (
        <section className="py-48 bg-[var(--clr-bg)] relative overflow-hidden texture-soul">

            {/* Ambient Background Detail */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none">
                <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-[var(--clr-accent-dim)] blur-[120px] rounded-full animate-float opacity-30" />
                <div className="absolute bottom-[20%] right-[30%] w-[400px] h-[400px] bg-[var(--clr-spectral)] blur-[100px] rounded-full animate-float opacity-20" style={{ animationDelay: '-5s' }} />
            </div>

            <div className="container mx-auto px-6 relative z-10">

                <div className="mb-40 reveal-up">
                    <span className="text-meta mb-6 block">The Methodology</span>
                    <h2 className="text-6xl md:text-9xl font-bold tracking-tighter leading-[0.8]">
                        The Bespoke <br />
                        <span className="italic-serif text-[var(--clr-accent)]/80">Journey</span>
                    </h2>
                </div>

                <div className="max-w-5xl mx-auto space-y-48">
                    {steps.map((step, i) => (
                        <div key={i} className="flex flex-col md:flex-row gap-16 items-start group reveal-up" style={{ animationDelay: `${i * 0.1}s` }}>

                            <div className="flex-shrink-0 w-32 h-32 rounded-3xl border border-white/5 glass-panel flex flex-col items-center justify-center group-hover:border-[var(--clr-accent)]/40 group-hover:bg-[var(--clr-accent-dim)] transition-all duration-700 shadow-vault">
                                <span className="text-[10px] font-black uppercase tracking-widest text-[var(--clr-accent)] mb-2">{step.label}</span>
                                <div className="h-px w-8 bg-white/10" />
                            </div>

                            <div className="flex-grow pt-4">
                                <h3 className="text-5xl md:text-8xl font-bold tracking-tighter mb-10 group-hover:translate-x-4 transition-transform duration-700">
                                    {step.title}
                                </h3>
                                <p className="text-xl md:text-3xl font-light opacity-40 leading-relaxed max-w-3xl group-hover:opacity-100 transition-opacity duration-700">
                                    {step.desc}
                                </p>
                            </div>

                            {i < steps.length - 1 && (
                                <div className="hidden md:flex absolute left-[64px] mt-48 h-48 w-px bg-gradient-to-b from-[var(--clr-accent)] to-transparent opacity-10" />
                            )}
                        </div>
                    ))}
                </div>

                <div className="mt-40 flex justify-center reveal-up">
                    <div className="flex flex-col items-center gap-6">
                        <span className="text-[9px] font-black uppercase tracking-[0.5em] opacity-30">Continue to The Laboratory</span>
                        <div className="w-px h-24 bg-gradient-to-b from-[var(--clr-accent)] to-transparent" />
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Process;
