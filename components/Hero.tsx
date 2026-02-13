import React from 'react';
import { ArrowUpRight, Play, Waves } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative min-h-screen w-full overflow-hidden bg-[var(--clr-bg)] text-[var(--clr-cream)] flex flex-col pt-12">

            {/* Background Atmosphere */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2070&auto=format&fit=crop"
                    alt="Glaze Studio Pune"
                    className="w-full h-full object-cover opacity-25 grayscale contrast-125"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[var(--clr-bg)] via-transparent to-[var(--clr-bg)]" />
                <div className="absolute inset-0 spectral-glow opacity-30 mix-blend-color" />
            </div>

            {/* Floating Navigation Pill */}
            <nav className="relative z-50 container mx-auto px-6 flex justify-between items-center h-20">
                <div className="text-2xl font-black tracking-tighter group cursor-none">
                    GLAZE<span className="text-[var(--clr-accent)]">.</span>
                </div>

                <div className="hidden md:flex glass-nav-pill items-center gap-10 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--clr-cream)]/50">
                    <a href="#services" className="text-[var(--clr-cream)] hover:text-[var(--clr-accent)] transition-all underline-offset-4 hover:underline">Treatments</a>
                    <a href="#process" className="hover:text-[var(--clr-accent)] transition-all underline-offset-4 hover:underline">The Journey</a>
                    <a href="#doctor" className="hover:text-[var(--clr-accent)] transition-all underline-offset-4 hover:underline">The Doctor</a>
                    <a href="#contact" className="hover:text-[var(--clr-accent)] transition-all underline-offset-4 hover:underline">Hadapsar Studio</a>
                </div>

                <button className="glass-nav-pill bg-[var(--clr-cream)] text-[var(--clr-bg)] border-none px-8 py-3 text-[10px] font-black uppercase tracking-widest hover:bg-[var(--clr-accent)] transition-all">
                    Book Consultation
                </button>
            </nav>

            {/* Main Narrative Content */}
            <div className="relative z-10 container mx-auto px-6 flex-grow flex flex-col justify-end pb-12 md:pb-24">

                <div className="grid grid-cols-1 xl:grid-cols-12 gap-16 items-end">

                    {/* Left: The Architectural Headline */}
                    <div className="xl:col-span-8">
                        <div className="flex items-center gap-6 mb-10 reveal-up">
                            <div className="glass-nav-pill px-4 py-2 flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-[var(--clr-accent)] animate-pulse" />
                                <span className="text-[9px] font-black uppercase tracking-widest">Hadapsar, Pune / Open Today</span>
                            </div>
                            <div className="h-px w-24 bg-[var(--clr-glass-border)] hidden md:block" />
                            <div className="text-[var(--clr-accent)] font-bold text-xs tracking-widest uppercase">Speciality Dental & Implant Centre</div>
                        </div>

                        <h1 className="text-hero reveal-up mb-12" style={{ animationDelay: '0.1s' }}>
                            The Signature <br />
                            <span className="italic-serif text-[var(--clr-accent)]/90">Of</span> Your Smile
                        </h1>

                        <div className="flex flex-col md:flex-row gap-12 items-start md:items-center reveal-up" style={{ animationDelay: '0.2s' }}>
                            <div className="w-24 h-24 rounded-full border border-[var(--clr-glass-border)] flex items-center justify-center group cursor-none hover:bg-[var(--clr-accent)] hover:border-[var(--clr-accent)] transition-all duration-700">
                                <Play size={24} className="text-[var(--clr-cream)] group-hover:text-[var(--clr-bg)] fill-current" />
                            </div>
                            <p className="max-w-md text-lg font-light leading-relaxed opacity-60">
                                Curating high-precision <span className="text-[var(--clr-cream)] font-medium">Dental Implants</span> and <span className="text-[var(--clr-cream)] font-medium">Smile Makeovers</span> through a philosophy of patient education and hygiene obsession.
                            </p>
                        </div>
                    </div>

                    {/* Right: The Director Spec Card */}
                    <div className="xl:col-span-4 flex justify-end">
                        <div className="glass-panel p-10 shadow-vault reveal-up w-full border-t border-l border-white/5" style={{ animationDelay: '0.4s' }}>
                            <div className="flex items-center gap-5 mb-10">
                                <div className="relative">
                                    <img
                                        src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070&auto=format&fit=crop"
                                        className="w-16 h-16 rounded-full object-cover grayscale brightness-125"
                                        alt="Dr. Ashish Rajiv Gadekar"
                                    />
                                    <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[var(--clr-bg)] border border-[var(--clr-glass-border)] flex items-center justify-center">
                                        <Waves size={12} className="text-[var(--clr-accent)]" />
                                    </div>
                                </div>
                                <div>
                                    <h4 className="font-bold text-base tracking-tight">Dr. Ashish Gadekar</h4>
                                    <p className="text-[10px] text-[var(--clr-accent)] uppercase tracking-[0.2em] font-black">BDS, Implantologist</p>
                                </div>
                            </div>

                            <h3 className="text-3xl font-display leading-[0.9] mb-10 tracking-tighter">
                                Expert Care. <br />
                                <span className="italic-serif text-white/50">Gentle</span> Touch.
                            </h3>

                            <div className="flex items-center justify-between pt-8 border-t border-[var(--clr-glass-border)]">
                                <div className="space-y-1">
                                    <span className="text-[9px] text-[var(--clr-cream)]/30 font-bold uppercase tracking-widest block">Sunday Hours</span>
                                    <span className="text-xs font-bold text-[var(--clr-accent)]">10 AM - 10 PM</span>
                                </div>
                                <button className="glass-nav-pill px-6 py-3 bg-[var(--clr-accent)] text-[var(--clr-bg)] border-none text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all">
                                    Book Now
                                </button>
                            </div>
                        </div>
                    </div>

                </div>

            </div>

            {/* Subtle Scroll Spec */}
            <div className="absolute bottom-8 right-8 flex items-center gap-4 reveal-up" style={{ animationDelay: '0.6s' }}>
                <span className="text-[9px] font-bold uppercase tracking-[0.3em] opacity-30">SCROLL TO ANALYZE DESIGN</span>
                <div className="w-12 h-px bg-[var(--clr-glass-border)]" />
            </div>

        </section>
    );
};

export default Hero;