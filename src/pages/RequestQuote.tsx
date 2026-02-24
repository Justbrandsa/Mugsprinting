import React from 'react';
import { SEO } from '../components/SEO';
import { CheckCircle2, Clock, ShieldCheck, Trash2, ShoppingCart } from 'lucide-react';
import { BUSINESS_NAME } from '../constants';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const RequestQuote = () => {
  const [submitted, setSubmitted] = React.useState(false);
  const { cartItems, updateQuantity, removeFromCart, clearCart } = useCart();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    clearCart();
  };

  return (
    <>
      <SEO
        title="Request a Quote | Bulk Mug Printing Quote SA"
        description="Get a professional quote for bulk mug printing in South Africa. Fast 24-hour response for corporate and wholesale branded mugs."
      />

      <section className="py-20 bg-indigo-900 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Request a <span className="text-indigo-400">Professional Quote</span></h1>
          <p className="text-xl text-indigo-100 max-w-2xl mx-auto">
            Review your selected items and submit your details for a formal B2B quotation.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-100 p-12 rounded-3xl text-center">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={40} />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Quote Request Received</h2>
                <p className="text-slate-600 mb-8">
                  Thank you for your enquiry. One of our corporate branding specialists will review your requirements and provide a formal quote within 24 working hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-indigo-900 font-bold hover:underline"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <div className="space-y-12">
                {/* Cart Items Review */}
                <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
                  <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                    <ShoppingCart className="text-indigo-900" /> Selected Products
                  </h2>

                  {cartItems.length === 0 ? (
                    <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
                      <p className="text-slate-500 mb-4">Your quote cart is empty.</p>
                      <Link to="/products" className="text-indigo-900 font-bold hover:underline">
                        Browse our catalog
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {cartItems.map(item => (
                        <div key={item.id} className="flex items-center gap-6 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                          <img src={item.image} alt={item.title} className="w-20 h-20 object-contain mix-blend-multiply bg-white rounded-xl p-2" />
                          <div className="flex-grow">
                            <h4 className="font-bold text-slate-900">{item.title}</h4>
                            <p className="text-xs text-slate-500">MOQ: 36 units</p>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="flex flex-col">
                              <label className="text-xs font-bold text-slate-500 mb-1">Quantity</label>
                              <input
                                type="number"
                                min="36"
                                value={item.quantity}
                                onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 36)}
                                className="w-24 px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-900 outline-none"
                              />
                            </div>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="text-slate-400 hover:text-red-500 transition-colors mt-5 p-2"
                              title="Remove item"
                            >
                              <Trash2 size={20} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Quote Form */}
                <form className="bg-slate-50 p-10 rounded-3xl border border-slate-200 shadow-sm space-y-8" onSubmit={handleSubmit}>
                  <h2 className="text-2xl font-bold text-slate-900 mb-6">Your Details</h2>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Full Name *</label>
                      <input required type="text" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-900 outline-none bg-white" placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Company Name *</label>
                      <input required type="text" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-900 outline-none bg-white" placeholder="Acme Corp" />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Email Address *</label>
                      <input required type="email" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-900 outline-none bg-white" placeholder="john@company.co.za" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number *</label>
                      <input required type="tel" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-900 outline-none bg-white" placeholder="011 123 4567" />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Delivery Location *</label>
                      <input required type="text" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-900 outline-none bg-white" placeholder="e.g. Sandton, JHB" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Required Deadline</label>
                      <input type="date" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-900 outline-none bg-white" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Additional Requirements / Message</label>
                    <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-900 outline-none bg-white" placeholder="Tell us more about your branding needs..."></textarea>
                  </div>

                  <button
                    disabled={cartItems.length === 0}
                    className={`w-full py-5 rounded-xl font-bold text-lg transition-all shadow-xl ${cartItems.length === 0
                        ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
                        : 'bg-indigo-900 text-white hover:bg-indigo-950'
                      }`}
                  >
                    Submit Quote Request
                  </button>
                  <p className="text-center text-xs text-slate-400">
                    By submitting this form, you agree to our privacy policy. We respond within 24 working hours.
                  </p>
                </form>
              </div>
            )}
          </div>

          <div className="space-y-8">
            <div className="bg-slate-900 text-white p-8 rounded-3xl">
              <h3 className="text-xl font-bold mb-6">Why Request a Quote?</h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <Clock className="text-indigo-400 shrink-0" />
                  <div>
                    <h4 className="font-bold text-sm">Fast Response</h4>
                    <p className="text-xs text-slate-400">We value your time. Expect a reply within 24 working hours.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <ShieldCheck className="text-indigo-400 shrink-0" />
                  <div>
                    <h4 className="font-bold text-sm">Accurate Pricing</h4>
                    <p className="text-xs text-slate-400">Our quotes include all branding and delivery costs - no surprises.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <CheckCircle2 className="text-indigo-400 shrink-0" />
                  <div>
                    <h4 className="font-bold text-sm">Expert Advice</h4>
                    <p className="text-xs text-slate-400">Our team will suggest the best printing method for your logo.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 border border-slate-200 rounded-3xl">
              <h3 className="text-xl font-bold text-slate-900 mb-4">Need Help?</h3>
              <p className="text-sm text-slate-600 mb-6">If you prefer to speak to a branding consultant directly:</p>
              <div className="space-y-4">
                <p className="font-bold text-indigo-900">Call: 011 123 4567</p>
                <p className="font-bold text-indigo-900">Email: quotes@mugprint.co.za</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default RequestQuote;