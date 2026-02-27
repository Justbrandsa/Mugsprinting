import React, { useEffect, useState } from 'react';
import { SEO } from '../components/SEO';
import { getProducts } from '../services/supabase';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { ShoppingCart, CheckCircle2, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

const Products = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const [hasNextPage, setHasNextPage] = useState(false);
    const [cursor, setCursor] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState(() => {
        const params = new URLSearchParams(window.location.search);
        return params.get('search') || '';
    });
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const { addToCart } = useCart();
    const [addedItems, setAddedItems] = useState<Set<string>>(new Set());

    // Handle debouncing search term
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(searchTerm);
        }, 500);
        return () => clearTimeout(timer);
    }, [searchTerm]);

    const fetchProducts = async (isLoadMore = false) => {
        if (isLoadMore) setLoadingMore(true);
        else setLoading(true);

        const data = await getProducts(isLoadMore ? cursor : null, debouncedSearch);

        if (isLoadMore) {
            setProducts(prev => [...prev, ...data.products]);
        } else {
            setProducts(data.products);
        }

        setHasNextPage(data.hasNextPage);
        setCursor(data.endCursor);
        setLoading(false);
        setLoadingMore(false);
    };

    useEffect(() => {
        fetchProducts();
    }, [debouncedSearch]);

    const handleAddToCart = (product: Product) => {
        addToCart(product, 36); // Default MOQ
        setAddedItems(prev => new Set(prev).add(product.id));
        setTimeout(() => {
            setAddedItems(prev => {
                const next = new Set(prev);
                next.delete(product.id);
                return next;
            });
        }, 2000);
    };

    return (
        <>
            <SEO
                title="Corporate Mug Catalog | Bulk Mugs South Africa"
                description="Browse our catalog of premium corporate mugs available for bulk printing and wholesale orders. Add to your quote cart today."
            />

            <section className="py-20 bg-slate-50 border-b border-slate-100">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Our <span className="text-indigo-900">Mug Catalog</span></h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10">
                        Select the perfect mug for your corporate branding. Add items to your quote cart to receive specialized bulk pricing.
                    </p>

                    <div className="max-w-md mx-auto relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search mugs, cups, or colors..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-indigo-900 focus:border-transparent outline-none transition-all text-slate-900"
                        />
                    </div>
                </div>
            </section>

            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    {loading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                                <div key={i} className="animate-pulse">
                                    <div className="bg-slate-200 aspect-square rounded-2xl mb-4"></div>
                                    <div className="h-4 bg-slate-200 rounded w-3/4 mb-2"></div>
                                    <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                                {products.map(product => (
                                    <div key={product.id} className="group border border-slate-100 rounded-2xl overflow-hidden hover:shadow-xl transition-all bg-white flex flex-col">
                                        <Link to={`/product/${product.handle}`} className="relative aspect-square overflow-hidden bg-slate-50 p-6">
                                            <img
                                                src={product.image}
                                                alt={product.title}
                                                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 mix-blend-multiply"
                                                referrerPolicy="no-referrer"
                                            />
                                        </Link>
                                        <div className="p-6 flex flex-col flex-grow">
                                            <Link to={`/product/${product.handle}`} className="block">
                                                <h3 className="font-bold text-slate-900 mb-2 text-lg line-clamp-2 hover:text-indigo-900 transition-colors">{product.title}</h3>
                                            </Link>
                                            <p className="text-sm text-slate-500 mb-6 line-clamp-3 flex-grow">{product.description}</p>

                                            <div className="mt-auto">
                                                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                                                    MOQ: 36 Units
                                                </div>
                                                <button
                                                    onClick={() => handleAddToCart(product)}
                                                    disabled={addedItems.has(product.id)}
                                                    className={`w-full py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${addedItems.has(product.id)
                                                        ? 'bg-emerald-100 text-emerald-700'
                                                        : 'bg-indigo-50 text-indigo-900 hover:bg-indigo-900 hover:text-white'
                                                        }`}
                                                >
                                                    {addedItems.has(product.id) ? (
                                                        <>
                                                            <CheckCircle2 size={18} /> Added to Quote
                                                        </>
                                                    ) : (
                                                        <>
                                                            <ShoppingCart size={18} /> Add to Quote
                                                        </>
                                                    )}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {hasNextPage && (
                                <div className="mt-16 text-center">
                                    <button
                                        onClick={() => fetchProducts(true)}
                                        disabled={loadingMore}
                                        className="bg-white border-2 border-indigo-900 text-indigo-900 px-8 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-all disabled:opacity-50"
                                    >
                                        {loadingMore ? 'Loading More...' : 'Load More Products'}
                                    </button>
                                </div>
                            )}
                        </>
                    )}

                    <div className="mt-8 text-center">
                        <Link to="/request-quote" className="inline-flex items-center gap-2 bg-indigo-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-indigo-950 transition-all shadow-lg">
                            <ShoppingCart size={20} /> View Quote Cart & Checkout
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Products;