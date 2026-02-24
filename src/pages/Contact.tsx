import React from 'react';
import { SEO } from '../components/SEO';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { BUSINESS_NAME, PHONE_NUMBER, EMAIL_ADDRESS, ADDRESS } from '../constants';

const Contact = () => {
  return (
    <>
      <SEO 
        title="Contact Us | Professional Mug Printing South Africa"
        description="Get in touch with MugPrint SA for all your corporate and bulk mug printing needs. Fast response times for businesses in Johannesburg, Durban, and Cape Town."
      />

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Contact <span className="text-indigo-900">Our Team</span></h1>
          <p className="text-xl text-slate-600 max-w-2xl">
            We are ready to assist with your corporate branding and high-volume printing requirements.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-8">Get in Touch</h2>
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-indigo-100 text-indigo-900 rounded-xl flex items-center justify-center shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Phone Enquiries</h4>
                  <p className="text-slate-600">{PHONE_NUMBER}</p>
                  <p className="text-xs text-slate-400 mt-1">Mon - Fri: 08:00 - 17:00</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-indigo-100 text-indigo-900 rounded-xl flex items-center justify-center shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Email Quotes</h4>
                  <p className="text-slate-600">{EMAIL_ADDRESS}</p>
                  <p className="text-xs text-slate-400 mt-1">We respond within 24 working hours.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-indigo-100 text-indigo-900 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Physical Address</h4>
                  <p className="text-slate-600">{ADDRESS}</p>
                  <p className="text-xs text-slate-400 mt-1">Sandton, Johannesburg, South Africa</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-indigo-100 text-indigo-900 rounded-xl flex items-center justify-center shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Business Hours</h4>
                  <p className="text-slate-600">Monday - Friday: 08:00 - 17:00</p>
                  <p className="text-slate-600">Weekends & Public Holidays: Closed</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 p-10 rounded-3xl border border-slate-200">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Send a Message</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-900 outline-none transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Company Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-900 outline-none transition-all" placeholder="Acme Corp" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                <input type="email" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-900 outline-none transition-all" placeholder="john@company.co.za" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-900 outline-none transition-all" placeholder="How can we help you?"></textarea>
              </div>
              <button className="w-full bg-indigo-900 text-white py-4 rounded-xl font-bold hover:bg-indigo-950 transition-all shadow-lg">
                Send Enquiry
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
