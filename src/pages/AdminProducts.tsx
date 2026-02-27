import React, { useState, useEffect } from 'react';
import { getProducts, updateProduct } from '../services/supabase';
import { Product } from '../types';
import { SEO } from '../components/SEO';
import { Search, Star, Save, RefreshCw, LayoutDashboard, Package } from 'lucide-react';

const AdminProducts = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [saving, setSaving] = useState<string | null>(null);

    const fetchAllProducts = async () => {
        setLoading(true);
        // Using getProducts with a large limit or loop to get more if needed
        const data = await getProducts(null, searchTerm);
        setProducts(data.products);
        setLoading(false);
    };

    useEffect(() => {
        fetchAllProducts();
    }, [searchTerm]);

    const handleToggleFeatured = async (product: Product) => {
        setSaving(product.id);
        const success = await updateProduct(product.id, { isFeatured: !product.isFeatured });
        if (success) {
            setProducts(prev => prev.map(p =>
                p.id === product.id ? { ...p, isFeatured: !p.isFeatured } : p
            ));
        }
        setSaving(null);
    };

    return (
        <>
            <SEO title="Product Management | Admin" description="Manage homepage featured products and catalog." />

            <div className="min-h-screen bg-slate-50 pt-24 pb-12">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                        <div>
                            <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
                                <LayoutDashboard className="text-indigo-900" /> Catalog Management
                            </h1>
                            <p className="text-slate-500 mt-2">Toggle products to appear in the "Featured Selection" on the homepage.</p>
                        </div>

                        <div className="relative max-w-md w-full">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                            <input
                                type="text"
                                placeholder="Search products..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-900 outline-none"
                            />
                        </div>
                    </div>

                    <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-slate-900 text-white">
                                    <tr>
                                        <th className="px-6 py-4 font-bold text-sm uppercase tracking-wider uppercase">Product</th>
                                        <th className="px-6 py-4 font-bold text-sm uppercase tracking-wider uppercase">Details</th>
                                        <th className="px-6 py-4 font-bold text-sm uppercase tracking-wider uppercase">Status</th>
                                        <th className="px-6 py-4 font-bold text-sm uppercase tracking-wider uppercase text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {loading ? (
                                        [...Array(5)].map((_, i) => (
                                            <tr key={i} className="animate-pulse">
                                                <td className="px-6 py-4"><div className="h-12 w-12 bg-slate-100 rounded-lg"></div></td>
                                                <td className="px-6 py-4"><div className="h-4 bg-slate-100 rounded w-48 mb-2"></div><div className="h-3 bg-slate-100 rounded w-24"></div></td>
                                                <td className="px-6 py-4"><div className="h-6 bg-slate-100 rounded w-20"></div></td>
                                                <td className="px-6 py-4 text-right"><div className="h-10 w-24 bg-slate-100 rounded-xl inline-block"></div></td>
                                            </tr>
                                        ))
                                    ) : (
                                        products.map(product => (
                                            <tr key={product.id} className="hover:bg-slate-50 transition-colors">
                                                <td className="px-6 py-4">
                                                    <div className="h-14 w-14 bg-slate-50 rounded-xl border border-slate-100 p-2">
                                                        <img src={product.image} alt={product.title} className="w-full h-full object-contain" />
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="font-bold text-slate-900 line-clamp-1">{product.title}</div>
                                                    <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider">ID: {product.uuid || product.id}</div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    {product.isFeatured ? (
                                                        <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 px-3 py-1 rounded-full text-xs font-bold border border-amber-100">
                                                            <Star size={12} fill="currentColor" /> Featured
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-500 px-3 py-1 rounded-full text-xs font-bold border border-slate-200">
                                                            <Package size={12} /> Standard
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <button
                                                        onClick={() => handleToggleFeatured(product)}
                                                        disabled={saving === product.id}
                                                        className={`px-5 py-2 rounded-xl font-bold text-sm transition-all flex items-center gap-2 ml-auto ${product.isFeatured
                                                                ? 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                                                : 'bg-indigo-900 text-white hover:bg-slate-900 shadow-md hover:shadow-lg'
                                                            }`}
                                                    >
                                                        {saving === product.id ? (
                                                            <RefreshCw size={16} className="animate-spin" />
                                                        ) : (
                                                            <>
                                                                {product.isFeatured ? 'Remove Featured' : 'Make Featured'}
                                                            </>
                                                        )}
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default AdminProducts;
