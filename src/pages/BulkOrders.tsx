import React from 'react';
import { SEO } from '../components/SEO';
import { CheckCircle2, BarChart3, TrendingUp, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';

const BulkOrders = () => {
  return (
    <>
      <SEO
        title="Bulk & Wholesale Mug Printing | High Volume Orders"
        description="Leading wholesale mug printing in South Africa. We offer competitive bulk pricing for promotional mugs, retail supply, and high-volume corporate orders."
      />

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Bulk & <span className="text-indigo-900">Wholesale</span> Mug Printing</h1>
          <p className="text-xl text-slate-600 max-w-3xl leading-relaxed">
            Maximize your budget with our tiered wholesale pricing. We specialize in high-volume production for promotional campaigns, retail distribution, and national corporate rollouts.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <img src="/assets/images/bulk-mugs.png" alt="Bulk Wholesale Mug Production" className="rounded-2xl shadow-2xl" referrerPolicy="no-referrer" />
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl font-bold text-slate-900 mb-8">Scalable Solutions for Large Scale Branding</h2>
            <p className="text-slate-600 mb-8 leading-relaxed">
              Our facility is optimized for <strong>bulk mug printing</strong>. We have the capacity to produce thousands of units per week without compromising on the quality of a single mug. This makes us the ideal partner for large-scale promotional events and national marketing agencies.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              <div className="p-6 bg-slate-50 rounded-xl border border-slate-100">
                <BarChart3 className="text-indigo-900 mb-4" />
                <h4 className="font-bold mb-2">Tiered Pricing</h4>
                <p className="text-xs text-slate-600">The more you order, the lower the unit cost. Perfect for large procurement budgets.</p>
              </div>
              <div className="p-6 bg-slate-50 rounded-xl border border-slate-100">
                <TrendingUp className="text-indigo-900 mb-4" />
                <h4 className="font-bold mb-2">High Capacity</h4>
                <p className="text-xs text-slate-600">Equipped for orders exceeding 10,000 units with strict lead-time adherence.</p>
              </div>
            </div>
            <Link to="/request-quote" className="bg-indigo-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-indigo-950 transition-all shadow-lg inline-block">
              Request Wholesale Pricing
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-12">Our Wholesale Advantage</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 border border-slate-800 rounded-2xl">
              <Layers className="text-indigo-400 mx-auto mb-6" size={40} />
              <h4 className="font-bold mb-4">Inventory Management</h4>
              <p className="text-sm text-slate-400">We maintain large stocks of ceramic blanks to ensure immediate production starts for bulk orders.</p>
            </div>
            <div className="p-8 border border-slate-800 rounded-2xl">
              <CheckCircle2 className="text-indigo-400 mx-auto mb-6" size={40} />
              <h4 className="font-bold mb-4">Quality Consistency</h4>
              <p className="text-sm text-slate-400">Automated quality checks ensure that mug #1 looks identical to mug #5,000.</p>
            </div>
            <div className="p-8 border border-slate-800 rounded-2xl">
              <TrendingUp className="text-indigo-400 mx-auto mb-6" size={40} />
              <h4 className="font-bold mb-4">Fast Turnaround</h4>
              <p className="text-sm text-slate-400">Optimized workflows allow us to meet tight deadlines even for high-volume requests.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 prose prose-slate">
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Promotional Mugs South Africa: Bulk Solutions</h2>
          <p>
            As a leading provider of <strong>promotional mugs in South Africa</strong>, we understand that cost-per-unit is a critical metric for marketing campaigns. Our <strong>wholesale mug printing</strong> services are structured to provide maximum value without sacrificing the durability that your brand deserves.
          </p>
          <p>
            We serve a wide range of clients, from small businesses looking for 100 mugs to national retailers requiring thousands of branded units for seasonal promotions. Our logistics team is experienced in handling large-scale shipments to Johannesburg, Durban, and Cape Town, ensuring that your <strong>bulk mug printing</strong> project is a success from start to finish.
          </p>
        </div>
      </section>
    </>
  );
};

export default BulkOrders;
