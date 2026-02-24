import React from 'react';
import { SEO } from '../components/SEO';
import { FAQS, BUSINESS_NAME } from '../constants';
import { Plus, Minus } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQS.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <>
      <SEO 
        title="Frequently Asked Questions | Mug Printing Help"
        description="Find answers to common questions about our corporate mug printing services, bulk orders, delivery, and quality standards in South Africa."
        schema={faqSchema}
      />

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 text-center">Frequently Asked <span className="text-indigo-900">Questions</span></h1>
          <p className="text-xl text-slate-600 text-center mb-16">
            Everything you need to know about our professional branding services.
          </p>

          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <div key={i} className="border border-slate-200 rounded-2xl overflow-hidden">
                <button 
                  className="w-full p-6 text-left flex justify-between items-center hover:bg-slate-50 transition-colors"
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                >
                  <span className="font-bold text-slate-900 pr-8">{faq.question}</span>
                  {openIndex === i ? <Minus size={20} className="text-indigo-900 shrink-0" /> : <Plus size={20} className="text-indigo-900 shrink-0" />}
                </button>
                {openIndex === i && (
                  <div className="p-6 pt-0 text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50 border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 prose prose-slate">
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Expert Guidance for Your Printing Project</h2>
          <p>
            At {BUSINESS_NAME}, we believe in transparency. Our <strong>FAQ structured schema</strong> is designed to help you find quick answers to technical questions regarding <strong>sublimation mug printing</strong>, <strong>bulk order lead times</strong>, and <strong>nationwide delivery</strong>.
          </p>
          <p>
            If you have a specific question that isn't covered here, especially regarding <strong>wholesale mug printing in Johannesburg</strong> or <strong>custom corporate branding</strong>, please don't hesitate to contact our expert team. We are here to ensure your procurement process is as smooth as possible.
          </p>
        </div>
      </section>
    </>
  );
};

export default FAQ;
