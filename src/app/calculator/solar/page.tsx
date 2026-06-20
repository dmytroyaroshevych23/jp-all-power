'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sun, CheckCircle, RefreshCw, Layers } from 'lucide-react';
import PageHeader from '@/components/PageHeader';

export default function SolarCalculator() {
  const [mounted, setMounted] = useState(false);
  const [appliances, setAppliances] = useState([
    { id: 'lamp', name: 'หลอดไฟ LED 10W', watts: 10, count: 5, active: true },
    { id: 'tv', name: 'ทีวี Smart TV 100W', watts: 100, count: 1, active: true },
    { id: 'fridge', name: 'ตู้เย็นประหยัดไฟ 150W', watts: 150, count: 1, active: true },
    { id: 'wifi', name: 'เราเตอร์อินเทอร์เน็ต 10W', watts: 10, count: 1, active: true }
  ]);
  const [hours, setHours] = useState(8);

  useEffect(() => {
    setMounted(true);
  }, []);

  const totalWatts = appliances
    .filter(a => a.active)
    .reduce((acc, item) => acc + (item.watts * item.count), 0);

  const dailyEnergyWh = totalWatts * hours;

  // System recommendations calculation math
  const solarPanelsNeeded = Math.ceil((dailyEnergyWh / 4.5) / 550); // assume 4.5 hours peak sun hour, 550W panel
  const recommendedBatteryAh = Math.ceil((dailyEnergyWh / 48) * 1.25); // 48V system, 80% DoD buffer

  if (!mounted) return null;

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 max-w-[480px] mx-auto shadow-md relative font-sans animate-fadeIn">
      <PageHeader title="คำนวณโหลดระบบโซลาร์" showBack={true} />

      <main className="p-4 flex flex-col gap-4">
        {/* Step 1: Appliances Selection */}
        <section className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col gap-3">
          <div className="flex justify-between items-center border-b border-gray-50 pb-2">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider">1. เลือกเครื่องใช้ไฟฟ้า</h3>
            <span className="text-[10px] text-blue-600 font-bold">กำลังรวม: {totalWatts}W</span>
          </div>

          <div className="flex flex-col gap-2.5">
            {appliances.map((app, idx) => (
              <div key={app.id} className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={app.active}
                    onChange={(e) => {
                      const val = e.target.checked;
                      setAppliances(prev => prev.map((a, i) => i === idx ? { ...a, active: val } : a));
                    }}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-xs font-semibold text-gray-700">{app.name}</span>
                </div>
                <div className="flex items-center gap-1.5 border border-gray-200 rounded-lg overflow-hidden bg-gray-50">
                  <button
                    onClick={() => {
                      setAppliances(prev => prev.map((a, i) => i === idx ? { ...a, count: Math.max(1, a.count - 1) } : a));
                    }}
                    className="px-2 py-0.5 text-xs font-bold text-gray-600 hover:bg-gray-100"
                  >
                    -
                  </button>
                  <span className="px-2 text-[10px] font-bold text-gray-900 w-5 text-center">{app.count}</span>
                  <button
                    onClick={() => {
                      setAppliances(prev => prev.map((a, i) => i === idx ? { ...a, count: a.count + 1 } : a));
                    }}
                    className="px-2 py-0.5 text-xs font-bold text-gray-600 hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Daily hours slider */}
          <div className="flex flex-col gap-1.5 border-t border-gray-50 pt-3 mt-1">
            <div className="flex justify-between text-[10px] font-bold text-gray-500">
              <span>ชั่วโมงเปิดใช้งานเฉลี่ย / วัน</span>
              <span className="text-blue-600 font-extrabold">{hours} ชั่วโมง</span>
            </div>
            <input
              type="range"
              min={1}
              max={24}
              value={hours}
              onChange={(e) => setHours(Number(e.target.value))}
              className="w-full h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>
        </section>

        {/* Energy usage card result */}
        <div className="bg-gradient-to-br from-indigo-900 to-slate-950 text-white rounded-2xl p-4 shadow-sm border border-slate-800 flex justify-between items-center">
          <div>
            <span className="text-[9px] bg-indigo-500/20 text-indigo-400 border border-indigo-500/10 px-2 py-0.5 rounded font-bold">
              ความต้องการพลังงานต่อวัน
            </span>
            <h3 className="text-lg font-black mt-2">{dailyEnergyWh.toLocaleString()} Wh</h3>
            <p className="text-[10px] text-slate-400 mt-0.5">คิดเป็นหน่วยไฟฟ้า: {(dailyEnergyWh / 1000).toFixed(2)} หน่วย/วัน</p>
          </div>
          <Sun className="text-yellow-500 w-10 h-10 flex-shrink-0 animate-spin" style={{ animationDuration: '10s' }} />
        </div>

        {/* Recommended solar component package list */}
        <section className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-col gap-3">
          <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider mb-0.5">ชุดอุปกรณ์ที่แนะนำเพื่อความคุ้มค่า</h3>

          <div className="flex flex-col gap-2.5 text-xs font-semibold text-gray-700">
            <div className="flex justify-between border-b border-gray-50 pb-1.5">
              <span>ขนาดแผงโซลาร์เซลล์รวม</span>
              <span className="text-blue-600 font-bold">550W × {solarPanelsNeeded} แผง</span>
            </div>
            <div className="flex justify-between border-b border-gray-50 pb-1.5">
              <span>ขนาดแบตเตอรี่เก็บไฟ (LFP 48V)</span>
              <span className="text-blue-600 font-bold">48V {recommendedBatteryAh}Ah</span>
            </div>
            <div className="flex justify-between border-b border-gray-50 pb-1.5">
              <span>กำลังวัตต์ Inverter แนะนำ</span>
              <span className="text-blue-600 font-bold">{totalWatts > 1000 ? '3000W' : '1000W - 1500W'} 48V</span>
            </div>
          </div>

          <Link href="/shop" className="w-full bg-blue-600 text-white text-xs font-bold py-3 rounded-xl shadow-md text-center hover:bg-blue-700 transition mt-2">
            ดูจัดหาชุดอุปกรณ์ประกอบสำเร็จรูป
          </Link>
        </section>
      </main>
    </div>
  );
}
