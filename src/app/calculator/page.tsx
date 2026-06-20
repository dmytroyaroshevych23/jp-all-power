'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Calculator, Sun, Zap, HelpCircle, Battery, CarFront, ChevronRight } from 'lucide-react';
import BottomNav from '@/components/BottomNav';
import PageHeader from '@/components/PageHeader';

export default function CalculatorHome() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const tools = [
    { id: 'battery', name: 'คำนวณสเปคแบตเตอรี่', desc: 'แปลงค่าแรงดัน V, ความจุ Ah, ค่าน้ำหนัก, และความหนาแน่นพลังงาน Wh', icon: Battery, color: 'from-blue-600 to-indigo-700', href: '/calculator/battery' },
    { id: 'solar', name: 'คำนวณโหลดระบบโซลาร์', desc: 'ประมาณแผงโซลาร์, ความจุแบตเตอรี่, กำลังเครื่อง Inverter ให้แมตช์โหลดใช้ไฟ', icon: Sun, color: 'from-yellow-600 to-amber-700', href: '/calculator/solar' },
    { id: 'charger', name: 'คำนวณความเร็วเครื่องชาร์จ', desc: 'วิเคราะห์ระยะเวลาในการจ่ายไฟของกระแสชาร์จและขนาดสายไฟที่เซฟตี้', icon: Zap, color: 'from-green-600 to-emerald-700', href: '/calculator/charger' },
    { id: 'ev', name: 'คำนวณไฟสถานี EV', desc: 'เปรียบเทียบคำนวณค่าไฟฟ้าในการชาร์จไฟเข้ารถไฟฟ้าต่อชั่วโมงแบบ AC/DC', icon: CarFront, color: 'from-purple-600 to-violet-700', href: '/calculator/ev' }
  ];

  if (!mounted) return null;

  return (
    <div className="flex flex-col min-h-dvh bg-bg pb-20 max-w-[480px] mx-auto shadow-sm relative font-sans animate-fade-in">
      <PageHeader title="เครื่องมือคำนวณพลังงาน" showBack={false} />

      <main className="p-4 flex flex-col gap-4">
        {/* Helper Intro Banner */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex items-start gap-3">
          <Calculator className="text-primary flex-shrink-0 mt-0.5" size={20} />
          <div>
            <h3 className="text-xs font-bold text-slate-900 leading-snug">วิเคราะห์คำนวณกระแสและโหลดไฟฟ้า</h3>
            <p className="text-[10px] text-slate-500 mt-1 leading-relaxed">
              ช่วยออกแบบระบบแบตเตอรี่ ระบบชาร์จรถยนต์ไฟฟ้า EV และชุดแผงโซลาร์ออฟกริดเบื้องต้นด้วยสูตรคำนวณมาตรฐานวิศวกรรมไฟฟ้า
            </p>
          </div>
        </div>

        {/* Tools list grid menu */}
        <section className="flex flex-col gap-3.5">
          {tools.map(tool => {
            const IconComponent = tool.icon;
            return (
              <Link href={tool.href} key={tool.id} className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex items-center gap-4 transition hover:shadow-md active:scale-[0.99]">
                <div className="w-12 h-12 rounded-xl bg-bg flex items-center justify-center flex-shrink-0">
                  <IconComponent size={24} className="text-slate-700" />
                </div>
                <div className="flex-1">
                  <h4 className="text-xs font-bold text-slate-900">{tool.name}</h4>
                  <p className="text-[10px] text-slate-400 mt-1 leading-normal font-medium">{tool.desc}</p>
                </div>
                <ChevronRight className="text-slate-400" />
              </Link>
            );
          })}
        </section>
      </main>

      <BottomNav />
    </div>
  );
}
