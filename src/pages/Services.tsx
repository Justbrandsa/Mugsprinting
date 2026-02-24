import React from 'react';
import { SEO } from '../components/SEO';
import { CheckCircle2, Coffee, Printer, Package, Clock, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  return (
    <>
      <SEO
        title="Mug Printing Services | Sublimation & Branding Methods"
        description="Explore our professional mug printing services. We offer sublimation, logo printing, and full-colour branding for corporate mugs in South Africa."
      />

      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our <span className="text-indigo-400">Printing Services</span></h1>
          <p className="text-xl text-slate-400 max-w-2xl">
            Industrial-grade branding solutions for corporate gifting, promotional events, and wholesale supply.
          </p>
        </div>
      </section>

      {/* Printing Process */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative order-2 lg:order-1">
            <img src="/assets/images/sublimation-process.png" alt="Sublimation Printing Process" className="rounded-2xl shadow-xl" referrerPolicy="no-referrer" />
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl font-bold text-slate-900 mb-8">The Sublimation Printing Process</h2>
            <p className="text-slate-600 mb-6 leading-relaxed">
              We utilize advanced <strong>sublimation mug printing</strong> technology. This process involves turning specialized inks into a gas under high heat and pressure, which then bonds directly with the ceramic coating of the mug.
            </p>
            <div className="space-y-4 mb-8">
              {[
                "Vibrant, photographic quality results",
                "100% Dishwasher and Microwave safe",
                "Permanent bond - no peeling or cracking",
                "Superior colour accuracy for corporate logos"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                  <CheckCircle2 className="text-emerald-600" size={20} /> {item}
                </div>
              ))}
            </div>
            <Link to="/request-quote" className="inline-block bg-indigo-900 text-white px-8 py-3 rounded-lg font-bold hover:bg-indigo-950 transition-all">
              Request a Sample
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
              <Printer className="text-indigo-900 mb-4" size={32} />
              <h4 className="font-bold mb-2">HD Printing</h4>
              <p className="text-xs text-slate-500">High-resolution output for complex branding.</p>
            </div>
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
              <Shield className="text-indigo-900 mb-4" size={32} />
              <h4 className="font-bold mb-2">Durability</h4>
              <p className="text-xs text-slate-500">Tested for 1000+ dishwasher cycles.</p>
            </div>
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
              <Clock className="text-indigo-900 mb-4" size={32} />
              <h4 className="font-bold mb-2">Efficiency</h4>
              <p className="text-xs text-slate-500">High-volume production lines for bulk orders.</p>
            </div>
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
              <Package className="text-indigo-900 mb-4" size={32} />
              <h4 className="font-bold mb-2">Packaging</h4>
              <p className="text-xs text-slate-500">Individual boxing and secure bulk crating.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Technical Specifications</h2>
            <p className="text-slate-600">What you can expect from our professional printing facility.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Colour Accuracy", desc: "We use high-end RIP software to ensure your corporate Pantone colours are matched with maximum precision." },
              { title: "Minimum Order Quantity", desc: "Our standard MOQ is 36 units for corporate orders, allowing for cost-effective production runs." },
              { title: "Turnaround Times", desc: "Standard orders are completed in 5-7 working days. Express options available for urgent events." },
              { title: "Mug Types", desc: "Standard 11oz Ceramic, Premium Bone China, Travel Mugs, and Matte Finish options available." },
              { title: "Branding Methods", desc: "Full wrap-around printing, single-side logo, or double-sided branding at no extra cost." },
              { title: "Quality Control", desc: "Every single mug is inspected for print clarity and ceramic defects before packaging." }
            ].map((spec, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
                <h4 className="font-bold text-indigo-900 mb-3">{spec.title}</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{spec.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO Content */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 prose prose-slate">
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Expert Logo Printing on Mugs</h2>
          <p>
            Our <strong>logo printing on mugs</strong> service is specifically designed for the South African corporate market. We understand that brand integrity is paramount. Whether you are looking for <strong>custom printed mugs</strong> for a company relaunch or <strong>promotional mugs</strong> for a nationwide marketing campaign, our services provide the scale and quality you need.
          </p>
          <p>
            We specialize in <strong>wholesale mug printing</strong>, offering tiered pricing that rewards high-volume procurement. Our facility in Johannesburg serves as a central hub for distribution to Pretoria, Durban, and Cape Town, ensuring that your branded assets arrive safely and on time.
          </p>
        </div>
      </section>
    </>
  );
};

export default Services;
