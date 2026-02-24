import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Mail, MessageSquare, Menu, X, ShoppingCart } from 'lucide-react';
import { BUSINESS_NAME, PHONE_NUMBER, EMAIL_ADDRESS, ADDRESS } from '../constants';
import { useCart } from '../context/CartContext';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();
  const { cartItems } = useCart();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Corporate Printing', path: '/corporate-mug-printing' },
    { name: 'Bulk Orders', path: '/bulk-wholesale-orders' },
    { name: 'Industries', path: '/industries' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      {/* Top Bar */}
      <div className="bg-slate-900 text-white py-2 px-4 text-sm hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex gap-6">
            <span className="flex items-center gap-2"><Phone size={14} /> {PHONE_NUMBER}</span>
            <span className="flex items-center gap-2"><Mail size={14} /> {EMAIL_ADDRESS}</span>
          </div>
          <div className="flex gap-4">
            <span>Nationwide Delivery: JHB, PTA, DBN, CPT</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-100 shadow-sm">
        <nav className="max-w-7xl mx-auto px-4 h-20 flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold text-slate-900 tracking-tight">
            {BUSINESS_NAME.split(' ')[0]}<span className="text-indigo-900">{BUSINESS_NAME.split(' ')[1]}</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-indigo-900 ${location.pathname === link.path ? 'text-indigo-900' : 'text-slate-600'
                  }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/request-quote"
              className="bg-indigo-900 text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-indigo-950 transition-all shadow-md flex items-center gap-2"
            >
              <ShoppingCart size={16} />
              <span>Quote Cart</span>
              {cartItems.length > 0 && (
                <span className="bg-white text-indigo-900 text-xs font-bold px-2 py-0.5 rounded-full ml-1">
                  {cartItems.length}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Toggle & Cart */}
          <div className="lg:hidden flex items-center gap-4">
            <Link to="/request-quote" className="relative p-2 text-slate-700">
              <ShoppingCart size={24} />
              {cartItems.length > 0 && (
                <span className="absolute top-0 right-0 bg-indigo-900 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartItems.length}
                </span>
              )}
            </Link>
            <button className="p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 absolute w-full shadow-xl">
            <div className="flex flex-col p-4 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-lg font-medium text-slate-700"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/request-quote"
                onClick={() => setIsMenuOpen(false)}
                className="bg-indigo-900 text-white px-6 py-3 rounded-lg text-center font-semibold"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        )}
      </header>

      <main>{children}</main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <h3 className="text-white text-xl font-bold mb-6">{BUSINESS_NAME}</h3>
            <p className="text-sm leading-relaxed mb-6">
              South Africa's leading B2B mug printing specialists. We provide high-volume, corporate-grade branding solutions for businesses nationwide.
            </p>
            <div className="flex gap-4">
              {/* Social placeholders */}
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/about" className="hover:text-white transition-colors">About Our Company</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Our Printing Services</Link></li>
              <li><Link to="/corporate-mug-printing" className="hover:text-white transition-colors">Corporate Branding</Link></li>
              <li><Link to="/bulk-wholesale-orders" className="hover:text-white transition-colors">Wholesale Orders</Link></li>
              <li><Link to="/industries" className="hover:text-white transition-colors">Industries Served</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Contact Info</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-indigo-400 shrink-0" />
                <span>{PHONE_NUMBER}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-indigo-400 shrink-0" />
                <span>{EMAIL_ADDRESS}</span>
              </li>
              <li className="flex items-start gap-3 text-xs">
                <span className="text-indigo-400 font-bold uppercase">HQ:</span>
                <span>{ADDRESS}</span>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Service Areas</h4>
            <p className="text-sm mb-4">Nationwide shipping to all major South African cities:</p>
            <div className="flex flex-wrap gap-2">
              {['Johannesburg', 'Pretoria', 'Durban', 'Cape Town', 'Bloemfontein', 'Gqeberha'].map(city => (
                <span key={city} className="bg-slate-800 px-3 py-1 rounded text-xs">{city}</span>
              ))}
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-slate-800 text-xs flex flex-col md:flex-row justify-between gap-4">
          <p>&copy; {new Date().getFullYear()} {BUSINESS_NAME}. All Rights Reserved. Professional B2B Printing.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </footer>

      {/* Sticky Quote Button (Mobile) */}
      <div className="md:hidden fixed bottom-6 right-6 z-50">
        <Link
          to="/request-quote"
          className="bg-indigo-900 text-white p-4 rounded-full shadow-2xl flex items-center justify-center"
        >
          <MessageSquare size={24} />
        </Link>
      </div>

      {/* WhatsApp Subtle Button */}
      <a
        href="https://wa.me/27111234567"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-50 bg-emerald-600 text-white p-3 rounded-full shadow-xl hover:bg-emerald-700 transition-all"
        title="Chat on WhatsApp"
      >
        <MessageSquare size={20} />
      </a>
    </div>
  );
};
