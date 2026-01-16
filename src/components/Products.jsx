import React from 'react';
import { GraduationCap, Stethoscope, Plane, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const products = [
    {
        id: 'eduyaam',
        title: 'EduYaam',
        subtitle: 'Educational ERP',
        description: 'Transform your educational institution with our comprehensive management system. Streamline admissions, attendance, fees, and examinations.',
        icon: GraduationCap,
        color: 'from-blue-500 to-indigo-600',
        lightColor: 'bg-blue-50 text-blue-600',
        features: ['Student Lifecycle Management', 'Smart Attendance', 'Fee Automation', 'E-Learning Integration']
    },
    {
        id: 'mediyaam',
        title: 'MediYaam',
        subtitle: 'Medical ERP',
        description: 'Next-generation hospital and clinic management solution. Optimize patient care, appointments, billing, and pharmacy operations.',
        icon: Stethoscope,
        color: 'from-emerald-400 to-teal-600',
        lightColor: 'bg-teal-50 text-teal-600',
        features: ['Patient Records (EMR)', 'Appointment Scheduling', 'Pharmacy & Inventory', 'Lab Management']
    },
    {
        id: 'traviyaam',
        title: 'TraviYaam',
        subtitle: 'Travel ERP',
        description: 'The ultimate tool for travel agencies. Manage bookings, itineraries, customers, and payments in one unified platform.',
        icon: Plane,
        color: 'from-orange-400 to-pink-600',
        lightColor: 'bg-orange-50 text-orange-600',
        features: ['Itinerary Builder', 'Booking Engine', 'Customer CRM', 'Financial Reports']
    }
];

const Products = ({ onOpenContact }) => {
    return (
        <section id="solutions" className="py-24 bg-white relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50 -z-10" />
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-purple-50 rounded-full blur-3xl opacity-50 -z-10" />

            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <span className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-3 block">Our Flagship Products</span>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
                        Specialized ERP Solutions for <span className="text-blue-600">Growth</span>
                    </h2>
                    <p className="text-lg text-slate-600">
                        Purpose-built platforms designed to streamline operations and boost productivity across varying industries.
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
                    {products.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative flex flex-col h-full bg-white rounded-3xl border border-slate-100 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
                        >
                            {/* Card Header with Gradient */}
                            <div className={`h-2 bg-gradient-to-r ${product.color}`} />

                            <div className="p-8 flex-grow flex flex-col">
                                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${product.lightColor} group-hover:scale-110 transition-transform duration-300`}>
                                    <product.icon size={32} />
                                </div>

                                <div className="mb-2">
                                    <span className={`text-xs font-bold uppercase tracking-wider bg-clip-text text-transparent bg-gradient-to-r ${product.color}`}>
                                        {product.subtitle}
                                    </span>
                                </div>

                                <h3 className="text-2xl font-bold text-slate-900 mb-4">{product.title}</h3>

                                <p className="text-slate-600 mb-8 leading-relaxed">
                                    {product.description}
                                </p>

                                <div className="mt-auto space-y-3 mb-8">
                                    {product.features.map((feature, idx) => (
                                        <div key={idx} className="flex items-center gap-3 text-sm font-medium text-slate-700">
                                            <CheckCircle2 size={16} className="text-green-500 flex-shrink-0" />
                                            {feature}
                                        </div>
                                    ))}
                                </div>

                                <button
                                    onClick={onOpenContact}
                                    className={`w-full py-3 px-6 rounded-xl font-bold text-white bg-gradient-to-r ${product.color} shadow-md opacity-90 hover:opacity-100 hover:shadow-lg transition-all flex items-center justify-center gap-2 group-hover:gap-3`}
                                >
                                    Request Demo <ArrowRight size={18} />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Products;
