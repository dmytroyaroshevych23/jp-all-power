'use client';

import { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { testProducts } from '@/lib/data';
import { formatPrice } from '@/lib/utils';

export default function BatteryCalculator() {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState('wh'); // wh, runtime
  
  // Tab 1 state: Wh = V * Ah
  const [volts, setVolts] = useState(48);
  const [ah, setAh] = useState(200);

  // Tab 2 state: Runtime = Wh / Load
  const [calcWh, setCalcWh] = useState(9600);
  const [loadWatts, setLoadWatts] = useState(1000);

  useEffect(() => {
    setMounted(true);
  }, []);

  const totalWh = volts * ah;
  const totalKwh = totalWh / 1000;

  const runtimeHours = loadWatts > 0 ? (calcWh / loadWatts).toFixed(1) : '0.0';

  if (!mounted) return null;

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 max-w-[480px] mx-auto shadow-md relative font-sans animate-fadeIn">
      <PageHeader title="คำนวณสเปคแบตเตอรี่" showBack={true} />

      {/* Tabs selector */}
      <div className="flex bg-white border-b border-gray-100 sticky top-14 z-30">
        {[
          { id: 'wh', name: 'คำนวณค่า Wh/kWh' },
          { id: 'runtime', name: 'คำนวณชั่วโมงใช้งาน' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 text-xs font-bold py-3 text-center transition border-b-2 ${
              activeTab === tab.id
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            {tab.name}
          </button>
        ))}
      </div>

      <main className="p-4 flex flex-col gap-4">
        {activeTab === 'wh' ? (
          <>
            {/* Input fields */}
            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col gap-3">
              <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider mb-1">กรอกข้อมูลแรงดันและความจุ</h3>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-gray-500">แรงดันไฟฟ้าก้อนแบตเตอรี่ (V) *</label>
                <input
                  type="number"
                  value={volts}
                  onChange={(e) => setVolts(Number(e.target.value))}
                  placeholder="เช่น 12, 24, 48, 72"
                  className="w-full bg-gray-50 border border-gray-200 text-xs font-medium p-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-600"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-gray-500">ความจุแบตเตอรี่ (Ah) *</label>
                <input
                  type="number"
                  value={ah}
                  onChange={(e) => setAh(Number(e.target.value))}
                  placeholder="เช่น 50, 100, 200"
                  className="w-full bg-gray-50 border border-gray-200 text-xs font-medium p-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-600"
                />
              </div>
            </div>

            {/* Results Output Panel */}
            <div className="bg-gradient-to-br from-blue-600 to-indigo-800 text-white rounded-2xl p-5 shadow-lg flex flex-col items-center text-center">
              <span className="text-[9px] bg-white/20 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                ผลลัพธ์กำลังงานสะสมทั้งหมด
              </span>
              <h2 className="text-2xl font-black mt-3 leading-none">{totalWh.toLocaleString()} Wh</h2>
              <p className="text-xs font-bold text-blue-200 mt-1">เท่ากับประมาณ: {totalKwh.toFixed(2)} kWh (หน่วยไฟ)</p>
            </div>

            {/* Practical Runtime Examples */}
            <section className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
              <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider mb-3">เปรียบเทียบระยะเวลาเปิดอุปกรณ์เครื่องใช้ไฟฟ้า (ที่ 80% DoD)</h3>
              <div className="flex flex-col gap-2.5 text-xs font-medium text-gray-700">
                <div className="flex justify-between border-b border-gray-50 pb-1.5">
                  <span>หลอดไฟ (10W)</span>
                  <span className="text-blue-600 font-bold">เปิดได้ประมาณ {Math.round((totalWh * 0.8) / 10)} ชม.</span>
                </div>
                <div className="flex justify-between border-b border-gray-50 pb-1.5">
                  <span>พัดลมระบายอากาศ (50W)</span>
                  <span className="text-blue-600 font-bold">เปิดได้ประมาณ {Math.round((totalWh * 0.8) / 50)} ชม.</span>
                </div>
                <div className="flex justify-between border-b border-gray-50 pb-1.5">
                  <span>ตู้เย็นขนาดเล็ก (150W)</span>
                  <span className="text-blue-600 font-bold">เปิดได้ประมาณ {Math.round((totalWh * 0.8) / 150)} ชม.</span>
                </div>
                <div className="flex justify-between pb-0.5">
                  <span>แอร์อินเวอร์เตอร์ (1000W)</span>
                  <span className="text-blue-600 font-bold">เปิดได้ประมาณ {((totalWh * 0.8) / 1000).toFixed(1)} ชม.</span>
                </div>
              </div>
            </section>
          </>
        ) : (
          <>
            {/* Input tab 2 */}
            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col gap-3">
              <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider mb-1">กรอกข้อมูลขนาดและกำลังเครื่องใช้ไฟฟ้า</h3>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-gray-500">กำลังพลังงานสะสมของแบตเตอรี่ที่มี (Wh) *</label>
                <input
                  type="number"
                  value={calcWh}
                  onChange={(e) => setCalcWh(Number(e.target.value))}
                  placeholder="เช่น 1200, 4800, 9600"
                  className="w-full bg-gray-50 border border-gray-200 text-xs font-medium p-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-600"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-gray-500">กำลังไฟของโหลดอุปกรณ์รวมทั้งหมด (W) *</label>
                <input
                  type="number"
                  value={loadWatts}
                  onChange={(e) => setLoadWatts(Number(e.target.value))}
                  placeholder="เช่น 100, 500, 1500"
                  className="w-full bg-gray-50 border border-gray-200 text-xs font-medium p-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-600"
                />
              </div>
            </div>

            {/* Output tab 2 */}
            <div className="bg-gradient-to-br from-green-600 to-emerald-800 text-white rounded-2xl p-5 shadow-lg flex flex-col items-center text-center">
              <span className="text-[9px] bg-white/20 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                ระยะเวลาเปิดใช้ไฟฟ้าโดยประมาณ
              </span>
              <h2 className="text-2xl font-black mt-3 leading-none">{runtimeHours} ชั่วโมง</h2>
              <p className="text-xs font-bold text-green-200 mt-1">ที่กำลังดึงโหลดเฉลี่ย {loadWatts.toLocaleString()}W เสถียร</p>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
