import React from 'react';
import { Helmet } from 'react-helmet-async';
import { BUSINESS_NAME, ADDRESS } from '../constants';

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  schema?: any;
}

export const SEO: React.FC<SEOProps> = ({ title, description, canonical, schema }) => {
  const fullTitle = `${title} | ${BUSINESS_NAME}`;
  
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": BUSINESS_NAME,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": ADDRESS,
      "addressLocality": "Sandton",
      "addressRegion": "Gauteng",
      "postalCode": "2196",
      "addressCountry": "ZA"
    },
    "url": window.location.origin,
    "telephone": "+27111234567",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "08:00",
        "closes": "17:00"
      }
    ]
  };

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {canonical && <link rel="canonical" href={canonical} />}
      <script type="application/ld+json">
        {JSON.stringify(schema || localBusinessSchema)}
      </script>
    </Helmet>
  );
};
