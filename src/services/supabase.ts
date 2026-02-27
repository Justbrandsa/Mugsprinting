import { createClient } from '@supabase/supabase-js';
import { Product } from '../types';

const rawUrl = import.meta.env.VITE_SUPABASE_URL || '';
// Ensure protocol is present
const supabaseUrl = rawUrl && !rawUrl.startsWith('http') ? `https://${rawUrl}` : rawUrl;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

const createClientSafe = () => {
    try {
        if (!supabaseUrl || supabaseUrl === 'your-supabase-url' || !supabaseAnonKey || supabaseAnonKey === 'your-supabase-anon-key') {
            return null;
        }
        return createClient(supabaseUrl, supabaseAnonKey);
    } catch (e) {
        console.error('Failed to initialize Supabase:', e);
        return null;
    }
};

export const supabase = createClientSafe() as any;

export interface PaginatedProducts {
    products: Product[];
    hasNextPage: boolean;
    endCursor: string | null;
}

const ITEMS_PER_PAGE = 20;

export async function getProducts(cursor: string | null = null, searchTerm: string = ''): Promise<PaginatedProducts> {
    try {
        const page = cursor ? parseInt(cursor, 10) : 0;
        const from = page * ITEMS_PER_PAGE;
        const to = from + ITEMS_PER_PAGE - 1;

        if (!supabase) {
            console.warn('Supabase not initialized. Using empty products.');
            return { products: [], hasNextPage: false, endCursor: null };
        }

        let query = supabase
            .from('products')
            .select('*', { count: 'exact' });

        // Filter for mugs and cups by default or use searchTerm
        if (searchTerm.trim()) {
            const cleanSearch = searchTerm.trim();
            query = query.or(`name.ilike.%${cleanSearch}%,description.ilike.%${cleanSearch}%`);
        } else {
            // Default filter for mugs and cups if no search term
            query = query.or('name.ilike.%mug%,name.ilike.%cup%');
        }

        const { data, count, error } = await query
            .range(from, to)
            .order('id', { ascending: true });

        if (error) {
            console.error('Supabase Error:', error);
            throw error;
        }

        const products: Product[] = (data || []).map(item => {
            const title = item.name || 'Untitled Product';
            return {
                id: item.id.toString(),
                title: title,
                handle: item.handle || title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                description: item.description || '',
                image: item.image_url || 'https://picsum.photos/seed/placeholder/400/400',
                price: item.base_price_zar ? item.base_price_zar.toString() : '0.00',
                isFeatured: item.is_featured || false
            };
        });

        const hasNextPage = count ? from + products.length < count : false;
        const nextCursor = hasNextPage ? (page + 1).toString() : null;

        return {
            products,
            hasNextPage,
            endCursor: nextCursor
        };
    } catch (error) {
        console.error('Error fetching Supabase products:', error);
        return { products: [], hasNextPage: false, endCursor: null };
    }
}

export async function getFeaturedProducts(limit: number = 6): Promise<Product[]> {
    try {
        if (!supabase) return [];

        const { data, error } = await supabase
            .from('products')
            .select('*')
            .eq('is_featured', true)
            .limit(limit);

        if (error) throw error;

        return (data || []).map(item => ({
            id: item.id.toString(),
            title: item.name || 'Untitled Product',
            handle: item.handle || (item.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            description: item.description || '',
            image: item.image_url || 'https://picsum.photos/seed/placeholder/400/400',
            price: item.base_price_zar ? item.base_price_zar.toString() : '0.00',
            isFeatured: true
        }));
    } catch (error) {
        console.error('Error fetching featured products:', error);
        return [];
    }
}
export async function getRandomProducts(limit: number = 6): Promise<Product[]> {
    try {
        if (!supabase) return [];

        // Filter for mugs and cups specifically
        const { data, error } = await supabase
            .from('products')
            .select('*')
            .or('name.ilike.%mug%,name.ilike.%cup%')
            .limit(limit * 3); // Fetch more to allow for better randomization

        if (error) throw error;

        // Shuffle and take limit
        const shuffled = (data || []).sort(() => 0.5 - Math.random());
        return shuffled.slice(0, limit).map(item => ({
            id: item.id.toString(),
            title: item.name || 'Untitled Product',
            handle: item.handle || (item.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            description: item.description || '',
            image: item.image_url || 'https://picsum.photos/seed/placeholder/400/400',
            price: item.base_price_zar ? item.base_price_zar.toString() : '0.00',
            isFeatured: item.is_featured || false
        }));
    } catch (error) {
        console.error('Error fetching random products:', error);
        return [];
    }
}
export async function getProductsByKeyword(keyword: string, limit: number = 4): Promise<Product[]> {
    try {
        if (!supabase) return [];

        const { data, error } = await supabase
            .from('products')
            .select('*')
            .ilike('name', `%${keyword}%`)
            .limit(limit);

        if (error) throw error;

        return (data || []).map(item => ({
            id: item.id.toString(),
            title: item.name || 'Untitled Product',
            handle: item.handle || (item.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            description: item.description || '',
            image: item.image_url || 'https://picsum.photos/seed/placeholder/400/400',
            price: item.base_price_zar ? item.base_price_zar.toString() : '0.00',
            isFeatured: item.is_featured || false
        }));
    } catch (error) {
        console.error(`Error fetching products for keyword ${keyword}:`, error);
        return [];
    }
}
export async function getProductByHandle(handle: string): Promise<Product | null> {
    try {
        if (!supabase) return null;

        const { data, error } = await supabase
            .from('products')
            .select('*')
            .eq('handle', handle)
            .single();

        if (error) {
            console.error('Error fetching product by handle:', error);
            return null;
        }

        if (!data) return null;

        return {
            id: data.id.toString(),
            title: data.name || 'Untitled Product',
            handle: data.handle || (data.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            description: data.description || '',
            image: data.image_url || 'https://picsum.photos/seed/placeholder/400/400',
            price: data.base_price_zar ? data.base_price_zar.toString() : '0.00',
            isFeatured: data.is_featured || false
        };
    } catch (error) {
        console.error('Error in getProductByHandle:', error);
        return null;
    }
}

export async function updateProduct(id: string, updates: Partial<Product>): Promise<boolean> {
    try {
        if (!supabase) return false;

        const dbUpdates: any = {};
        if (updates.title) dbUpdates.name = updates.title;
        if (updates.description) dbUpdates.description = updates.description;
        if (updates.price) dbUpdates.base_price_zar = parseFloat(updates.price);
        if (updates.isFeatured !== undefined) dbUpdates.is_featured = updates.isFeatured;

        const { error } = await supabase
            .from('products')
            .update(dbUpdates)
            .eq('id', id);

        if (error) {
            console.error('Error updating product:', error);
            return false;
        }
        return true;
    } catch (error) {
        console.error('Error in updateProduct:', error);
        return false;
    }
}
