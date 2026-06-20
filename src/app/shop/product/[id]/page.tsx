'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import { Heart, Share2, Shield, Truck, Download, ChevronRight, ShoppingBag } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { getProductById, type ProductItem } from '@/lib/api';
import { formatPrice } from '@/lib/utils';

export default function ProductDetail() {
  const params = useParams();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [qty, setQty] = useState(1);
  const [isLiked, setIsLiked] = useState(false);
  const [product, setProduct] = useState<ProductItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setMounted(true);
    if (params.id) {
      setLoading(true);
      getProductById(params.id as string).then(result => {
        setProduct(result ?? null);
        setLoading(false);
      });
    }
  }, [params.id]);

  if (!mounted) return null;

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen items-center justify-center bg-gray-50 text-gray-500">
        <p className="text-sm font-semibold">กำลังโหลด...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex flex-col min-h-screen items-center justify-center bg-gray-50 text-gray-500">
        <p className="text-sm font-semibold">ไม่พบข้อมูลสินค้า</p>
        <button onClick={() => router.back()} className="text-xs text-blue-600 font-bold mt-2 hover:underline">
          ย้อนกลับ
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-20 max-w-[480px] mx-auto shadow-md relative font-sans animate-fadeIn">
      <PageHeader
        title="รายละเอียดสินค้า"
        showBack={true}
        rightElement={
          <div className="flex items-center gap-1">
            <button onClick={() => setIsLiked(!isLiked)} className={`p-1.5 rounded-full transition ${isLiked ? 'text-red-500 bg-red-50' : 'text-gray-600 hover:bg-gray-100'}`}>
              <Heart size={20} fill={isLiked ? 'currentColor' : 'none'} />
            </button>
            <button className="p-1.5 rounded-full text-gray-600 hover:bg-gray-100 transition">
              <Share2 size={20} />
            </button>
          </div>
        }
      />

      {/* Main Image Banner */}
      <div className="w-full aspect-[4/3] bg-gradient-to-br from-slate-100 to-gray-200 flex items-center justify-center text-8xl shadow-inner relative">
        {product.category === 'battery' ? '🔋' : product.category === 'solar' ? '☀️' : '🔌'}
      </div>

      <main className="p-4 flex flex-col gap-4">
        {/* Basic Info */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          {product.badge && (
            <span className="bg-red-100 text-red-600 text-[9px] font-bold px-2 py-0.5 rounded-full">
              {product.badge}
            </span>
          )}
          <h1 className="text-base font-bold text-gray-900 mt-1.5 leading-snug">{product.name}</h1>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-xl font-black text-blue-600">{formatPrice(product.price)}</span>
            <span className="text-xs text-gray-400 font-medium">ผ่อนชำระเริ่มต้น ฿{(Math.round(product.price / 10)).toLocaleString()} / เดือน</span>
          </div>
          <div className="flex items-center gap-2 mt-2 pt-2 border-t border-gray-50 text-[10px] text-gray-500 font-semibold">
            <span>⭐ {product.rating} (35 รีวิว)</span>
            <span>•</span>
            <span className="text-green-600">มีสินค้าในสต็อก ({product.stock} ชิ้น)</span>
          </div>
        </div>

        {/* Highlights */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white p-3 rounded-2xl border border-gray-100 flex items-center gap-2">
            <Shield className="text-blue-600" size={18} />
            <div>
              <h4 className="text-[10px] font-bold text-gray-900">รับประกันโดยตรง</h4>
              <p className="text-[9px] text-gray-500">นานสูงสุดถึง 3-5 ปี</p>
            </div>
          </div>
          <div className="bg-white p-3 rounded-2xl border border-gray-100 flex items-center gap-2">
            <Truck className="text-blue-600" size={18} />
            <div>
              <h4 className="text-[10px] font-bold text-gray-900">จัดส่งฟรีทั่วไทย</h4>
              <p className="text-[9px] text-gray-500">ภายใน 1-3 วันทำการ</p>
            </div>
          </div>
        </div>

        {/* Technical Specs */}
        {product.specs && (
          <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-3 border-b border-gray-50 bg-gray-50/50">
              <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider">ข้อมูลเฉพาะทางเทคนิค</h3>
            </div>
            <div className="p-3 grid grid-cols-2 gap-2 text-xs">
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key} className="border-b border-gray-50 pb-1">
                  <span className="text-gray-400 block text-[9px]">{key}</span>
                  <span className="text-gray-900 font-bold text-[11px]">{value}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Product Documents */}
        <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-3 border-b border-gray-50 bg-gray-50/50">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider">เอกสารดาวน์โหลด</h3>
          </div>
          <div className="divide-y divide-gray-50">
            <a href="#" className="p-3 flex justify-between items-center hover:bg-gray-50 transition text-xs font-bold text-gray-700">
              <div className="flex items-center gap-2">
                <Download size={16} className="text-blue-600" />
                <span>คู่มือการใช้งานภาษาไทย.pdf</span>
              </div>
              <ChevronRight size={14} className="text-gray-400" />
            </a>
            <a href="#" className="p-3 flex justify-between items-center hover:bg-gray-50 transition text-xs font-bold text-gray-700">
              <div className="flex items-center gap-2">
                <Download size={16} className="text-blue-600" />
                <span>ใบรับประกันและคู่มือแนะนำระบบ.pdf</span>
              </div>
              <ChevronRight size={14} className="text-gray-400" />
            </a>
          </div>
        </section>
      </main>

      {/* Sticky Bottom Actions Bar */}
      <footer className="fixed bottom-0 left-50 transform translateX-50 w-full max-w-[480px] bg-white border-t border-gray-100 p-3 flex items-center justify-between gap-3 z-50">
        {/* Quantity control */}
        <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-gray-50 flex-shrink-0 h-10">
          <button
            onClick={() => setQty(prev => Math.max(1, prev - 1))}
            className="px-3 text-sm font-bold text-gray-600 hover:bg-gray-100 active:bg-gray-200"
          >
            -
          </button>
          <span className="px-3 text-xs font-bold text-gray-900 w-10 text-center">{qty}</span>
          <button
            onClick={() => setQty(prev => prev + 1)}
            className="px-3 text-sm font-bold text-gray-600 hover:bg-gray-100 active:bg-gray-200"
          >
            +
          </button>
        </div>

        {/* Add to Cart */}
        <button className="flex-1 bg-blue-600 text-white font-bold text-xs py-3 rounded-xl flex items-center justify-center gap-2 shadow-md hover:bg-blue-700 active:scale-95 transition h-10">
          <ShoppingBag size={16} />
          เพิ่มลงตะกร้าสินค้า
        </button>
      </footer>
    </div>
  );
}
