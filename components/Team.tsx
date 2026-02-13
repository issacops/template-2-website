import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const Team = () => {
    const specialists = [
        {
            name: "Prof. Alan T.",
            role: "Master Ceramicist",
            img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070&auto=format&fit=crop",
            id: "FAC-04"
        },
        {
            name: "Dr. Elena M.",
            role: "Orthodontic Architect",
            img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=1887&auto=format&fit=crop",
            id: "FAC-09"
        },
        {
            name: "Marcus L.",
            role: "Director of Liason",
            img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1887&auto=format&fit=crop",
            id: "FAC-12"
        },
    ];

    return (
        <section className="py-48 bg-[var(--clr-bg)] relative border-t border-white/5 overflow-hidden texture-soul">
            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-32 gap-8">
                    <div className="reveal-up">
                        <span className="text-meta mb-6 block">The Collective</span>
                        <h2 className="text-6xl md:text-9xl font-bold tracking-tighter leading-none">
                            The Specialist <br />
                            <span className="italic-serif text-[var(--clr-accent)]/80">Faculty</span>
                        </h2>
                    </div>
                    <button className="glass-nav-pill px-8 py-3 text-[10px] font-black uppercase tracking-widest text-[var(--clr-accent)] hover:bg-[var(--clr-accent-dim)] transition-all reveal-up">
                        Meet The Studio →
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {specialists.map((pro, i) => (
                        <div key={i} className="glass-panel p-2 group hover:scale-[1.02] transition-all duration-700 reveal-up shadow-vault overflow-hidden" style={{ animationDelay: `${i * 0.15}s` }}>
                            <div className="relative aspect-[4/5] rounded-[2.2rem] overflow-hidden mb-10">
                                <img
                                    src={pro.img}
                                    className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-[1.5s]"
                                    alt={pro.name}
                                />
                                <div className="absolute top-6 right-6 glass-nav-pill px-4 py-2 border-white/10 group-hover:border-[var(--clr-accent)]/30">
                                    <span className="text-[10px] font-black text-[var(--clr-accent)]">{pro.id}</span>
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-[var(--clr-bg)] via-transparent opacity-60" />
                            </div>

                            <div className="px-8 pb-10">
                                <h3 className="text-3xl font-display font-bold mb-3 tracking-tighter">{pro.name}</h3>
                                <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[var(--clr-accent)] opacity-80">{pro.role}</p>

                                <div className="mt-10 flex items-center justify-between pt-8 border-t border-white/5">
                                    <div className="flex gap-1.5">
                                        {[...Array(3)].map((_, j) => (
                                            <div key={j} className={`h-1 rounded-full transition-all duration-700 ${j === 0 ? 'w-8 bg-[var(--clr-accent)]' : 'w-3 bg-white/10 group-hover:bg-white/20'}`} />
                                        ))}
                                    </div>
                                    <ArrowUpRight size={20} className="text-white/20 group-hover:text-[var(--clr-accent)] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Team;
