'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Bell, ChevronRight, Award, Zap, BookOpen, Video, Calculator, HelpCircle, Battery, Sun, Plug, Sparkles, TrendingUp } from 'lucide-react';
import BottomNav from '@/components/BottomNav';
import { currentUser, testRepairs, testNotifications } from '@/lib/data';
import { getProducts } from '@/lib/api';
import { formatPrice } from '@/lib/utils';

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [promoProducts, setPromoProducts] = useState<any[]>([]);

  useEffect(() => {
    setMounted(true);
    getProducts({ badge: 'ขายดี', limit: 5 }).then(setPromoProducts);
  }, []);

  const activeRepair = testRepairs.find(r => r.status !== 'completed');
  const unreadNotificationsCount = testNotifications.filter(n => !n.read).length;

  if (!mounted) return null;

  const categoryIcon = (cat: string) => {
    switch (cat) {
      case 'battery': return <Battery size={32} className="text-primary" />;
      case 'solar': return <Sun size={32} className="text-warning" />;
      default: return <Plug size={32} className="text-primary" />;
    }
  };

  return (
    <div className="flex flex-col min-h-dvh bg-bg pb-[calc(76px+env(safe-area-inset-bottom))] max-w-[480px] mx-auto">
      {/* Header */}
      <header className="sticky top-0 z-50 flex items-center justify-between px-4 h-14 bg-white/95 backdrop-blur-sm border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center justify-center w-9 h-9 font-bold rounded-full bg-primary-50 text-primary">
            สช
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-semibold text-slate-900">{currentUser.name}</span>
              <span className="flex items-center gap-0.5 px-1.5 py-0.5 text-[9px] font-bold text-white rounded bg-gradient-to-r from-slate-400 to-slate-500">
                <Award size={8} /> SILVER
              </span>
            </div>
            <div className="text-[11px] font-medium text-slate-500">
              คะแนนสะสม: <span className="font-bold text-amber-600">{currentUser.points.toLocaleString()} แต้ม</span>
            </div>
          </div>
        </div>
        <Link href="/notifications" className="relative p-1.5 transition rounded-full text-slate-600 hover:bg-slate-100">
          <Bell size={22} />
          {unreadNotificationsCount > 0 && (
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-error rounded-full border-2 border-white"></span>
          )}
        </Link>
      </header>

      {/* Main Content */}
      <main className="flex flex-col gap-5 p-4">
        {/* Battery Health Banner */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white p-5 shadow-lg border border-white/5">
          <div className="absolute -top-4 -right-4 opacity-[0.08]">
            <Zap size={140} />
          </div>
          <div className="flex items-start justify-between mb-3">
            <div>
              <span className="inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-white/10 text-slate-300 border border-white/10">
                My Vehicle
              </span>
              <h2 className="mt-1.5 text-base font-bold text-white">{currentUser.vehicle}</h2>
              <p className="mt-0.5 text-[11px] text-slate-400">แบตเตอรี่ชนิด Lithium LFP</p>
            </div>
            <div className="flex flex-col items-end">
              <div className="flex items-baseline gap-0.5">
                <span className="text-2xl font-black text-primary-300">85</span>
                <span className="text-xs font-bold text-slate-400">%</span>
              </div>
              <span className="px-1.5 py-0.5 text-[9px] rounded bg-battery-good/20 text-battery-good border border-battery-good/20">
                สุขภาพดี
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between pt-3 mt-3 text-[10px] border-t border-white/10 text-slate-500">
            <div>ตรวจเช็คล่าสุด: <span className="text-slate-300">12/05/2568</span></div>
            <div>เช็คครั้งถัดไป: <span className="font-semibold text-primary-300">12/11/2568</span></div>
          </div>
        </div>

        {/* Latest Repair Status */}
        {activeRepair && (
          <div className="p-4 bg-white border rounded-2xl border-slate-100">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-500">ติดตามงานซ่อม</span>
              <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-primary-50 text-primary">
                กำลังดำเนินงาน
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900">{activeRepair.product}</h3>
                <p className="mt-0.5 text-xs text-slate-500">รหัสใบรับซ่อม: {activeRepair.id}</p>
              </div>
              <Link href={`/repair/${activeRepair.id}`} className="flex items-center gap-0.5 text-xs font-bold hover:underline text-primary">
                ดูสถานะ <ChevronRight size={14} />
              </Link>
            </div>
            <div className="overflow-hidden rounded-full mt-3 h-2 bg-primary-50">
              <div className="h-full rounded-full bg-primary" style={{ width: `${(activeRepair.progress / 7) * 100}%` }}></div>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <section>
          <h3 className="mb-2 text-xs font-black tracking-wider uppercase text-slate-400">เมนูลัด</h3>
          <div className="grid grid-cols-2 gap-3">
            <Link href="/knowledge" className="flex items-center gap-3 p-3.5 transition bg-white border border-slate-100 rounded-2xl active:scale-[0.97]">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary-50 text-primary">
                <BookOpen size={20} />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900">ศูนย์ความรู้</h4>
                <p className="mt-0.5 text-[10px] text-slate-500">ศึกษาข้อมูลแบต</p>
              </div>
            </Link>
            <Link href="/courses" className="flex items-center gap-3 p-3.5 transition bg-white border border-slate-100 rounded-2xl active:scale-[0.97]">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-purple-50 text-purple-600">
                <Video size={20} />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900">คอร์สอบรม</h4>
                <p className="mt-0.5 text-[10px] text-slate-500">เรียนรู้งาน DIY</p>
              </div>
            </Link>
            <Link href="/calculator" className="flex items-center gap-3 p-3.5 transition bg-white border border-slate-100 rounded-2xl active:scale-[0.97]">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-energy-50 text-energy">
                <Calculator size={20} />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900">คำนวณแบต</h4>
                <p className="mt-0.5 text-[10px] text-slate-500">คำนวณแรงดัน/Ah</p>
              </div>
            </Link>
            <Link href="/ai" className="flex items-center gap-3 p-3.5 transition bg-white border border-slate-100 rounded-2xl active:scale-[0.97]">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-amber-50 text-amber-600">
                <Sparkles size={20} />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900">AI ผู้ช่วย</h4>
                <p className="mt-0.5 text-[10px] text-slate-500">ปรึกษาปัญหา 24 ชม.</p>
              </div>
            </Link>
          </div>
        </section>

        {/* Promotions */}
        <section>
          <h3 className="mb-2 text-xs font-black tracking-wider uppercase text-slate-400">ข่าวสารและโปรโมชั่น</h3>
          <div className="flex gap-3 pb-1 overflow-x-auto snap-x">
            <div className="relative flex flex-col justify-between h-32 min-w-[260px] p-4 text-white rounded-2xl bg-gradient-to-r from-primary to-primary-700 snap-start overflow-hidden">
              <div className="relative z-10">
                <span className="px-2 py-0.5 text-[9px] font-bold bg-white/20 rounded-full">โปรสุดคุ้ม</span>
                <h4 className="mt-1.5 text-sm font-bold">แบตเตอรี่ LFP ลด 10% ทุกรุ่น</h4>
                <p className="mt-0.5 text-[10px] text-white/70">รับประกันนาน 3 ปีเต็ม</p>
              </div>
              <button className="relative z-10 px-3 py-1.5 text-[10px] font-bold rounded-lg w-fit bg-white text-primary-700">
                ดูรายละเอียด
              </button>
              <TrendingUp size={80} className="absolute -bottom-2 -right-2 text-white/10" />
            </div>
            <div className="relative flex flex-col justify-between h-32 min-w-[260px] p-4 text-white rounded-2xl bg-gradient-to-r from-energy to-energy-700 snap-start overflow-hidden">
              <div className="relative z-10">
                <span className="px-2 py-0.5 text-[9px] font-bold bg-white/20 rounded-full">สินค้าใหม่</span>
                <h4 className="mt-1.5 text-sm font-bold">Home Charger 7kW + ติดตั้ง</h4>
                <p className="mt-0.5 text-[10px] text-white/70">ปลอดภัย ได้มาตรฐาน PEA/MEA</p>
              </div>
              <button className="relative z-10 px-3 py-1.5 text-[10px] font-bold rounded-lg w-fit bg-white text-energy-700">
                สั่งซื้อเลย
              </button>
              <Zap size={80} className="absolute -bottom-2 -right-2 text-white/10" />
            </div>
          </div>
        </section>

        {/* Recommended Products */}
        <section>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs font-black tracking-wider uppercase text-slate-400">สินค้าแนะนำ</h3>
            <Link href="/shop" className="text-xs font-bold text-primary hover:underline">
              ดูทั้งหมด
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {promoProducts.map(product => (
              <Link href={`/shop/product/${product.id}`} key={product.id} className="flex flex-col justify-between p-3 transition bg-white border border-slate-100 rounded-2xl hover:shadow-md active:scale-[0.98]">
                <div>
                  <div className="flex items-center justify-center w-full mb-2 bg-slate-50 aspect-square rounded-xl">
                    {categoryIcon(product.category)}
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 line-clamp-2">{product.name}</h4>
                  <p className="mt-0.5 text-[10px] text-slate-400">{product.category}</p>
                </div>
                <div className="flex items-center justify-between pt-2 mt-2 border-t border-slate-50">
                  <span className="text-xs font-bold text-primary">{formatPrice(product.price)}</span>
                  <span className="flex items-center gap-0.5 text-[10px] font-bold text-amber-500">
                    <TrendingUp size={10} /> {product.rating}
                  </span>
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
