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
                price: item.base_price_zar ? item.base_price_zar.toString() : '0.00'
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
