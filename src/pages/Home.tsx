import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Truck, ShieldCheck, Zap, Users, Building2, GraduationCap, Briefcase } from 'lucide-react';
import { SEO } from '../components/SEO';
import { BUSINESS_NAME, LOCATIONS, SEO_COLLECTIONS } from '../constants';
import { getRandomProducts, getProductsByKeyword, getFeaturedProducts } from '../services/supabase';
import { Product } from '../types';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [categoryProducts, setCategoryProducts] = useState<{ [key: string]: Product | null }>({});
  const [loading, setLoading] = useState(true);

  const categories = [
    { label: 'Ceramic', search: 'Ceramic' },
    { label: 'Travel', search: 'Travel' },
    { label: 'Sublimation', search: 'Sublimation' },
    { label: 'Bulk', search: 'Bulk' }
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Fetch manually featured products first
        let featured = await getFeaturedProducts(6);

        // If we have fewer than 6 featured, pad with random ones
        if (featured.length < 6) {
          const random = await getRandomProducts(6 - featured.length);
          // Avoid duplicates
          const existingIds = new Set(featured.map(p => p.id));
          const uniqueRandom = random.filter(p => !existingIds.has(p.id));
          featured = [...featured, ...uniqueRandom].slice(0, 6);
        }

        setFeaturedProducts(featured);

        // Fetch one sample product for each category
        const catPromises = categories.map(async (cat) => {
          const products = await getProductsByKeyword(cat.search, 1);
          return { label: cat.label, product: products[0] || null };
        });

        const catResults = await Promise.all(catPromises);
        const catMap = catResults.reduce((acc, curr) => ({ ...acc, [curr.label]: curr.product }), {});
        setCategoryProducts(catMap);

      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <>
      <SEO
        title="Mug Printing South Africa | Corporate & Bulk Branded Mugs"
        description="Leading corporate mug printing in South Africa. We specialize in bulk custom mugs, branded promotional gifting, and wholesale printing for businesses nationwide. Request a quote today."
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white pt-16 pb-24 lg:pt-24 lg:pb-32">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <div className="z-10 text-center lg:text-left">
            <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-tight mb-8">
              Professional <br />
              <span className="text-indigo-900">Mug Printing</span> <br />
              for Corporate <br />
              South Africa
            </h1>
            <p className="text-lg text-slate-600 mb-10 max-w-xl mx-auto lg:mx-0">
              Establish your brand with high-quality, durable branded mugs. We provide high-volume printing solutions for corporate gifting, marketing campaigns, and office essentials.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                to="/request-quote"
                className="inline-block bg-indigo-900 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-slate-900 transition-all shadow-xl"
              >
                Request a Quote
              </Link>
              <Link
                to="/products"
                className="inline-block bg-white text-slate-900 border-2 border-slate-200 px-10 py-4 rounded-xl font-bold text-lg hover:border-indigo-900 transition-all"
              >
                View Products
              </Link>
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

      {/* Welcome Banner */}
      <section className="relative py-20 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none flex flex-wrap gap-10 p-10 select-none">
          {[...Array(20)].map((_, i) => (
            <span key={i} className="text-6xl font-black uppercase text-white whitespace-nowrap">Corporate Mugs</span>
          ))}
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">
            Welcome to South Africa's Leading Brand Shop
          </h2>
          <p className="text-slate-300 text-lg leading-relaxed mb-10">
            We are South Africa's premier destination for high-quality corporate branded coffee mugs. Our mission is to help your brand stand out with durable, beautifully printed mugs that make a lasting impression.
          </p>
          <div className="flex justify-center gap-4">
            <div className="h-1 w-20 bg-indigo-500 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h3 className="text-4xl font-bold text-slate-900 mb-4">Featured Selection</h3>
              <p className="text-slate-500">Curated high-quality branding options for your business</p>
            </div>
            <Link to="/products" className="text-indigo-900 font-bold flex items-center gap-2 hover:gap-3 transition-all">
              View All Products <span>&rarr;</span>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {loading ? (
              [...Array(6)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="aspect-square bg-slate-100 rounded-2xl mb-6"></div>
                  <div className="h-6 bg-slate-100 rounded w-2/3 mx-auto mb-2"></div>
                  <div className="h-4 bg-slate-100 rounded w-1/4 mx-auto"></div>
                </div>
              ))
            ) : (
              featuredProducts.map((product) => (
                <Link to={`/product/${product.handle}`} key={product.id} className="group cursor-pointer">
                  <div className="aspect-square bg-slate-50 rounded-2xl flex items-center justify-center p-8 mb-6 group-hover:bg-indigo-50 transition-colors border border-slate-100 overflow-hidden">
                    <img src={product.image} alt={product.title} className="w-full h-full object-contain drop-shadow-lg group-hover:scale-105 transition-transform" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2 text-center group-hover:text-indigo-900 transition-colors">{product.title}</h4>
                  <p className="text-indigo-600 font-bold text-center">R{parseFloat(product.price).toFixed(2)}</p>
                </Link>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Browse By Category */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-slate-900 mb-8">Specialized Collections</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map(cat => (
                <button key={cat.label} className="px-6 py-2 bg-white border border-slate-200 rounded-full text-slate-600 font-bold hover:border-indigo-900 hover:text-indigo-900 transition-all shadow-sm">
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((cat, i) => {
              const product = categoryProducts[cat.label];
              return (
                <Link to={`/products?search=${cat.search.toLowerCase()}`} key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
                  <div className="aspect-square bg-slate-50 rounded-xl mb-6 flex items-center justify-center p-8 group-hover:bg-indigo-50 transition-colors overflow-hidden">
                    {product ? (
                      <img src={product.image} alt={cat.label} className="w-full h-full object-contain opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                    ) : (
                      <ShieldCheck size={48} className="text-indigo-900/20 group-hover:text-indigo-900 transition-colors" />
                    )}
                  </div>
                  <h5 className="text-center font-bold text-slate-900 group-hover:text-indigo-900 transition-colors">{cat.label} Mugs</h5>
                  <p className="text-center text-xs text-slate-500 mt-2">Professional {cat.label.toLowerCase()} branding solutions</p>
                </Link>
              );
            })}
          </div>
          <div className="text-center mt-16">
            <Link to="/products" className="inline-block bg-indigo-900 text-white px-12 py-4 rounded-xl font-bold hover:bg-slate-900 transition-all shadow-lg">
              Explore All Collections
            </Link>
          </div>
        </div>
      </section>

      {/* Personalized Journey */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-indigo-50 rounded-full blur-3xl opacity-60"></div>
            <img src="/assets/images/industrial-press.png" alt="Journey" className="relative z-10 rounded-3xl shadow-2xl border border-slate-100" />
          </div>
          <div>
            <h3 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-8 leading-tight">Start Your <span className="text-indigo-900">Personalized</span> <br />Journey Today!</h3>
            <p className="text-slate-600 text-lg leading-relaxed mb-10">
              Whether you're looking for a single custom gift or thousands of corporate branded mugs, we are here to guide you. Our team of experts ensures that every step of the process is seamless.
            </p>
            <div className="grid sm:grid-cols-2 gap-8 mb-10">
              <div className="flex flex-col gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="w-12 h-12 bg-indigo-900 text-white rounded-xl flex items-center justify-center font-bold text-xl shadow-lg">
                  1
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-xl mb-2">Select Style</h4>
                  <p className="text-slate-500 text-sm">Pick from 50+ premium ceramic and travel options.</p>
                </div>
              </div>
              <div className="flex flex-col gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="w-12 h-12 bg-indigo-900 text-white rounded-xl flex items-center justify-center font-bold text-xl shadow-lg">
                  2
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-xl mb-2">Apply Brand</h4>
                  <p className="text-slate-500 text-sm">Expert branding with Pantone matching precision.</p>
                </div>
              </div>
            </div>
            <Link to="/request-quote" className="inline-block bg-indigo-900 text-white px-10 py-4 rounded-xl font-bold hover:bg-slate-900 transition-all shadow-xl">
              Get Started Now
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-8">Why {BUSINESS_NAME} is the Preferred Choice</h2>
            <div className="space-y-8">
              {[
                { icon: <ShieldCheck className="text-indigo-400" />, title: "Corporate-Grade Quality", desc: "Premium ceramic blanks and industrial-grade inks for lasting results." },
                { icon: <Zap className="text-indigo-400" />, title: "High-Volume Capacity", desc: "Equipped to handle orders from 36 to 10,000+ units with ease." },
                { icon: <Truck className="text-indigo-400" />, title: "Nationwide Logistics", desc: "Reliable delivery across South Africa with full tracking." }
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="shrink-0 mt-1 p-3 bg-white/5 rounded-xl border border-white/10">{item.icon}</div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="/assets/images/industrial-press.png" alt="Process" className="rounded-2xl shadow-lg border border-white/5" referrerPolicy="no-referrer" />
            <img src="/assets/images/corporate-mugs.png" alt="Quality" className="rounded-2xl shadow-lg mt-8 border border-white/5" referrerPolicy="no-referrer" />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative py-24 bg-indigo-900 overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none flex flex-wrap gap-20 p-20 select-none -rotate-12 translate-x-20">
          {[...Array(15)].map((_, i) => (
            <span key={i} className="text-9xl font-black uppercase text-white whitespace-nowrap">SUPPORT</span>
          ))}
        </div>
        <div className="max-w-3xl mx-auto px-4 relative z-10">
          <h3 className="text-4xl md:text-5xl font-bold text-white text-center mb-16 underline decoration-indigo-400 decoration-4 underline-offset-8">Common Questions</h3>
          <div className="space-y-4">
            {[
              "What is the standard turnaround time?",
              "Do you provide digital mockups?",
              "What are the delivery hub options?",
              "How are bulk discounts calculated?"
            ].map((q, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-xl">
                <button className="w-full px-8 py-6 text-left flex justify-between items-center group">
                  <span className="font-bold text-slate-900 text-lg">{q}</span>
                  <span className="text-indigo-900 font-black">+</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO & Locations */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 prose prose-slate max-w-none grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-8">Experts in Bulk Mug Printing</h2>
            <p>
              When it comes to <strong>mug printing in South Africa</strong>, {BUSINESS_NAME} stands out as the premier partner. We understand that a branded mug is a mobile billboard for your brand.
            </p>
          </div>
          <div className="flex flex-col justify-center">
            <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100 shadow-sm">
              <h4 className="font-bold text-indigo-900 mb-4 uppercase tracking-widest text-xs">Primary Service Hubs</h4>
              <ul className="grid grid-cols-2 gap-4 list-none p-0">
                {LOCATIONS.map(loc => (
                  <li key={loc} className="flex items-center gap-2 text-sm font-bold text-slate-700">
                    <CheckCircle2 size={16} className="text-emerald-600" /> {loc}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
