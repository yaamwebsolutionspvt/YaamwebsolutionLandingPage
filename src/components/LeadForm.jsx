import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const LeadForm = ({ className }) => {
    const [formState, setFormState] = useState('idle'); // idle, submitting, success, error

    const handleSubmit = (e) => {
        e.preventDefault();
        setFormState('submitting');
        // Simulate API call
        setTimeout(() => {
            setFormState('success');
        }, 5000);
    };

    if (formState === 'success') {
        return (
            <div className={`bg-white p-8 rounded-2xl shadow-xl text-center ${className}`}>
                <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex flex-col items-center justify-center space-y-4"
                >
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                        <CheckCircle size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800">Request Sent!</h3>
                    <p className="text-slate-600">We'll contact you shortly to discuss your project.</p>
                </motion.div>
            </div>
        );
    }

    return (
        <form
            onSubmit={handleSubmit}
            className={`bg-white p-6 md:p-8 rounded-2xl shadow-xl border border-slate-100 ${className}`}
        >
            <h3 className="text-xl font-bold mb-2 text-slate-800">Get a Free Consultation</h3>
            <p className="text-sm text-slate-500 mb-6">Boost your business with our web solutions today.</p>

            <div className="space-y-4">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                    <input
                        id="name"
                        type="text"
                        required
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                        placeholder="John Doe"
                    />
                </div>

                <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                    <input
                        id="phone"
                        type="tel"
                        required
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                        placeholder="+91 98765 43210"
                    />
                </div>

                <div>
                    <label htmlFor="service" className="block text-sm font-medium text-slate-700 mb-1">Service Interest</label>
                    <select
                        id="service"
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all bg-white"
                    >
                        <option value="web-design">Web Design & Development</option>
                        <option value="school-erp">School ERP System</option>
                        <option value="seo">SEO & Digital Marketing</option>
                        <option value="other">Other</option>
                    </select>
                </div>

                <button
                    type="submit"
                    disabled={formState === 'submitting'}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all transform active:scale-95 disabled:opacity-70"
                >
                    {formState === 'submitting' ? (
                        'Sending...'
                    ) : (
                        <>
                            <span>Get Started</span>
                            <Send size={18} />
                        </>
                    )}
                </button>

                <p className="text-xs text-center text-slate-400 mt-4">
                    No spam, promised. Your data is secure.
                </p>
            </div>
        </form>
    );
};

export default LeadForm;
