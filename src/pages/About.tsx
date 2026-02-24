import React from 'react';
import { SEO } from '../components/SEO';
import { CheckCircle2 } from 'lucide-react';
import { BUSINESS_NAME } from '../constants';

const About = () => {
  return (
    <>
      <SEO
        title="About Us | Corporate Mug Printing Specialists"
        description="Learn about MugPrint SA, South Africa's leading B2B mug printing company. Over a decade of experience in bulk branded mugs and promotional gifting."
      />

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Established Excellence in <span className="text-indigo-900">Branded Gifting</span></h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              {BUSINESS_NAME} was founded with a single mission: to provide South African businesses with a reliable, high-capacity partner for professional mug printing.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img src="/assets/images/factory-facility.png" alt="Our Printing Facility" className="rounded-2xl shadow-xl" referrerPolicy="no-referrer" />
            <div className="absolute -bottom-6 -right-6 bg-indigo-900 text-white p-6 rounded-2xl shadow-lg hidden md:block">
              <p className="text-2xl font-bold">10+ Years</p>
              <p className="text-xs uppercase tracking-wider">Industry Leadership</p>
            </div>
          </div>
          <div className="prose prose-slate lg:prose-lg max-w-none">
            <h2 className="text-3xl font-bold text-slate-900 mb-8">Our Story & Commitment</h2>
            <p>
              For over 10 years, we have been at the forefront of the promotional printing industry in South Africa. What started as a small local print shop has evolved into a national leader in <strong>bulk mug printing</strong> and <strong>corporate branded gifting</strong>.
            </p>
            <p>
              We understand the complexities of corporate procurement. Our systems are built to handle the needs of marketing agencies, HR departments, and government institutions who require consistency, durability, and strict adherence to brand guidelines.
            </p>
            <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Why We Focus on B2B</h3>
            <p>
              The B2B market requires a different level of service. It's not just about printing a logo; it's about ensuring that 5,000 mugs delivered to a conference in Cape Town look exactly like the sample approved in Johannesburg. It's about meeting deadlines that are non-negotiable and providing quality that reflects the integrity of our clients' brands.
            </p>
          </div>
          <div className="bg-slate-900 rounded-3xl p-12 text-white">
            <h3 className="text-2xl font-bold mb-8">Our Core Values</h3>
            <div className="space-y-8">
              {[
                { title: "Reliability", desc: "We deliver what we promise, on time, every time." },
                { title: "Precision", desc: "Accurate colour matching and sharp print quality." },
                { title: "Scalability", desc: "Capacity to handle the largest wholesale orders in SA." },
                { title: "Transparency", desc: "Clear communication and honest lead times." }
              ].map((val, i) => (
                <div key={i} className="flex gap-4">
                  <CheckCircle2 className="text-indigo-400 shrink-0" />
                  <div>
                    <h4 className="font-bold text-lg">{val.title}</h4>
                    <p className="text-slate-400 text-sm">{val.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Our National Footprint</h2>
          <p className="text-lg text-slate-600 mb-12">
            While our main production facility is based in Gauteng, our logistics network spans the entire country. We serve thousands of clients annually across Johannesburg, Pretoria, Durban, Cape Town, and Port Elizabeth.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="p-6 bg-white rounded-xl shadow-sm">
              <div className="text-indigo-900 font-bold text-xl mb-1">Gauteng</div>
              <div className="text-xs text-slate-500 uppercase">Head Office</div>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-sm">
              <div className="text-indigo-900 font-bold text-xl mb-1">Western Cape</div>
              <div className="text-xs text-slate-500 uppercase">Regional Hub</div>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-sm">
              <div className="text-indigo-900 font-bold text-xl mb-1">KwaZulu-Natal</div>
              <div className="text-xs text-slate-500 uppercase">Regional Hub</div>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-sm">
              <div className="text-indigo-900 font-bold text-xl mb-1">Free State</div>
              <div className="text-xs text-slate-500 uppercase">Distribution</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
