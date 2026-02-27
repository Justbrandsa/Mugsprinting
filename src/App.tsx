import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Layout } from './components/Layout';
import { CartProvider } from './context/CartContext';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import CorporatePrinting from './pages/CorporatePrinting';
import BulkOrders from './pages/BulkOrders';
import Industries from './pages/Industries';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';
import RequestQuote from './pages/RequestQuote';
import CollectionPage from './pages/CollectionPage';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import AdminProducts from './pages/AdminProducts';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  return (
    <HelmetProvider>
      <CartProvider>
        <Router>
          <ScrollToTop />
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/products" element={<Products />} />
              <Route path="/product/:handle" element={<ProductDetail />} />
              <Route path="/admin" element={<AdminProducts />} />
              <Route path="/corporate-mug-printing" element={<CorporatePrinting />} />
              <Route path="/bulk-wholesale-orders" element={<BulkOrders />} />
              <Route path="/industries" element={<Industries />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/request-quote" element={<RequestQuote />} />
              <Route path="/collections/:slug" element={<CollectionPage />} />
            </Routes>
          </Layout>
        </Router>
      </CartProvider>
    </HelmetProvider>
  );
}
