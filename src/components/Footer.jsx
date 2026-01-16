import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Brand Info */}
                    <div>
                        <div className="text-2xl font-bold text-white mb-6">
                            Yaam Web Solutions
                        </div>
                        <p className="mb-6 text-slate-400">
                            Premier web design and development agency in Jammu and Kashmir. We build digital success stories.
                        </p>
                        <div className="flex space-x-4">
                            <a href="https://www.facebook.com/people/Yaam-Web-Solutions/61577392363273/" className="hover:text-blue-500 transition-colors"><Facebook size={20} /></a>
                            <a href="https://x.com/Yaam_Web" className="hover:text-blue-400 transition-colors"><Twitter size={20} /></a>
                            <a href="https://www.instagram.com/yaam_web_solutions/" className="hover:text-pink-500 transition-colors"><Instagram size={20} /></a>
                            <a href="https://www.linkedin.com/company/yaam-web-solutions/" className="hover:text-blue-600 transition-colors"><Linkedin size={20} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-6">Quick Links</h4>
                        <ul className="space-y-4">
                            <li><a href="#services" className="hover:text-blue-500 transition-colors">Services</a></li>
                            <li><a href="#solutions" className="hover:text-blue-500 transition-colors">School ERP</a></li>
                            <li><a href="#about" className="hover:text-blue-500 transition-colors">About Us</a></li>
                            <li><a href="#contact" className="hover:text-blue-500 transition-colors">Contact</a></li>
                            <li><a href="/privacy" className="hover:text-blue-500 transition-colors">Privacy Policy</a></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-6">Contact Us</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin size={20} className="text-blue-500 shrink-0 mt-1" />
                                <span>Top Floor, Cynosure Tech, near SUMOSTAND, Bijbehara, J&K 192124</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={20} className="text-blue-500 shrink-0" />
                                <a href="tel:+916006222304" className="hover:text-white transition-colors">+91-6006222304</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={20} className="text-blue-500 shrink-0" />
                                <a href="mailto:info@yaamwebsolutions.com" className="hover:text-white transition-colors">info@yaamwebsolutions.com</a>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter / Map Placeholder */}
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-6">Locate Us</h4>
                        <div className="bg-slate-800 rounded-lg h-40 flex items-center justify-center border border-slate-700">
                            <span className="text-sm text-slate-500">Google Map Integration</span>
                        </div>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
                    <p>&copy; {new Date().getFullYear()} Yaam Web Solutions. All rights reserved.</p>
                    <p className="flex items-center gap-1 mt-4 md:mt-0">
                        Made with <Heart size={14} className="text-red-500 fill-red-500" /> by <a target='_blank' rel="noopener noreferrer" href="https://yaamwebsolutions.com/" className="hover:text-white transition-colors">Yaam Web Solutions</a>
                    </p>    
                </div>
            </div>
        </footer>
    );
};

export default Footer;
