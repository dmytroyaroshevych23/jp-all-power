'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Trash2, ShoppingBag, ArrowLeft, Ticket } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { testProducts } from '@/lib/data';
import { formatPrice } from '@/lib/utils';

export default function Cart() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [cartItems, setCartItems] = useState([
    { product: testProducts[0], qty: 1 },
    { product: testProducts[1], qty: 2 }
  ]);

  useEffect(() => {
    setMounted(true);
  }, []);

  const updateQty = (idx: number, delta: number) => {
    setCartItems(prev => prev.map((item, i) => {
      if (i === idx) {
        return { ...item, qty: Math.max(1, item.qty + delta) };
      }
      return item;
    }));
  };

  const removeItem = (idx: number) => {
    setCartItems(prev => prev.filter((_, i) => i !== idx));
  };

  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.qty), 0);
  const shipping = 0; // Free shipping
  const discount = subtotal > 15000 ? 1000 : 0;
  const total = subtotal - discount + shipping;

  if (!mounted) return null;

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 max-w-[480px] mx-auto shadow-md relative font-sans animate-fadeIn">
      <PageHeader title="ตะกร้าสินค้า" showBack={true} />

      <main className="p-4 flex flex-col gap-4 flex-1">
        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <ShoppingBag size={48} strokeWidth={1.5} className="mb-2" />
            <p className="text-sm font-semibold">ตะกร้าของคุณยังว่างอยู่</p>
            <Link href="/shop" className="bg-blue-600 text-white text-xs font-bold px-5 py-2.5 rounded-xl mt-4 inline-block">
              ไปช้อปปิ้งเลย
            </Link>
          </div>
        ) : (
          <>
            {/* Cart Items List */}
            <div className="flex flex-col gap-3">
              {cartItems.map((item, idx) => (
                <div key={item.product.id} className="bg-white p-3 rounded-2xl border border-gray-100 shadow-sm flex gap-3 items-center">
                  <div className="w-16 h-16 rounded-xl bg-gray-50 flex items-center justify-center text-4xl flex-shrink-0">
                    {item.product.category === 'battery' ? '🔋' : '🔌'}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xs font-bold text-gray-900 leading-snug line-clamp-1">{item.product.name}</h3>
                    <p className="text-xs font-bold text-blue-600 mt-1">{formatPrice(item.product.price)}</p>

                    <div className="flex items-center justify-between mt-2">
                      {/* Qty controls */}
                      <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-gray-50">
                        <button
                          onClick={() => updateQty(idx, -1)}
                          className="px-2 py-0.5 text-xs font-bold text-gray-600 hover:bg-gray-100"
                        >
                          -
                        </button>
                        <span className="px-3 text-[11px] font-bold text-gray-900 w-8 text-center">{item.qty}</span>
                        <button
                          onClick={() => updateQty(idx, 1)}
                          className="px-2 py-0.5 text-xs font-bold text-gray-600 hover:bg-gray-100"
                        >
                          +
                        </button>
                      </div>

                      {/* Delete */}
                      <button onClick={() => removeItem(idx)} className="text-red-500 p-1.5 hover:bg-red-50 rounded-full transition">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Coupon Code */}
            <div className="bg-white p-3 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-2">
              <Ticket size={18} className="text-blue-600" />
              <input
                type="text"
                placeholder="กรอกโค้ดส่วนลด..."
                className="flex-1 bg-gray-50 border-none outline-none text-xs font-medium px-2 py-1.5 rounded-lg"
              />
              <button className="bg-blue-600 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg">
                ใช้งาน
              </button>
            </div>

            {/* Price Summary */}
            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col gap-2 mt-auto">
              <div className="flex justify-between text-xs font-medium text-gray-500">
                <span>ยอดรวมสินค้า</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-xs font-medium text-red-500">
                  <span>ส่วนลดพิเศษ</span>
                  <span>-{formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-xs font-medium text-gray-500">
                <span>ค่าบริการจัดส่ง</span>
                <span className="text-green-600">ฟรี</span>
              </div>
              <div className="border-t border-gray-50 pt-2.5 mt-1 flex justify-between items-baseline">
                <span className="text-sm font-bold text-gray-900">ยอดรวมทั้งหมด</span>
                <span className="text-base font-black text-blue-600">{formatPrice(total)}</span>
              </div>
              <button className="w-full bg-blue-600 text-white font-bold text-xs py-3 rounded-xl shadow-md hover:bg-blue-700 active:scale-95 transition mt-2">
                ดำเนินการชำระเงิน
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
