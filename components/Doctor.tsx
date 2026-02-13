import React from 'react';

const Doctor = () => {
    return (
        <section id="doctor" className="py-48 bg-[var(--clr-bg)] relative overflow-hidden texture-soul">
            <div className="container mx-auto px-6 relative z-10">

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-center">

                    {/* Left: The Visual Fragment */}
                    <div className="lg:col-span-5 reveal-up">
                        <div className="relative group cursor-none">
                            <div className="aspect-[4/5] rounded-[3.5rem] overflow-hidden glass-panel p-2 shadow-vault border-white/5 group-hover:border-[var(--clr-accent)]/20 transition-all duration-[1s]">
                                <img
                                    src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070&auto=format&fit=crop"
                                    className="w-full h-full object-cover grayscale brightness-110 contrast-125 transition-all duration-[2s] group-hover:grayscale-0 group-hover:scale-105"
                                    alt="Dr. Ashish Rajiv Gadekar"
                                />
                            </div>

                            {/* Floating Identity Spec */}
                            <div className="absolute top-12 -right-8 glass-nav-pill px-6 py-3 border-[var(--clr-accent)]/20 shadow-vault">
                                <span className="text-[10px] font-black text-[var(--clr-accent)] tracking-widest">DR. ASHISH GADEKAR // BDS</span>
                            </div>
                        </div>
                    </div>

                    {/* Right: The Clinical Narrative */}
                    <div className="lg:col-span-7 space-y-16 reveal-up" style={{ animationDelay: '0.2s' }}>
                        <div>
                            <span className="text-meta mb-6 block">Our Founder</span>
                            <h2 className="text-6xl md:text-9xl font-bold tracking-tighter leading-[0.8] mb-12">
                                Conservative <br />
                                <span className="italic-serif text-[var(--clr-accent)]/80">Dentistry</span>
                            </h2>
                        </div>

                        <div className="space-y-10 max-w-2xl text-xl md:text-2xl font-light opacity-50 leading-relaxed">
                            <p>
                                "My mission is simple: to <span className="text-[var(--clr-cream)] font-medium">save the natural tooth</span> whenever biological possible. We use advanced technology to be conservative, not aggressive."
                            </p>
                            <p>
                                Dr. Ashish Rajiv Gadekar is known for his <span className="text-[var(--clr-accent)] font-medium italic-serif">explanatory approach</span>. He believes an informed patient is a confident patient, taking the time to decode every procedure for you.
                            </p>
                        </div>

                        <div className="grid grid-cols-3 gap-12 pt-12 border-t border-white/5">
                            <div>
                                <h4 className="text-[var(--clr-accent)] text-[10px] font-black uppercase tracking-widest mb-3">Implantology</h4>
                                <p className="text-sm font-bold opacity-60">Certified Expert</p>
                            </div>
                            <div>
                                <h4 className="text-[var(--clr-accent)] text-[10px] font-black uppercase tracking-widest mb-3">Focus</h4>
                                <p className="text-sm font-bold opacity-60">Pain-Free RCT</p>
                            </div>
                            <div>
                                <h4 className="text-[var(--clr-accent)] text-[10px] font-black uppercase tracking-widest mb-3">Standard</h4>
                                <p className="text-sm font-bold opacity-60">Spotless Hygiene</p>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default Doctor;
