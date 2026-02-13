import React from 'react';
import { Microscope, Activity, Scan, Waves } from 'lucide-react';

const Tech = () => {
    const innovations = [
        {
            title: "3shape TRIOS 5",
            icon: Scan,
            desc: "Intelligent orthodontic scanning at 0.05mm precision level.",
            ref: "SPEC_011 / OPTIC",
            img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1780&auto=format&fit=crop"
        },
        {
            title: "AI Morphometry",
            icon: Microscope,
            desc: "Neural smile mapping that accounts for muscular dynamics.",
            ref: "SPEC_042 / NEURAL",
            img: "https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=1780&auto=format&fit=crop"
        },
        {
            title: "Bio-Materials Lab",
            icon: Waves,
            desc: "Proprietary ceramic layering for natural light refraction.",
            ref: "SPEC_089 / SYNTH",
            img: "https://images.unsplash.com/photo-1532187875605-7fe359543341?q=80&w=1780&auto=format&fit=crop"
        }
    ];

    return (
        <section className="py-48 bg-[var(--clr-bg)] relative overflow-hidden texture-soul">

            {/* Background Grid Accent */}
            <div className="absolute inset-0 opacity-[0.02]" style={{
                backgroundImage: 'radial-gradient(var(--clr-accent) 1px, transparent 1px)',
                backgroundSize: '40px 40px'
            }} />

            <div className="container mx-auto px-6 relative z-10">

                <div className="mb-32 reveal-up border-l border-white/5 pl-12 flex flex-col md:flex-row justify-between items-end">
                    <div>
                        <span className="text-meta mb-4 block">The Laboratory</span>
                        <h2 className="text-6xl md:text-9xl font-bold tracking-tighter leading-[0.8]">
                            Precision <br />
                            <span className="italic-serif text-[var(--clr-cream)]/40">Hardware</span>
                        </h2>
                    </div>
                    <div className="max-w-sm mt-12 md:mt-0">
                        <p className="text-sm font-light opacity-50 leading-relaxed uppercase tracking-wider">
                            We deploy a proprietary stack of digital aesthetics and biological engineering to ensure perfection at the molecular level.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {innovations.map((item, i) => (
                        <div key={i} className="glass-panel p-2 shadow-vault group hover:border-[var(--clr-accent)]/40 transition-all duration-700 reveal-up overflow-hidden" style={{ animationDelay: `${i * 0.2}s` }}>

                            <div className="aspect-[4/3] relative overflow-hidden rounded-[2.2rem]">
                                <img
                                    src={item.img}
                                    className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000"
                                    alt={item.title}
                                />
                                <div className="absolute top-6 left-6 w-12 h-12 rounded-full glass-nav-pill p-0 flex items-center justify-center text-[var(--clr-accent)]">
                                    <item.icon size={20} strokeWidth={1} />
                                </div>
                            </div>

                            <div className="p-8 pb-4">
                                <h3 className="text-2xl font-bold mb-4 tracking-tighter">{item.title}</h3>
                                <p className="text-sm opacity-50 mb-10 min-h-[40px] leading-relaxed">{item.desc}</p>

                                <div className="flex items-center justify-between pt-6 border-t border-white/5 text-[9px] font-black uppercase tracking-widest text-[var(--clr-cream)]/30">
                                    <span>{item.ref}</span>
                                    <span className="text-[var(--clr-accent)] group-hover:translate-x-2 transition-transform">Live Spec →</span>
                                </div>
                            </div>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Tech;
