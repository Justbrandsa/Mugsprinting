import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { SEO_COLLECTIONS, BUSINESS_NAME } from '../constants';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const CollectionPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const collection = SEO_COLLECTIONS.find(c => c.slug === slug);

  if (!collection) {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <SEO 
        title={collection.title}
        description={collection.description}
      />

      <section className="py-20 bg-slate-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">{collection.title.split('|')[0]}</h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              Professional solutions for <strong>{collection.keyword}</strong>. We provide high-quality, durable branding for businesses across South Africa.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 prose prose-slate lg:prose-lg max-w-none">
            <h2 className="text-3xl font-bold text-slate-900 mb-8">Expert Solutions for {collection.keyword}</h2>
            <p>
              At {BUSINESS_NAME}, we specialize in providing tailored branding solutions that meet the specific needs of our clients. When searching for <strong>{collection.keyword}</strong>, it's important to partner with a company that understands both the technical aspects of printing and the logistical requirements of the South African market.
            </p>
            <p>
              Our facility is equipped with the latest technology to ensure that every order, regardless of size, meets our rigorous quality standards. We use premium ceramic blanks and industrial-grade inks to guarantee that your branded mugs are not only visually striking but also incredibly durable.
            </p>
            
            <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Why Choose Us for {collection.keyword}?</h3>
            <p>
              Choosing the right partner for your <strong>{collection.keyword}</strong> requirements can make a significant difference in the success of your promotional campaign or corporate gifting strategy. Here is why {BUSINESS_NAME} is the preferred choice:
            </p>
            <ul className="list-none p-0 space-y-4">
              {[
                "Competitive bulk and wholesale pricing models",
                "Fast turnaround times with nationwide delivery",
                "Superior print durability and dishwasher safety",
                "Expert design assistance and colour matching"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 m-0">
                  <CheckCircle2 className="text-indigo-600 mt-1 shrink-0" size={20} />
                  <span className="font-medium text-slate-700">{item}</span>
                </li>
              ))}
            </ul>

            <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Our National Reach</h3>
            <p>
              While we are a leading provider of <strong>{collection.keyword}</strong>, our services extend across all major hubs in South Africa. We have established a robust logistics network that allows us to deliver efficiently to Johannesburg, Pretoria, Durban, and Cape Town. No matter where your business is located, you can count on us for reliable service and high-quality results.
            </p>
          </div>

          <div className="space-y-8">
            <div className="bg-indigo-900 text-white p-8 rounded-3xl shadow-xl">
              <h3 className="text-2xl font-bold mb-6">Get a Quote for {collection.keyword}</h3>
              <p className="text-indigo-100 mb-8 text-sm leading-relaxed">
                Our team is ready to provide you with a competitive quote tailored to your specific volume and branding requirements.
              </p>
              <Link 
                to="/request-quote" 
                className="w-full bg-white text-indigo-900 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-50 transition-all"
              >
                Request a Quote <ArrowRight size={18} />
              </Link>
            </div>

            <div className="p-8 border border-slate-200 rounded-3xl">
              <h4 className="font-bold text-slate-900 mb-4 uppercase tracking-wider text-xs">Other Services</h4>
              <ul className="space-y-4">
                <li><Link to="/corporate-mug-printing" className="text-sm text-slate-600 hover:text-indigo-900 font-medium">Corporate Mug Printing</Link></li>
                <li><Link to="/bulk-wholesale-orders" className="text-sm text-slate-600 hover:text-indigo-900 font-medium">Bulk & Wholesale Orders</Link></li>
                <li><Link to="/services" className="text-sm text-slate-600 hover:text-indigo-900 font-medium">Printing Methods</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Internal Linking Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-slate-900 mb-8">Related Branding Solutions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SEO_COLLECTIONS.filter(c => c.slug !== slug).slice(0, 4).map((c, i) => (
              <Link 
                key={i} 
                to={`/collections/${c.slug}`}
                className="p-6 bg-white rounded-2xl border border-slate-200 hover:border-indigo-900 transition-all group"
              >
                <h4 className="font-bold text-slate-900 group-hover:text-indigo-900 transition-colors text-sm mb-2">{c.keyword}</h4>
                <p className="text-xs text-slate-500 line-clamp-2">{c.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default CollectionPage;
