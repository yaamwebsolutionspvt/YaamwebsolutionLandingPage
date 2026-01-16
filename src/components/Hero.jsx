import React from 'react';
import { ArrowRight, Star, Code, BarChart, Globe, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import LeadForm from './LeadForm';

const Hero = ({ formId }) => {
    return (
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
            {/* Background Elements */}
            {/* Background Elements */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100/40 via-slate-50/20 to-white -z-20" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-purple-100/30 via-transparent to-transparent -z-20" />
            <div className="absolute top-0 right-0 w-1/2 h-full bg-[url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-[0.03] -z-20" />
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-400 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob -z-10" />
            <div className="absolute top-48 -left-24 w-72 h-72 bg-purple-400 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob animation-delay-2000 -z-10" />

            {/* Floating Icons */}
            <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-32 left-[10%] text-blue-200 opacity-20 hidden lg:block -z-5"
            >
                <Code size={64} />
            </motion.div>
            <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-40 right-[40%] text-indigo-200 opacity-20 hidden lg:block -z-5"
            >
                <BarChart size={80} />
            </motion.div>
            <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                className="absolute bottom-32 left-[20%] text-purple-200 opacity-20 hidden lg:block -z-5"
            >
                <Globe size={72} />
            </motion.div>
            <motion.div
                animate={{ y: [0, 25, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute top-20 right-[10%] text-emerald-200 opacity-20 hidden lg:block -z-5"
            >
                <Shield size={56} />
            </motion.div>

            {/* Content Floating Images */}
            {/* Content Floating Images */}
            <motion.img
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=300&h=200"
                alt="Analytics"
                className="absolute top-24 left-4 md:left-10 w-32 h-20 md:w-48 md:h-32 object-cover rounded-xl shadow-2xl rotate-[-6deg] hover:rotate-0 transition-all duration-300 z-0 opacity-40 md:opacity-80 border-2 md:border-4 border-white/50 block"
            />
            <motion.img
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=300&h=200"
                alt="Coding"
                className="absolute bottom-20 left-4 md:left-20 w-36 h-24 md:w-56 md:h-36 object-cover rounded-xl shadow-2xl rotate-[3deg] hover:rotate-0 transition-all duration-300 z-0 opacity-40 md:opacity-80 border-2 md:border-4 border-white/50 block"
            />
            <motion.img
                animate={{ y: [0, -25, 0] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=300&h=200"
                alt="Team"
                className="absolute top-40 right-4 md:right-[45%] w-28 h-16 md:w-40 md:h-28 object-cover rounded-xl shadow-2xl rotate-[12deg] hover:rotate-0 transition-all duration-300 z-0 opacity-40 md:opacity-80 border-2 md:border-4 border-white/50 block"
            />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">

                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="flex-1 text-center md:text-left"
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-6">
                            <span className="flex h-2 w-2 rounded-full bg-blue-600"></span>
                            Top Rated Web Agency in J&K
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
                            Transform Your Business with <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Digital Excellence</span>
                        </h1>

                        <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-2xl mx-auto md:mx-0">
                            We build high-performance websites, School ERP systems, and SEO strategies that drive growth. Partner with Yaam Web Solutions today.
                        </p>

                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-8 mb-10">
                            <div className="flex -space-x-3">
                                {[1, 2, 3, 4].map((i) => (
                                    <img
                                        key={i}
                                        src={`https://randomuser.me/api/portraits/men/${i * 10}.jpg`}
                                        alt="User"
                                        className="w-10 h-10 rounded-full border-2 border-white"
                                    />
                                ))}
                                <div className="w-10 h-10 rounded-full border-2 border-white bg-blue-100 flex items-center justify-center text-xs font-bold text-blue-600">
                                    +1k
                                </div>
                            </div>

                            <div className="flex flex-col">
                                <div className="flex items-center text-yellow-400">
                                    {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={16} fill="currentColor" />)}
                                </div>
                                <span className="text-sm font-medium text-slate-600">Trusted by 100+ Businesses</span>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                            <a href="#services" className="md:hidden flex items-center justify-center gap-2 px-8 py-3 bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 font-semibold rounded-full transition-all">
                                Explore Services
                            </a>
                        </div>
                    </motion.div>

                    {/* Form / Visual */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex-1 w-full max-w-md md:max-w-full"
                    >
                        <div className="relative">
                            {/* Decorative elements behind form */}
                            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-30"></div>
                            <LeadForm formId={formId} className="relative z-10" />
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
