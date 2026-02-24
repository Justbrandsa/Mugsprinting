import React from 'react';
import { SEO } from '../components/SEO';
import { Building2, GraduationCap, Briefcase, Users, HeartPulse, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BUSINESS_NAME } from '../constants';

const Industries = () => {
  const industries = [
    {
      icon: <Building2 size={40} />,
      title: "Corporate & Finance",
      desc: "Professional branding for banks, law firms, and corporate offices. We provide executive-grade mugs for staff and client meetings.",
      keywords: "Corporate branded mugs, office mugs JHB"
    },
    {
      icon: <GraduationCap size={40} />,
      title: "Education & Schools",
      desc: "Custom mugs for schools, universities, and colleges. Perfect for staff rooms, alumni gifts, and student rewards.",
      keywords: "School branded mugs, university gifting"
    },
    {
      icon: <Briefcase size={40} />,
      title: "Marketing Agencies",
      desc: "Reliable production partner for agencies managing large-scale promotional campaigns. We handle the printing, you handle the creative.",
      keywords: "Promotional mugs for agencies, bulk printing SA"
    },
    {
      icon: <Users size={40} />,
      title: "Events & Hospitality",
      desc: "Branded mugs for hotels, conferences, and event planners. High-volume solutions for guest tokens and event branding.",
      keywords: "Event branded mugs, hospitality gifting"
    },
    {
      icon: <HeartPulse size={40} />,
      title: "Healthcare & NGOs",
      desc: "Durable mugs for hospitals, clinics, and non-profit organizations. Cost-effective solutions for awareness campaigns.",
      keywords: "NGO promotional items, healthcare branded mugs"
    },
    {
      icon: <ShoppingBag size={40} />,
      title: "Retail & E-commerce",
      desc: "Wholesale supply for gift shops and online retailers. We provide the quality you need to sell with confidence.",
      keywords: "Wholesale mugs for retail, custom mug supply"
    }
  ];

  return (
    <>
      <SEO 
        title="Industries We Serve | Specialized B2B Mug Printing"
        description="Tailored mug printing solutions for South African industries. Serving corporate, education, marketing, and retail sectors with bulk branded mugs."
      />

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Industries We <span className="text-indigo-900">Serve</span></h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            We understand the unique branding requirements of different professional sectors across South Africa.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((ind, i) => (
            <div key={i} className="p-10 border border-slate-100 rounded-3xl hover:shadow-xl transition-all group bg-white">
              <div className="text-indigo-900 mb-6 group-hover:scale-110 transition-transform duration-300">{ind.icon}</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{ind.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">{ind.desc}</p>
              <div className="text-xs font-bold text-indigo-900/50 uppercase tracking-widest">{ind.keywords}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 prose prose-slate text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Tailored Solutions for Every Sector</h2>
          <p className="text-lg">
            Whether you are a procurement officer for a government department or a marketing manager for a tech startup, {BUSINESS_NAME} provides the expertise and capacity to handle your <strong>bulk mug printing</strong> needs. Our industry-specific knowledge ensures that we recommend the right mug types and branding methods for your specific use case.
          </p>
          <div className="mt-12">
            <Link to="/request-quote" className="inline-block bg-indigo-900 text-white px-10 py-4 rounded-xl font-bold hover:bg-indigo-950 transition-all shadow-lg">
              Discuss Your Industry Requirements
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Industries;
