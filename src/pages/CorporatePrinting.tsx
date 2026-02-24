import React from 'react';
import { SEO } from '../components/SEO';
import { CheckCircle2, Building, Award, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

const CorporatePrinting = () => {
  return (
    <>
      <SEO
        title="Corporate Mug Printing | Branded Executive Mugs"
        description="Professional corporate mug printing for South African businesses. High-quality logo branding, executive gifting, and office mug supply."
      />

      <section className="py-20 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1">
              <span className="text-indigo-900 font-bold uppercase tracking-widest text-sm mb-4 block">B2B Solutions</span>
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Premium <span className="text-indigo-900">Corporate</span> Mug Printing</h1>
              <p className="text-xl text-slate-600 leading-relaxed mb-8">
                Elevate your professional environment with branded mugs that reflect your company's excellence. We specialize in high-end branding for executive teams and office staff.
              </p>
              <Link to="/request-quote" className="bg-indigo-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-indigo-950 transition-all shadow-lg inline-block">
                Start Your Corporate Order
              </Link>
            </div>
            <div className="flex-1">
              <img src="/assets/images/corporate-mugs.png" alt="Premium Corporate Branded Mugs" className="rounded-2xl shadow-xl" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 text-indigo-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <Building size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">Office Essentials</h3>
              <p className="text-slate-600 text-sm">Consistent branding for your staff kitchen and meeting rooms. Durable and professional.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 text-indigo-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">Executive Gifting</h3>
              <p className="text-slate-600 text-sm">Premium bone china and matte finish options for high-value client tokens and rewards.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 text-indigo-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <Briefcase size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">Event Branding</h3>
              <p className="text-slate-600 text-sm">Branded mugs for conferences, seminars, and corporate launches with fast turnaround.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 prose prose-slate lg:prose-lg">
          <h2 className="text-3xl font-bold text-slate-900 mb-8">The Importance of Quality Corporate Branded Mugs</h2>
          <p>
            In the world of B2B, every detail matters. When a client visits your office or an employee starts their day, the quality of the items they interact with reflects on your brand. Our <strong>corporate mug printing</strong> service is designed to provide that subtle yet powerful professional touch.
          </p>
          <p>
            We don't just print logos; we ensure brand continuity. Our team works closely with your brand guidelines to ensure that colour reproduction is accurate and that the placement of your logo is perfect every time. This attention to detail is why we are the trusted partner for many of South Africa's leading financial, legal, and industrial firms.
          </p>
          <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Why Choose Our Corporate Range?</h3>
          <ul className="list-none p-0 space-y-4">
            {[
              "Premium grade AA ceramic blanks for a flawless finish",
              "High-definition sublimation for sharp text and vibrant logos",
              "Dishwasher safe coatings for long-term office use",
              "Dedicated account management for large corporate clients"
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 m-0">
                <CheckCircle2 className="text-indigo-600 mt-1 shrink-0" size={20} />
                <span className="font-medium text-slate-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
};

export default CorporatePrinting;
