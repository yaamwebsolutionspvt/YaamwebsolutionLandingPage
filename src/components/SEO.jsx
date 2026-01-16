import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = () => {
    const schemaData = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "Yaam Web Solutions",
        "image": "https://yaamwebsolutions.com/yamLogo.png",
        "url": "https://yaamwebsolutions.com",
        "telephone": "+916006222304",
        "priceRange": "₹₹-₹₹₹",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "Top Floor, Cynosure Tech Near SUMOSTAND, opp. Srinagar - Kanyakumari Highway, Pamposh Mohalla",
            "addressLocality": "Bijbehara",
            "addressRegion": "Jammu and Kashmir",
            "postalCode": "192124",
            "addressCountry": "IN"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": 33.787784,
            "longitude": 75.0999446
        },
        "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday"
            ],
            "opens": "09:00",
            "closes": "18:00"
        },
        "sameAs": [
            "https://www.facebook.com/people/Yaam-Web-Solutions/61577392363273/",
            "https://in.linkedin.com/company/yaam-web-solutions",
            "https://www.instagram.com/yaam_web_solutions/",
            "https://x.com/Yaam_Web"
        ]
    };

    return (
        <Helmet>
            <title>Yaam Web Solutions | Best Web Design & SEO Agency in J&K</title>
            <meta name="description" content="Premier web design and development agency in Jammu and Kashmir offering custom websites, SEO services, School ERP solutions, and digital marketing." />
            <meta name="keywords" content="web design Jammu Kashmir, website development, SEO services, School ERP system, digital marketing agency" />
            <meta name="robots" content="index, follow" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <meta charset="UTF-8" />

            {/* Open Graph */}
            <meta property="og:type" content="website" />
            <meta property="og:url" content="https://yaamwebsolutions.com/" />
            <meta property="og:title" content="Yaam Web Solutions | Web Design, SEO & ERP Solutions" />
            <meta property="og:description" content="Premier web design and development agency in Jammu and Kashmir. Get custom websites and School ERP solutions." />
            <meta property="og:image" content="https://yaamwebsolutions.com/yamLogo.png" />

            {/* Twitter */}
            <meta property="twitter:card" content="summary_large_image" />
            <meta property="twitter:title" content="Yaam Web Solutions | Web Design & Development" />
            <meta property="twitter:description" content="Transform your business with J&K's leading web agency." />
            <meta property="twitter:image" content="https://yaamwebsolutions.com/yamLogo.png" />

            {/* Schema.org */}
            <script type="application/ld+json">
                {JSON.stringify(schemaData)}
            </script>
        </Helmet>
    );
};

export default SEO;
