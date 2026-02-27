import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { getProductByHandle, getRandomProducts } from '../services/supabase';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { ShoppingCart, CheckCircle2, ArrowLeft, Truck, ShieldCheck, Zap, Info } from 'lucide-react';
import { BUSINESS_NAME } from '../constants';

const ProductDetail = () => {
    const { handle } = useParams<{ handle: string }>();
    const [product, setProduct] = useState<Product | null>(null);
    const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(36); // Default MOQ
    const [isAdded, setIsAdded] = useState(false);
    const { addToCart } = useCart();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProduct = async () => {
            if (!handle) return;
            setLoading(true);
            const data = await getProductByHandle(handle);
            if (data) {
                setProduct(data);
                const related = await getRandomProducts(4);
                setRelatedProducts(related.filter(p => p.id !== data.id));
            } else {
                // If product not found, we could redirect or show error
            }
            setLoading(false);
        };
        fetchProduct();
        window.scrollTo(0, 0);
    }, [handle]);

    const handleAddToCart = () => {
        if (product) {
            addToCart(product, quantity);
            setIsAdded(true);
            setTimeout(() => setIsAdded(false), 3000);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-900"></div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="min-h-screen py-24 flex flex-col items-center justify-center px-4">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Product Not Found</h2>
                <p className="text-slate-600 mb-8 text-center">Sorry, we couldn't find the product you're looking for.</p>
                <Link to="/products" className="bg-indigo-900 text-white px-8 py-3 rounded-xl font-bold">
                    Back to Catalog
                </Link>
            </div>
        );
    }

    return (
        <>
            <SEO
                title={`${product.title} | Corporate Branded Mugs South Africa`}
                description={`Premium branded ${product.title}. Get a bulk quote for your corporate gifting and marketing campaigns. High-quality durable printing.`}
            />

            <div className="bg-white">
                <div className="max-w-7xl mx-auto px-4 py-12">
                    {/* Breadcrumbs / Back button */}
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 text-slate-500 hover:text-indigo-900 transition-colors mb-8 group"
                    >
                        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                        <span className="font-medium text-sm">Back to catalog</span>
                    </button>

                    <div className="grid lg:grid-cols-2 gap-16 items-start">
                        {/* Image Gallery Mockup */}
                        <div className="space-y-4">
                            <div className="aspect-square bg-slate-50 rounded-3xl p-12 flex items-center justify-center border border-slate-100 overflow-hidden group">
                                <img
                                    src={product.image}
                                    alt={product.title}
                                    className="w-full h-full object-contain drop-shadow-2xl group-hover:scale-105 transition-transform duration-700"
                                    referrerPolicy="no-referrer"
                                />
                            </div>
                            <div className="grid grid-cols-4 gap-4">
                                {[...Array(3)].map((_, i) => (
                                    <div key={i} className="aspect-square bg-slate-50 rounded-xl p-4 border border-slate-100 opacity-50">
                                        <img src={product.image} alt="Thumbnail" className="w-full h-full object-contain grayscale" />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Product Info */}
                        <div className="flex flex-col">
                            <div className="mb-8">
                                <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-900 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                                    <Zap size={14} /> Corporate Grade
                                </div>
                                <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4 leading-tight">{product.title}</h1>
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="flex text-amber-400">
                                        {[...Array(5)].map((_, i) => <Zap key={i} size={16} fill="currentColor" />)}
                                    </div>
                                    <span className="text-slate-400 text-sm">(5.0 Rating • Professional Choice)</span>
                                </div>
                                <p className="text-xl text-slate-600 leading-relaxed mb-8">
                                    {product.description || "Our premium corporate mugs are designed for durability and style. Perfect for office use, client gifts, and promotional events. We ensure high-definition branding that represents your company's professionalism."}
                                </p>
                            </div>

                            <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100 mb-10">
                                <div className="flex items-end justify-between mb-8">
                                    <div>
                                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Starting from</div>
                                        <div className="text-4xl font-black text-indigo-900">R{parseFloat(product.price).toFixed(2)} <span className="text-sm font-medium text-slate-400">ex VAT</span></div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded mb-1">In Stock</div>
                                        <div className="text-xs font-medium text-slate-400 uppercase tracking-widest">MOQ: 36 Units</div>
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Quantities (Bulk Discount Applied)</label>
                                        <div className="grid grid-cols-3 gap-3">
                                            {[36, 144, 500].map(q => (
                                                <button
                                                    key={q}
                                                    onClick={() => setQuantity(q)}
                                                    className={`py-3 rounded-xl border-2 font-bold transition-all ${quantity === q ? 'border-indigo-900 bg-indigo-900 text-white shadow-lg' : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-200'}`}
                                                >
                                                    {q}+
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <button
                                        onClick={handleAddToCart}
                                        className={`w-full py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 transition-all transform active:scale-95 ${isAdded ? 'bg-emerald-600 text-white shadow-xl' : 'bg-indigo-900 text-white hover:bg-slate-900 hover:shadow-2xl shadow-lg'
                                            }`}
                                    >
                                        {isAdded ? (
                                            <>
                                                <CheckCircle2 size={24} /> Added to Quote Cart
                                            </>
                                        ) : (
                                            <>
                                                <ShoppingCart size={24} /> Add to Quote Request
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* Trust Features */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-slate-50 rounded-lg text-indigo-900"><Truck size={20} /></div>
                                    <span className="text-xs font-bold text-slate-700 leading-tight">Nationwide Delivery</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-slate-50 rounded-lg text-indigo-900"><ShieldCheck size={20} /></div>
                                    <span className="text-xs font-bold text-slate-700 leading-tight">Quality Guaranteed</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-slate-50 rounded-lg text-indigo-900"><Zap size={20} /></div>
                                    <span className="text-xs font-bold text-slate-700 leading-tight">Express Options</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Additional Info Tabs Mockup */}
                <div className="mt-24 bg-slate-50 border-y border-slate-100 py-24">
                    <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-3 gap-16">
                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <Info size={20} className="text-indigo-900" /> Branding Specs
                            </h3>
                            <ul className="space-y-4 text-sm text-slate-600">
                                <li className="flex justify-between border-b border-slate-200 pb-2"><span>Methods</span><strong>Sublimation / Pad Print</strong></li>
                                <li className="flex justify-between border-b border-slate-200 pb-2"><span>Max Colors</span><strong>Full Color HD</strong></li>
                                <li className="flex justify-between border-b border-slate-200 pb-2"><span>Placement</span><strong>Wrap Around / Front</strong></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <Zap size={20} className="text-indigo-900" /> Physical Spec
                            </h3>
                            <ul className="space-y-4 text-sm text-slate-600">
                                <li className="flex justify-between border-b border-slate-200 pb-2"><span>Material</span><strong>Premium Ceramic</strong></li>
                                <li className="flex justify-between border-b border-slate-200 pb-2"><span>Capacity</span><strong>330ml Standard</strong></li>
                                <li className="flex justify-between border-b border-slate-200 pb-2"><span>Care</span><strong>Dishwasher Safe</strong></li>
                            </ul>
                        </div>
                        <div className="bg-indigo-900 p-8 rounded-3xl text-white shadow-2xl relative overflow-hidden">
                            <div className="absolute -right-4 -bottom-4 opacity-10 rotate-12"><ShoppingCart size={120} /></div>
                            <h3 className="text-xl font-bold mb-4 relative z-10">Need Custom Design?</h3>
                            <p className="text-indigo-100 text-sm mb-8 relative z-10 leading-relaxed">
                                Our in-house designers can help you recreate your corporate logo or create a unique pattern for your campaign.
                            </p>
                            <Link to="/contact" className="bg-white text-indigo-900 px-6 py-3 rounded-xl font-bold inline-block relative z-10 hover:scale-105 transition-transform">
                                Message Designer
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Related Products */}
                <div className="py-24 max-w-7xl mx-auto px-4">
                    <div className="flex items-center justify-between mb-12">
                        <h2 className="text-3xl font-bold text-slate-900">You May Also Like</h2>
                        <Link to="/products" className="text-indigo-900 font-bold hover:underline">View Catalog</Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {relatedProducts.map(product => (
                            <Link to={`/product/${product.handle}`} key={product.id} className="group cursor-pointer">
                                <div className="aspect-square bg-slate-50 rounded-2xl flex items-center justify-center p-8 mb-6 group-hover:bg-indigo-50 transition-colors border border-slate-100">
                                    <img src={product.image} alt={product.title} className="w-full h-full object-contain drop-shadow-lg group-hover:scale-105 transition-transform" />
                                </div>
                                <h4 className="text-lg font-bold text-slate-900 mb-1 line-clamp-1">{product.title}</h4>
                                <p className="text-indigo-600 font-bold">R{parseFloat(product.price).toFixed(2)}</p>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};

export default ProductDetail;
