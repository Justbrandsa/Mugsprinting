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
      <div className="bg-slate-900 text-white py-2 px-4 text-xs border-b border-white/5">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex gap-6 opacity-90 transition-opacity hover:opacity-100">
            <span className="flex items-center gap-2"><Phone size={14} className="text-indigo-400" /> {PHONE_NUMBER}</span>
            <span className="flex items-center gap-2"><Mail size={14} className="text-indigo-400" /> {EMAIL_ADDRESS}</span>
          </div>
          <div className="hidden md:flex gap-4 items-center">
            <span className="opacity-70">Nationwide Delivery: JHB, PTA, DBN, CPT</span>
            <Link to="/request-quote" className="bg-white text-slate-900 px-4 py-1 rounded-full font-bold hover:scale-105 transition-all ml-4">
              Get a Quote
            </Link>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-8 flex justify-center border-b border-slate-50">
          <Link to="/" className="flex flex-col items-center group">
            <div className="text-4xl font-black text-slate-900 tracking-tighter flex items-center gap-3">
              <span className="p-2.5 bg-indigo-900 text-white rounded-xl shadow-inner group-hover:rotate-12 transition-transform duration-500">
                <MessageSquare size={28} />
              </span>
              <div className="flex flex-col leading-none">
                <span className="text-2xl font-black uppercase text-indigo-900">{BUSINESS_NAME.split(' ')[0]}</span>
                <span className="text-sm font-bold tracking-[0.3em] text-slate-400 uppercase">{BUSINESS_NAME.split(' ')[1] || 'PRINTING'}</span>
              </div>
            </div>
          </Link>
        </div>

        {/* Navigation Section */}
        <nav className="hidden lg:flex justify-center items-center py-4 bg-white/80 backdrop-blur-md">
          <div className="flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-[12px] font-extrabold uppercase tracking-[0.15em] transition-all hover:text-indigo-900 relative group/link ${location.pathname === link.path ? 'text-indigo-900' : 'text-slate-500'
                  }`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-900 transition-all duration-300 group-hover/link:w-full ${location.pathname === link.path ? 'w-full' : ''
                  }`}></span>
              </Link>
            ))}
            <Link to="/request-quote" className="relative ml-6 text-indigo-900 hover:scale-110 transition-transform">
              <ShoppingCart size={22} className="stroke-[2.5]" />
              {cartItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-indigo-900 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                  {cartItems.length}
                </span>
              )}
            </Link>
          </div>
        </nav>

        {/* Mobile Toggle */}
        <div className="lg:hidden absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-4">
          <button className="p-2 text-indigo-900" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 absolute w-full shadow-xl">
            <div className="flex flex-col p-4 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-lg font-medium text-slate-700 hover:text-indigo-900"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      <main>{children}</main>

      <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-16">
            <div>
              <div className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <span className="p-1.5 bg-white text-indigo-900 rounded">
                  <MessageSquare size={20} />
                </span>
                <span>{BUSINESS_NAME.split(' ')[0]} <span className="opacity-50 text-white uppercase text-sm tracking-widest">{BUSINESS_NAME.split(' ')[1] || 'PRINTING'}</span></span>
              </div>
              <p className="text-sm leading-relaxed mb-8 opacity-80">
                South Africa's leading B2B mug printing specialists. We provide high-volume, corporate-grade branding solutions for businesses nationwide. Dedicated to quality and professional service.
              </p>
              <div className="flex gap-4">
                {/* Social links could go here */}
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-8 text-lg">Quick Links</h4>
              <ul className="grid grid-cols-2 gap-y-4 gap-x-8 text-[13px] font-medium uppercase tracking-wide">
                <li><Link to="/about" className="hover:text-indigo-400 transition-colors">About Us</Link></li>
                <li><Link to="/products" className="hover:text-indigo-400 transition-colors">Products</Link></li>
                <li><Link to="/services" className="hover:text-indigo-400 transition-colors">Services</Link></li>
                <li><Link to="/contact" className="hover:text-indigo-400 transition-colors">Contact</Link></li>
                <li><Link to="/faq" className="hover:text-indigo-400 transition-colors">FAQ</Link></li>
                <li><Link to="/request-quote" className="hover:text-indigo-400 transition-colors">Quote</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-8 text-lg">Contact Details</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex items-center gap-4">
                  <span className="p-2 bg-white/10 rounded-full"><Phone size={16} /></span>
                  <span>{PHONE_NUMBER}</span>
                </li>
                <li className="flex items-center gap-4">
                  <span className="p-2 bg-white/10 rounded-full"><Mail size={16} /></span>
                  <span>{EMAIL_ADDRESS}</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="p-2 bg-white/10 rounded-full"><MessageSquare size={16} /></span>
                  <span>{ADDRESS}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-10 border-t border-white/10 text-center">
            <p className="text-xs opacity-60">
              &copy; {new Date().getFullYear()} {BUSINESS_NAME}. All Rights Reserved. Designed for Professional Corporate Branding.
            </p>
          </div>
        </div>
      </footer>

      <div className="md:hidden fixed bottom-6 right-6 z-50">
        <Link
          to="/request-quote"
          className="bg-indigo-900 text-white p-4 rounded-full shadow-2xl flex items-center justify-center"
        >
          <ShoppingCart size={24} />
        </Link>
      </div>

      {/* WhatsApp Subtle Button */}
      <a
        href={`https://wa.me/${PHONE_NUMBER.replace(/\s+/g, '')}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-50 bg-emerald-600 text-white p-3 rounded-full shadow-xl hover:bg-emerald-700 transition-all scale-110"
        title="Chat on WhatsApp"
      >
        <MessageSquare size={20} />
      </a>
    </div>
  );
};
