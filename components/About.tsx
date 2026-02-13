import React from 'react';
import { Play, Quote, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const About: React.FC = () => {
    return (
        <div className="w-full bg-[#F8F9FD] py-20 px-4 md:px-8 relative z-10">
            <div className="max-w-[1600px] mx-auto bg-bespoke-petrol rounded-[2.5rem] md:rounded-[3.5rem] p-8 md:p-24 relative overflow-hidden text-white shadow-2xl isolate">

                {/* Texture */}
                <div className="absolute inset-0 bg-noise opacity-[0.1] mix-blend-overlay pointer-events-none"></div>

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

                    {/* Text Side */}
                    <div className="order-2 lg:order-1">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="inline-flex items-center gap-3 mb-12 border border-white/10 px-5 py-2.5 rounded-full bg-white/5 backdrop-blur-md">
                                <div className="w-1.5 h-1.5 rounded-full bg-bespoke-gold animate-pulse"></div>
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/90">Our Philosophy</span>
                            </div>

                            <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif leading-[0.9] mb-12 tracking-tight">
                                Science in <br />
                                <span className="italic text-bespoke-gold">Service</span> of Art.
                            </h2>

                            <p className="text-lg md:text-xl text-white/60 leading-relaxed font-light max-w-xl mb-16">
                                We believe that the most beautiful smiles are those that look effortlessly natural. Our team combines clinical excellence with an artist's eye to craft results that enhance your unique features.
                            </p>

                            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
                                <button className="w-full md:w-auto bg-white text-bespoke-petrol px-10 py-5 rounded-full text-xs font-black uppercase tracking-widest hover:bg-bespoke-gold hover:text-white transition-all shadow-glow hover:shadow-lg hover:-translate-y-1">
                                    Meet The Team
                                </button>

                                <div className="flex items-center gap-4">
                                    <div className="flex -space-x-4">
                                        {[1, 2, 3].map(i => (
                                            <div key={i} className="w-12 h-12 rounded-full border-2 border-bespoke-petrol overflow-hidden bg-gray-600 relative z-0 hover:z-10 transition-all hover:scale-110">
                                                <img src={`https://i.pravatar.cc/100?img=${i + 10}`} className="w-full h-full object-cover" />
                                            </div>
                                        ))}
                                    </div>
                                    <div className="text-[10px] font-black uppercase tracking-widest text-white/40">
                                        <span className="block text-white">World Class</span>
                                        Specialists
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Video/Image Side - Parallax Container */}
                    <div className="order-1 lg:order-2 relative h-[500px] md:h-[700px] w-full rounded-[2.5rem] overflow-hidden group border border-white/10 isolate">
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            className="w-full h-full"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1200"
                                className="w-full h-full object-cover opacity-80"
                            />
                        </motion.div>

                        <div className="absolute inset-0 bg-gradient-to-t from-bespoke-petrol via-transparent to-transparent opacity-80" />

                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 group cursor-pointer">
                            <div className="relative">
                                <div className="absolute inset-0 bg-white/20 rounded-full animate-ping opacity-20"></div>
                                <button className="w-24 h-24 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform text-white shadow-2xl relative z-10">
                                    <Play fill="currentColor" size={28} className="ml-1" />
                                </button>
                            </div>
                        </div>

                        <div className="absolute bottom-10 left-8 md:left-12 right-8 md:right-12 bg-white/10 backdrop-blur-xl p-8 rounded-[2rem] border border-white/10">
                            <Quote className="text-bespoke-gold mb-4" size={24} />
                            <p className="font-serif italic text-lg md:text-2xl leading-tight text-white/90">
                                "The level of detail and care here is unlike anything I've experienced in healthcare."
                            </p>
                            <div className="flex justify-between items-end mt-6">
                                <span className="text-[10px] font-black uppercase tracking-widest text-white/50">Sarah J. - Patient</span>
                                <div className="flex gap-1">
                                    {[1, 2, 3, 4, 5].map(i => <div key={i} className="w-1 h-1 rounded-full bg-bespoke-gold"></div>)}
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};