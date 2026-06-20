'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Plus, ChevronRight, Activity, Battery, Zap, AlertTriangle } from 'lucide-react';
import BottomNav from '@/components/BottomNav';
import PageHeader from '@/components/PageHeader';
import BatteryHealthRing from '@/components/BatteryHealthRing';
import { testBatteries } from '@/lib/data';

export default function BatteryDashboard() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Compute average health
  const totalHealth = testBatteries.reduce((acc, b) => acc + b.health, 0);
  const avgHealth = Math.round(totalHealth / testBatteries.length);

  const getHealthStatusText = (health: number) => {
    if (health >= 80) return 'สุขภาพแบตเตอรี่ดีเยี่ยม';
    if (health >= 60) return 'สุขภาพปานกลาง ควรตรวจสอบ';
    return 'ควรพิจารณาเปลี่ยนแบตเตอรี่';
  };

  const getHealthStatusColor = (health: number) => {
    if (health >= 80) return 'text-battery-good';
    if (health >= 60) return 'text-battery-warn';
    return 'text-battery-bad';
  };

  if (!mounted) return null;

  return (
    <div className="flex flex-col min-h-dvh bg-bg pb-20 max-w-[480px] mx-auto shadow-sm relative font-sans animate-fade-in">
      <PageHeader
        title="แบตเตอรี่ของฉัน"
        showBack={false}
        rightElement={
            <button className="flex items-center gap-0.5 text-xs font-bold text-primary bg-primary-50 px-2.5 py-1.5 rounded-lg border border-blue-100">
            <Plus size={14} /> เพิ่มแบตเตอรี่
          </button>
        }
      />

      <main className="p-4 flex flex-col gap-4">
        {/* Overall Health Ring Panel */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex flex-col items-center text-center">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-3.5">ภาพรวมสุขภาพแบตเตอรี่ทั้งหมด</h3>
          <BatteryHealthRing health={avgHealth} size={130} />
          <p className={`text-xs font-bold mt-3.5 ${getHealthStatusColor(avgHealth)}`}>
            {getHealthStatusText(avgHealth)}
          </p>
          <p className="text-[10px] text-slate-400 mt-0.5 leading-relaxed max-w-[280px]">
            อ้างอิงจากการสแกนและตรวจเช็คแรงดันของเซลล์แบตเตอรี่ ล่าสุดเมื่อวันที่ 12/05/2568
          </p>
        </div>

        {/* Warning Alert if any battery health is critical */}
        {testBatteries.some(b => b.health < 75) && (
          <div className="bg-error/10 text-battery-bad border border-red-100 rounded-2xl p-4 flex gap-3 items-start animate-pulse">
            <AlertTriangle size={20} className="flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold">แจ้งเตือนระบบสุขภาพแบตเตอรี่!</h4>
              <p className="text-[10px] text-red-500 mt-1 leading-relaxed">
                พบเซลล์แบตเตอรี่ {testBatteries.find(b => b.health < 75)?.name} ต่ำกว่าเกณฑ์มาตรฐาน (74%) ควรนัดหมายช่างเทคนิคเพื่อตรวจเช็คทันที
              </p>
            </div>
          </div>
        )}

        {/* Battery List */}
        <section>
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-2.5">รายการแบตเตอรี่</h3>
          <div className="flex flex-col gap-3">
            {testBatteries.map(battery => (
              <div key={battery.id} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between transition hover:shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-primary-50 text-primary flex items-center justify-center">
                    <Battery size={22} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 leading-snug">{battery.name}</h4>
                    <p className="text-[10px] text-slate-500 mt-0.5">ประเภท: {battery.type} | ความจุ: {battery.capacity}</p>
                    <p className="text-[9px] text-slate-400 mt-1">เช็คล่าสุดเมื่อ: {battery.lastCheck}</p>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-1.5">
                  <div className="flex items-baseline gap-0.5">
                    <span className={`text-base font-black ${battery.health >= 80 ? 'text-battery-good' : battery.health >= 60 ? 'text-battery-warn' : 'text-battery-bad'}`}>
                      {battery.health}
                    </span>
                    <span className="text-[9px] font-bold text-slate-400">%</span>
                  </div>
                  <Link href={`/battery/${battery.id}`} className="text-[10px] font-bold text-primary flex items-center gap-0.5 hover:underline">
                    รายละเอียด <ChevronRight size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}
