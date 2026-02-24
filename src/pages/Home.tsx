import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Truck, ShieldCheck, Zap, Users, Building2, GraduationCap, Briefcase } from 'lucide-react';
import { SEO } from '../components/SEO';
import { BUSINESS_NAME, LOCATIONS } from '../constants';

const Home = () => {
  return (
    <>
      <SEO
        title="Mug Printing South Africa | Corporate & Bulk Branded Mugs"
        description="Leading corporate mug printing in South Africa. We specialize in bulk custom mugs, branded promotional gifting, and wholesale printing for businesses nationwide. Request a quote today."
      />

      {/* Hero Section */}
      <section className="relative bg-white pt-20 pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
          <div className="z-10">
            <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] mb-6 tracking-tight">
              Professional <span className="text-indigo-900">Mug Printing</span> for Corporate South Africa
            </h1>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
              Establish your brand with high-quality, durable branded mugs. We provide high-volume printing solutions for corporate gifting, marketing campaigns, and office essentials.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/request-quote"
                className="bg-indigo-900 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-indigo-950 transition-all shadow-lg text-center"
              >
                Request a Quote
              </Link>
              <Link
                to="/services"
                className="bg-white text-slate-900 border-2 border-slate-200 px-8 py-4 rounded-xl font-bold text-lg hover:border-indigo-900 transition-all text-center"
              >
                View Our Options
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-6 text-sm text-slate-500 font-medium">
              <span className="flex items-center gap-2"><CheckCircle2 className="text-emerald-600" size={18} /> Bulk Discounts</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="text-emerald-600" size={18} /> Fast Turnaround</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="text-emerald-600" size={18} /> Nationwide Delivery</span>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-20 -right-20 w-96 h-96 bg-indigo-50 rounded-full blur-3xl opacity-50"></div>
            <img
              src="/assets/images/hero-mug.png"
              alt="Corporate Branded Mugs Display"
              className="rounded-2xl shadow-2xl relative z-10 w-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="bg-slate-50 py-16 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-indigo-900 mb-2">10+</div>
              <div className="text-sm text-slate-600 font-semibold uppercase tracking-wider">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-indigo-900 mb-2">500k+</div>
              <div className="text-sm text-slate-600 font-semibold uppercase tracking-wider">Mugs Printed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-indigo-900 mb-2">24h</div>
              <div className="text-sm text-slate-600 font-semibold uppercase tracking-wider">Quote Response</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-indigo-900 mb-2">100%</div>
              <div className="text-sm text-slate-600 font-semibold uppercase tracking-wider">Quality Guarantee</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Specialized Printing Services</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              We offer a range of branding techniques tailored for corporate durability and high-impact visual results.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Corporate Mug Printing",
                desc: "Precision branding for office use and executive gifting. High-grade ceramic mugs with long-lasting logo application.",
                link: "/corporate-mug-printing"
              },
              {
                title: "Bulk Wholesale Orders",
                desc: "Scalable solutions for promotional campaigns and retail. Competitive pricing for high-volume procurement.",
                link: "/bulk-wholesale-orders"
              },
              {
                title: "Custom Sublimation",
                desc: "Full-colour, high-definition printing for complex designs and photographic quality results.",
                link: "/services"
              }
            ].map((service, i) => (
              <div key={i} className="p-8 border border-slate-100 rounded-2xl hover:shadow-xl transition-all group">
                <h3 className="text-xl font-bold mb-4 group-hover:text-indigo-900 transition-colors">{service.title}</h3>
                <p className="text-slate-600 mb-6 text-sm leading-relaxed">{service.desc}</p>
                <Link to={service.link} className="text-indigo-900 font-bold text-sm flex items-center gap-2 hover:gap-3 transition-all">
                  Learn More <span>&rarr;</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-8">Why {BUSINESS_NAME} is the Preferred Choice for B2B Clients</h2>
            <div className="space-y-8">
              {[
                { icon: <ShieldCheck className="text-indigo-400" />, title: "Corporate-Grade Quality", desc: "We use premium ceramic blanks and industrial-grade inks to ensure every mug meets strict corporate standards." },
                { icon: <Zap className="text-indigo-400" />, title: "High-Volume Capacity", desc: "Our facility is equipped to handle orders from 36 to 10,000+ units with consistent quality control." },
                { icon: <Truck className="text-indigo-400" />, title: "Nationwide Logistics", desc: "Reliable delivery to Johannesburg, Cape Town, Durban, and beyond with real-time tracking." },
                { icon: <CheckCircle2 className="text-indigo-400" />, title: "Branding Consistency", desc: "We ensure your corporate Pantone colours are matched accurately across every single unit." }
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="shrink-0 mt-1">{item.icon}</div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="/assets/images/industrial-press.png" alt="Mug Printing Process" className="rounded-xl shadow-lg" referrerPolicy="no-referrer" />
            <img src="/assets/images/corporate-mugs.png" alt="Quality Branded Mugs" className="rounded-xl shadow-lg mt-8" referrerPolicy="no-referrer" />
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Industries We Serve</h2>
            <p className="text-slate-600">Tailored branding solutions for diverse professional sectors.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: <Building2 size={32} />, name: "Corporate & Finance" },
              { icon: <GraduationCap size={32} />, name: "Education & Schools" },
              { icon: <Briefcase size={32} />, name: "Marketing Agencies" },
              { icon: <Users size={32} />, name: "Events & Hospitality" }
            ].map((industry, i) => (
              <div key={i} className="flex flex-col items-center text-center p-8 bg-slate-50 rounded-2xl hover:bg-indigo-50 transition-colors">
                <div className="text-indigo-900 mb-4">{industry.icon}</div>
                <h4 className="font-bold text-slate-900">{industry.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO Content Section */}
      <section className="py-24 bg-slate-50 border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 prose prose-slate prose-indigo">
          <h2 className="text-3xl font-bold text-slate-900 mb-8">The Leading Experts in Mug Printing South Africa</h2>
          <p>
            When it comes to <strong>mug printing in South Africa</strong>, {BUSINESS_NAME} stands out as the premier partner for businesses seeking reliability, quality, and scale. We understand that a branded mug is more than just a drinking vessel; it's a mobile billboard for your brand, a token of appreciation for your employees, and a professional touchpoint for your clients.
          </p>
          <p>
            Our specialized <strong>corporate mug printing</strong> services are designed to meet the rigorous demands of the B2B market. From <strong>bulk mug printing in Johannesburg</strong> to <strong>wholesale branded mugs in Durban</strong>, we provide a seamless procurement experience for marketing managers and HR departments nationwide.
          </p>
          <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">High-Volume Capacity & Precision Branding</h3>
          <p>
            We utilize state-of-the-art <strong>sublimation mug printing</strong> technology, ensuring that your logos are vibrant, sharp, and incredibly durable. Our process guarantees dishwasher safety and microwave resistance, making our mugs a practical and long-lasting choice for any office environment. Whether you need <strong>custom printed mugs</strong> for a small team or <strong>promotional mugs</strong> for a national event, our production facility is optimized for both speed and accuracy.
          </p>
          <div className="mt-12 p-8 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <h4 className="font-bold text-indigo-900 mb-4">Our Service Locations Include:</h4>
            <ul className="grid grid-cols-2 gap-4 list-none p-0">
              {LOCATIONS.map(loc => (
                <li key={loc} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                  <CheckCircle2 size={16} className="text-indigo-600" /> {loc} & Surrounding Areas
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-indigo-900 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Your Bulk Order?</h2>
          <p className="text-xl text-indigo-100 mb-10">
            Get a professional quote within 24 working hours. Our team is ready to assist with your branding requirements.
          </p>
          <Link
            to="/request-quote"
            className="inline-block bg-white text-indigo-900 px-10 py-4 rounded-xl font-bold text-lg hover:bg-indigo-50 transition-all shadow-2xl"
          >
            Request a Quote Now
          </Link>
        </div>
      </section>
    </>
  );
};

export default Home;
