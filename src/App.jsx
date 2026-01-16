import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Products from './components/Products';
import Footer from './components/Footer';
import SEO from './components/SEO';
import ContactModal from './components/ContactModal';

// REPLACE THIS WITH YOUR ACTUAL FORMSPREE FORM ID
const FORMSPREE_FORM_ID = "YOUR_FORM_ID_HERE";

function App() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 flex flex-col">
            <SEO />
            <Header onOpenContact={openModal} />
            <main className="flex-grow">
                <Hero formId={FORMSPREE_FORM_ID} />
                <Products onOpenContact={openModal} />
                <Services />
            </main>
            <Footer />
            <ContactModal
                isOpen={isModalOpen}
                onClose={closeModal}
                formId={FORMSPREE_FORM_ID}
            />
        </div>
    );
}

export default App;
