export interface SEOData {
  title: string;
  description: string;
  h1: string;
  canonical?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ServiceDetail {
  title: string;
  description: string;
  icon: string;
}

export interface CollectionPageData {
  slug: string;
  keyword: string;
  title: string;
  description: string;
  content: string;
}

export interface Product {
  id: string;
  title: string;
  handle: string;
  description: string;
  image: string;
  price: string;
  isFeatured?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}