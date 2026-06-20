import { getSupabase } from './supabase';
import type { Database } from './supabase-types';

// ============ Mapped Types (pages expect these shapes) ============

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  warranty: string;
  rating: number;
  reviews: number;
  specs: Record<string, string>;
  badge: string;
}

export interface ArticleItem {
  id: string;
  title: string;
  category: string;
  readTime: string;
  views: number;
  date: string;
  content: string;
}

export interface CourseItem {
  id: string;
  title: string;
  lessons: number;
  duration: string;
  price: number;
  students: number;
  rating: number;
  ratingCount: number;
  level: string;
  instructor: string;
  description: string;
  hasCertificate: boolean;
  free: boolean;
}

// ============ Category translations ============

const catTh: Record<string, string> = {
  battery: 'แบตเตอรี่',
  ev: 'อุปกรณ์ EV',
  solar: 'โซลาร์',
  tools: 'เครื่องมือ',
};

const enFromTh: Record<string, string> = Object.fromEntries(
  Object.entries(catTh).map(([k, v]) => [v, k])
);

// ============ API Functions ============

export async function getProducts(options?: { category?: string; badge?: string; limit?: number }): Promise<ProductItem[]> {
  let query = getSupabase().from('products').select('*').eq('is_active', true).order('created_at', { ascending: false });

  if (options?.category) {
    query = query.eq('category', options.category);
  }

  if (options?.limit) {
    query = query.limit(options.limit);
  }

  const { data, error } = await query;

  if (error) {
    console.error('getProducts error:', error.message);
    return [];
  }

  let items = (data || []).map(mapProduct);

  if (options?.badge) {
    items = items.filter(p => p.badge === options.badge);
  }

  return items;
}

export async function getProductById(id: string): Promise<ProductItem | null> {
  const { data, error } = await getSupabase().from('products').select('*').eq('id', id).single();
  if (error || !data) return null;
  return mapProduct(data);
}

export async function getProductBySku(sku: string): Promise<ProductItem | null> {
  const { data, error } = await getSupabase().from('products').select('*').eq('sku', sku).single();
  if (error || !data) return null;
  return mapProduct(data);
}

function mapProduct(p: Database['public']['Tables']['products']['Row']): ProductItem {
  return {
    id: p.id,
    name: p.name_th,
    category: catTh[p.category] || p.category,
    price: p.price,
    stock: p.stock,
    warranty: p.warranty_months ? `${Math.floor(p.warranty_months / 12)} ปี` : '',
    rating: p.rating || 0,
    reviews: p.review_count || 0,
    specs: (p.specs as Record<string, string>) || {},
    badge: p.badge || '',
  };
}

// ============ Articles ============

export async function getArticles(options?: { category?: string; limit?: number }): Promise<ArticleItem[]> {
  let query = getSupabase().from('articles').select('*').eq('is_published', true).order('read_count', { ascending: false });

  if (options?.category) {
    const mappedCat = Object.keys(catTh).find(k => catTh[k] === options.category) || options.category;
    query = query.eq('category', mappedCat);
  }

  if (options?.limit) {
    query = query.limit(options.limit);
  }

  const { data, error } = await query;
  if (error) {
    console.error('getArticles error:', error.message);
    return [];
  }

  return (data || []).map(mapArticle);
}

export async function getArticleById(id: string): Promise<ArticleItem | null> {
  const { data, error } = await getSupabase().from('articles').select('*').eq('id', id).single();
  if (error || !data) return null;
  return mapArticle(data);
}

function mapArticle(a: Database['public']['Tables']['articles']['Row']): ArticleItem {
  const thCat = catTh[a.category] || a.category;
  return {
    id: a.id,
    title: a.title_th,
    category: thCat,
    readTime: '5 นาที',
    views: a.read_count || 0,
    date: new Date(a.created_at).toLocaleDateString('th-TH', { day: '2-digit', month: '2-digit', year: 'numeric' }),
    content: a.content || '',
  };
}

// ============ Courses ============

export async function getCourses(options?: { category?: string; limit?: number }): Promise<CourseItem[]> {
  let query = getSupabase().from('courses').select('*').eq('is_published', true).order('created_at', { ascending: false });

  if (options?.limit) {
    query = query.limit(options.limit);
  }

  const { data, error } = await query;
  if (error) {
    console.error('getCourses error:', error.message);
    return [];
  }

  return (data || []).map(mapCourse);
}

export async function getCourseById(id: string): Promise<CourseItem | null> {
  const { data, error } = await getSupabase().from('courses').select('*').eq('id', id).single();
  if (error || !data) return null;
  return mapCourse(data);
}

const levelMap: Record<string, string> = {
  beginner: 'เริ่มต้น',
  intermediate: 'กลาง',
  advanced: 'สูง',
};

function mapCourse(c: Database['public']['Tables']['courses']['Row']): CourseItem {
  return {
    id: c.id,
    title: c.title_th,
    lessons: c.lesson_count || 0,
    duration: c.duration_hours ? `${c.duration_hours} ชม.` : '',
    price: c.price,
    students: c.student_count || 0,
    rating: c.rating || 0,
    ratingCount: c.student_count || 0,
    level: (c.category && levelMap[c.category]) || c.category || 'เริ่มต้น',
    instructor: 'วิศวกร JP All Power',
    description: c.description || '',
    hasCertificate: true,
    free: c.is_free,
  };
}
