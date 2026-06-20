'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShoppingCart, Search, ChevronRight, Battery, Zap, Sun, Plug, Star } from 'lucide-react';
import BottomNav from '@/components/BottomNav';
import PageHeader from '@/components/PageHeader';
import { getProducts, type ProductItem } from '@/lib/api';
import { formatPrice } from '@/lib/utils';

export default function Shop() {
  const [mounted, setMounted] = useState(false);
  const [promoIndex, setPromoIndex] = useState(0);
  const [bestSellers, setBestSellers] = useState<ProductItem[]>([]);
  const [newArrivals, setNewArrivals] = useState<ProductItem[]>([]);

  const promos = [
    { title: 'โปรโมชั่นสุดคุ้ม! ลดทันที 10% ทุกแบตเตอรี่', desc: 'รับประกันยาวนาน 3-5 ปี ส่งฟรีทั่วประเทศ', color: 'from-blue-600 to-indigo-800' },
    { title: 'Home Charger 7kW พร้อมติดตั้งฟรี', desc: 'ปลอดภัย มาตรฐาน PEA/MEA สำหรับรถ EV ของคุณ', color: 'from-green-600 to-teal-800' },
    { title: 'แผงโซลาร์เซลล์ MONO Half-Cell ราคาพิเศษ', desc: 'เพิ่มประสิทธิภาพการผลิตไฟ ส่งฟรีทั่วไทย', color: 'from-orange-600 to-amber-800' }
  ];

  useEffect(() => {
    setMounted(true);
    async function load() {
      const [best, news] = await Promise.all([
        getProducts({ badge: 'ขายดี' }),
        getProducts({ badge: 'มาใหม่' }),
      ]);
      setBestSellers(best);
      setNewArrivals(news);
    }
    load();
    const interval = setInterval(() => {
      setPromoIndex(prev => (prev + 1) % promos.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [promos.length]);

  const ProductIcon = ({ category, size = 28 }: { category: string; size?: number }) => {
    switch (category) {
      case 'battery': return <Battery size={size} />;
      case 'solar': return <Sun size={size} />;
      default: return <Plug size={size} />;
    }
  };

  const categories = [
    { id: 'battery', name: 'แบตเตอรี่', count: 32, icon: Battery, href: '/shop/battery' },
    { id: 'ev', name: 'อุปกรณ์ EV', count: 18, icon: Zap, href: '/shop/ev' },
    { id: 'solar', name: 'ระบบโซลาร์', count: 15, icon: Sun, href: '/shop/solar' },
    { id: 'tools', name: 'เครื่องมือ/BMS', count: 12, icon: Plug, href: '/shop/tools' }
  ];

  if (!mounted) return null;

  return (
    <div className="flex flex-col min-h-dvh bg-slate-50 pb-20 max-w-[480px] mx-auto shadow-sm relative font-sans animate-fade-in">
      <PageHeader
        title="ร้านค้าพลังงาน"
        showBack={false}
        rightElement={
          <Link href="/cart" className="relative p-1.5 hover:bg-slate-100 rounded-full text-gray-700 transition block">
            <ShoppingCart size={22} />
            <span className="absolute top-0.5 right-0.5 bg-primary text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white">
              3
            </span>
          </Link>
        }
      />

      <main className="p-4 flex flex-col gap-4">
        {/* Search Bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="ค้นหาแบตเตอรี่, โซลาร์, อุปกรณ์ชาร์จ..."
            className="w-full bg-white pl-10 pr-4 py-2.5 rounded-2xl border border-slate-100 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-primary transition"
          />
          <Search size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
        </div>

        {/* Promo Slider */}
        <div className="relative h-32 rounded-2xl overflow-hidden shadow-sm">
          {promos.map((promo, idx) => (
            <div
              key={idx}
              className={`absolute inset-0 bg-gradient-to-br ${promo.color} text-white p-4 flex flex-col justify-between transition-opacity duration-500 ${
                idx === promoIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <div>
                <span className="text-[9px] bg-white/20 px-2 py-0.5 rounded font-bold">แคมเปญพิเศษ</span>
                <h3 className="text-sm font-bold mt-1.5 leading-snug">{promo.title}</h3>
                <p className="text-[10px] text-white/80 mt-0.5">{promo.desc}</p>
              </div>
              <button className="bg-white text-slate-900 text-[10px] font-bold px-3 py-1.5 rounded-lg w-fit">
                ช้อปเลย
              </button>
            </div>
          ))}
          {/* Indicators */}
          <div className="absolute bottom-3 right-4 z-20 flex gap-1.5">
            {promos.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setPromoIndex(idx)}
                className={`w-1.5 h-1.5 rounded-full transition-all ${idx === promoIndex ? 'bg-white w-3' : 'bg-white/40'}`}
              ></button>
            ))}
          </div>
        </div>

        {/* Categories Grid */}
        <section>
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-2.5">หมวดหมู่สินค้า</h3>
          <div className="grid grid-cols-2 gap-3">
            {categories.map(cat => {
              const Icon = cat.icon;
              return (
                <Link href={cat.href} key={cat.id} className="bg-white p-3 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3 transition active:scale-95">
                  <Icon size={24} />
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{cat.name}</h4>
                    <p className="text-[9px] text-slate-500 mt-0.5">{cat.count} รายการ</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Best Sellers */}
        <section>
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider">สินค้าขายดี</h3>
            <Link href="/shop/battery" className="text-xs font-bold text-primary hover:underline">
              ดูทั้งหมด
            </Link>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-none snap-x">
            {bestSellers.map(product => (
              <Link href={`/shop/product/${product.id}`} key={product.id} className="bg-white rounded-2xl p-3 border border-slate-100 shadow-sm flex flex-col justify-between min-w-[140px] max-w-[140px] snap-start hover:shadow-sm">
                <div>
                  <div className="w-full aspect-square rounded-xl bg-slate-50 flex items-center justify-center text-3xl mb-2 relative">
                    <span className="absolute top-1 left-1 bg-error text-white text-[8px] font-bold px-1.5 py-0.5 rounded">
                      HOT
                    </span>
                    <ProductIcon category={product.category} />
                  </div>
                  <h4 className="text-[11px] font-bold text-slate-900 line-clamp-2">{product.name}</h4>
                </div>
                <div className="mt-2 pt-2 border-t border-gray-50 flex flex-col">
                  <span className="text-xs font-bold text-primary">{formatPrice(product.price)}</span>
                  <span className="text-[9px] text-slate-400 mt-0.5 flex items-center gap-0.5"><Star size={10} fill="#F59E0B" color="#F59E0B" /> {product.rating}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* New Arrivals */}
        <section>
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider">สินค้ามาใหม่</h3>
            <Link href="/shop/battery" className="text-xs font-bold text-primary hover:underline">
              ดูทั้งหมด
            </Link>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-none snap-x">
            {newArrivals.map(product => (
              <Link href={`/shop/product/${product.id}`} key={product.id} className="bg-white rounded-2xl p-3 border border-slate-100 shadow-sm flex flex-col justify-between min-w-[140px] max-w-[140px] snap-start hover:shadow-sm">
                <div>
                  <div className="w-full aspect-square rounded-xl bg-slate-50 flex items-center justify-center text-3xl mb-2 relative">
                    <span className="absolute top-1 left-1 bg-energy text-white text-[8px] font-bold px-1.5 py-0.5 rounded">
                      NEW
                    </span>
                    <ProductIcon category={product.category} />
                  </div>
                  <h4 className="text-[11px] font-bold text-slate-900 line-clamp-2">{product.name}</h4>
                </div>
                <div className="mt-2 pt-2 border-t border-gray-50 flex flex-col">
                  <span className="text-xs font-bold text-primary">{formatPrice(product.price)}</span>
                  <span className="text-[9px] text-slate-400 mt-0.5 flex items-center gap-0.5"><Star size={10} fill="#F59E0B" color="#F59E0B" /> {product.rating}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}
