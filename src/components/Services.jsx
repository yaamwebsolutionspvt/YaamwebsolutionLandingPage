import React from 'react';
import { Monitor, Server, TrendingUp, Search, Smartphone, Globe } from 'lucide-react';
import ServiceCard from './ServiceCard';

const services = [
    {
        title: 'Web Design & Development',
        description: 'Custom, responsive websites built with modern technologies. We create digital experiences that convert visitors into customers.',
        icon: Monitor,
    },
    {
        title: 'School ERP Systems',
        description: 'Comprehensive management software for educational institutions. Streamline attendance, fees, exams, and more.',
        icon: Server,
    },
    {
        title: 'SEO & Digital Marketing',
        description: 'Boost your online visibility and rank higher on Google. Our data-driven strategies drive organic traffic to your business.',
        icon: TrendingUp,
    },
    {
        title: 'E-Commerce Solutions',
        description: 'Scalable online stores with secure payment gateways. Start selling your products to a global audience.',
        icon: Globe, // Changed from ShoppingBag to Globe for variety, or keep standard
    },
    {
        title: 'App Development',
        description: 'Native and hybrid mobile applications for iOS and Android. Engage your customers on their favorite devices.',
        icon: Smartphone,
    },
    {
        title: 'Local SEO',
        description: 'Dominate your local market in Jammu & Kashmir. We help customers in your area find you first.',
        icon: Search,
    },
];

const Services = () => {
    return (
        <section id="services" className="py-20 bg-slate-50">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="text-blue-600 font-semibold tracking-wide uppercase text-sm">Our Expertise</span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-2 mb-4">
                        Comprehensive Digital Solutions
                    </h2>
                    <p className="text-slate-600 text-lg">
                        From custom websites to complex ERP systems, we deliver technology that empowers your business to grow.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <ServiceCard
                            key={index}
                            {...service}
                            number={index + 1}
                            delay={index * 0.1}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
