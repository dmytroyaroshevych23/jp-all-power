'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ShieldCheck, Sparkles, RefreshCw, Calendar, Flame, Layers } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import BatteryHealthRing from '@/components/BatteryHealthRing';
import { testBatteries } from '@/lib/data';

export default function BatteryDetail() {
  const params = useParams();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const battery = testBatteries.find(b => b.id === params.id);

  if (!mounted) return null;

  if (!battery) {
    return (
      <div className="flex flex-col min-h-screen items-center justify-center bg-gray-50 text-gray-500">
        <p className="text-sm font-semibold">ไม่พบข้อมูลการสแกนแบตเตอรี่</p>
        <button onClick={() => router.back()} className="text-xs text-blue-600 font-bold mt-2 hover:underline">
          ย้อนกลับ
        </button>
      </div>
    );
  }

  // Sample history data
  const healthHistory = [
    { date: '12/05/2568', health: battery.health, desc: 'ตรวจสอบโดยช่างหน้างาน' },
    { date: '12/11/2567', health: battery.health + 4, desc: 'ตรวจสอบความดันเซลล์ประจำปี' },
    { date: '12/05/2567', health: battery.health + 7, desc: 'เปิดใช้งานลงทะเบียนแบตเตอรี่ครั้งแรก' }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 max-w-[480px] mx-auto shadow-md relative font-sans animate-fadeIn">
      <PageHeader title={battery.name} showBack={true} />

      <main className="p-4 flex flex-col gap-4">
        {/* Large Health Indicator SVG Ring */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col items-center">
          <BatteryHealthRing health={battery.health} size={150} />
          <h3 className="text-xs font-bold text-gray-400 mt-4">สุขภาพเซลล์รวมของแบตเตอรี่</h3>
        </div>

        {/* Technical Specification Summary Cards */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white p-3 rounded-2xl border border-gray-100 flex flex-col items-center text-center">
            <Layers className="text-blue-600 mb-1" size={18} />
            <span className="text-[9px] text-gray-400 font-medium">ชนิดแบตเตอรี่</span>
            <span className="text-[11px] font-bold text-gray-900 mt-0.5">{battery.type}</span>
          </div>
          <div className="bg-white p-3 rounded-2xl border border-gray-100 flex flex-col items-center text-center">
            <Sparkles className="text-blue-600 mb-1" size={18} />
            <span className="text-[9px] text-gray-400 font-medium">แรงดันไฟฟ้า</span>
            <span className="text-[11px] font-bold text-gray-900 mt-0.5">{battery.voltage}</span>
          </div>
          <div className="bg-white p-3 rounded-2xl border border-gray-100 flex flex-col items-center text-center">
            <Flame className="text-blue-600 mb-1" size={18} />
            <span className="text-[9px] text-gray-400 font-medium">ความจุเซลล์</span>
            <span className="text-[11px] font-bold text-gray-900 mt-0.5">{battery.capacity}</span>
          </div>
        </div>

        {/* Cycles Progress Indicator */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
          <div className="flex justify-between text-xs font-semibold text-gray-600 mb-1">
            <span>จำนวนรอบชาร์จ (Cycles)</span>
            <span>{battery.cycles} / 6,000 รอบ</span>
          </div>
          <div className="bg-gray-100 h-2.5 rounded-full overflow-hidden">
            <div className="bg-blue-600 h-full rounded-full" style={{ width: `${(battery.cycles / 6000) * 100}%` }}></div>
          </div>
          <p className="text-[10px] text-gray-400 mt-2">
            * สุขภาพแบตเตอรี่ LFP จะลดลงตามจำนวนรอบชาร์จที่ผ่านการทำปฏิกิริยาเคมี
          </p>
        </div>

        {/* Service and dates info */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-3 border-b border-gray-50 bg-gray-50/50">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider">วันสำคัญและการรับบริการ</h3>
          </div>
          <div className="divide-y divide-gray-50 text-xs font-semibold text-gray-700">
            <div className="p-3 flex justify-between items-center">
              <span className="text-gray-400 font-medium">วันที่เริ่มต้นเปิดประวัติ</span>
              <span>12 พ.ค. 2567</span>
            </div>
            <div className="p-3 flex justify-between items-center">
              <span className="text-gray-400 font-medium">การเข้าตรวจล่าสุด</span>
              <span>{battery.lastCheck}</span>
            </div>
            <div className="p-3 flex justify-between items-center">
              <span className="text-gray-400 font-medium">นัดหมายตรวจสุขภาพครั้งหน้า</span>
              <span className="text-blue-600 font-bold">{battery.nextCheck}</span>
            </div>
          </div>
        </div>

        {/* Diagnostics History List */}
        <section className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
          <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider mb-3">ประวัติการสแกนและผลทดสอบ</h3>
          <div className="flex flex-col gap-3">
            {healthHistory.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center bg-gray-50 p-3 rounded-xl border border-gray-100">
                <div>
                  <h4 className="text-xs font-bold text-gray-900">{item.desc}</h4>
                  <p className="text-[9px] text-gray-400 mt-0.5">สแกนเมื่อ: {item.date}</p>
                </div>
                <span className={`text-xs font-extrabold ${item.health >= 80 ? 'text-green-600' : 'text-orange-600'}`}>
                  {item.health}%
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Schedule a checkup CTA */}
        <button className="w-full bg-blue-600 text-white font-bold text-xs py-3.5 rounded-xl shadow-md hover:bg-blue-700 active:scale-95 transition mt-1 flex items-center justify-center gap-1.5">
          <Calendar size={16} /> นัดหมายตรวจเช็คสุขภาพแบตเตอรี่ฟรี
        </button>
      </main>
    </div>
  );
}
