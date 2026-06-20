'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import { ArrowUpDown, SlidersHorizontal, Search, ShoppingCart, Battery, Sun, Plug, Star } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { getProducts, type ProductItem } from '@/lib/api';
import { formatPrice } from '@/lib/utils';

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'battery': return Battery;
    case 'solar': return Sun;
    default: return Plug;
  }
};

export default function CategoryProducts() {
  const params = useParams();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTech, setSelectedTech] = useState('ทั้งหมด');
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [sortBy, setSortBy] = useState('popular'); // popular, low-high, high-low

  useEffect(() => {
    setMounted(true);
    getProducts({ category: params.category as string }).then(setProducts);
  }, [params.category]);

  const category = params.category as string;

  // Translate category key to Thai
  const getCategoryName = (cat: string) => {
    switch (cat) {
      case 'battery': return 'แบตเตอรี่';
      case 'ev': return 'อุปกรณ์ EV';
      case 'solar': return 'ระบบโซลาร์';
      case 'tools': return 'เครื่องมือและ BMS';
      default: return 'สินค้าทั้งหมด';
    }
  };

  const filteredProducts = products
    .filter(p => {
      const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      if (selectedTech === 'ทั้งหมด') return matchSearch;
      return matchSearch && p.name.includes(selectedTech);
    })
    .sort((a, b) => {
      if (sortBy === 'low-high') return a.price - b.price;
      if (sortBy === 'high-low') return b.price - a.price;
      return b.rating - a.rating; // default: popular
    });

  if (!mounted) return null;

  return (
    <div className="flex flex-col min-h-dvh bg-bg max-w-[480px] mx-auto shadow-md relative font-sans animate-fade-in">
      <PageHeader
        title={getCategoryName(category)}
        showBack={true}
        rightElement={
          <Link href="/cart" className="relative p-1.5 hover:bg-slate-100 rounded-full text-gray-700 block">
            <ShoppingCart size={22} />
          </Link>
        }
      />

      {/* Filter and Search Bar */}
      <div className="bg-white border-b border-slate-100 p-4 sticky top-14 z-30 flex flex-col gap-3">
        {/* Search */}
        <div className="relative">
          <input
            type="text"
            placeholder={`ค้นหาในหมวดหมู่ ${getCategoryName(category)}...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 pl-10 pr-4 py-2 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-primary transition"
          />
          <Search size={14} className="absolute left-3.5 top-3 text-slate-400" />
        </div>

        {/* Filters and Sort */}
        <div className="flex items-center justify-between gap-2">
          {/* Tech Type Chips */}
          {category === 'battery' && (
            <div className="flex gap-1.5 overflow-x-auto scrollbar-none py-1">
              {['ทั้งหมด', 'LiFePO4', 'LTO'].map(tech => (
                <button
                  key={tech}
                  onClick={() => setSelectedTech(tech)}
                  className={`text-[10px] font-bold px-3 py-1.5 rounded-full whitespace-nowrap transition border ${
                    selectedTech === tech
                      ? 'bg-primary border-primary text-white shadow-sm'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {tech}
                </button>
              ))}
            </div>
          )}

          {/* Sort Selector */}
          <div className="flex items-center gap-1 ml-auto">
            <button
              onClick={() => setSortBy(prev => prev === 'low-high' ? 'high-low' : prev === 'high-low' ? 'popular' : 'low-high')}
              className="flex items-center gap-1 text-[10px] font-bold bg-slate-50 border border-slate-200 text-slate-600 px-3 py-1.5 rounded-xl hover:bg-slate-100 transition"
            >
              <ArrowUpDown size={12} />
              {sortBy === 'popular' ? 'ยอดนิยม' : sortBy === 'low-high' ? 'ราคา: ต่ำ-สูง' : 'ราคา: สูง-ต่ำ'}
            </button>
          </div>
        </div>
      </div>

      <main className="p-4">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 text-slate-400">
            <p className="text-sm font-semibold">ไม่พบสินค้าในหมวดหมู่นี้</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3.5">
            {filteredProducts.map(product => {
              const CategoryIcon = getCategoryIcon(product.category);
              return (
                <div key={product.id} className="bg-white rounded-2xl p-3 border border-slate-100 shadow-sm flex flex-col justify-between hover:shadow-md transition">
                  <Link href={`/shop/product/${product.id}`} className="block">
                    <div className="w-full aspect-square rounded-xl bg-slate-50 flex items-center justify-center mb-2 relative">
                      {product.badge && (
                        <span className={`absolute top-1.5 left-1.5 text-[8px] font-bold px-1.5 py-0.5 rounded text-white ${
                          product.badge === 'ขายดี' ? 'bg-red-500' : 'bg-green-500'
                        }`}>
                          {product.badge}
                        </span>
                      )}
                      <CategoryIcon size={32} />
                    </div>
                    <h4 className="text-xs font-bold text-slate-900 leading-snug line-clamp-2 h-8">{product.name}</h4>
                    <p className="text-[9px] text-slate-400 font-semibold mt-1">{category}</p>
                  </Link>

                  <div className="mt-3 pt-3 border-t border-gray-50 flex flex-col gap-2">
                    <div className="flex justify-between items-baseline">
                      <span className="text-xs font-bold text-primary">{formatPrice(product.price)}</span>
                      <span className="text-[10px] text-slate-500 font-bold flex items-center gap-0.5">
                        <Star size={10} className="fill-yellow-400 text-yellow-400" /> {product.rating}
                      </span>
                    </div>
                    <button className="w-full bg-primary text-white text-[10px] font-bold py-2 rounded-xl hover:bg-blue-700 brightness-110 transition active:scale-95">
                      เพิ่มลงตะกร้า
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
