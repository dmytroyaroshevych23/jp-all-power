'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShieldCheck, Plus, CheckCircle, ChevronRight, FileText } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { testWarranties } from '@/lib/data';

export default function WarrantyList() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 max-w-[480px] mx-auto shadow-md relative font-sans animate-fadeIn">
      <PageHeader
        title="ประกันและสิทธิประโยชน์"
        showBack={true}
        rightElement={
          <button className="flex items-center gap-0.5 text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1.5 rounded-lg border border-blue-100">
            <Plus className="w-3.5 h-3.5" /> ลงทะเบียนเพิ่ม
          </button>
        }
      />

      <main className="p-4 flex flex-col gap-4">
        {/* Summary Card */}
        <div className="bg-gradient-to-br from-blue-600 to-indigo-850 text-white rounded-2xl p-4 shadow-sm border border-blue-500/20 flex items-center justify-between">
          <div>
            <span className="text-[9px] bg-white/20 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
              สถานะสิทธิประโยชน์สะสม
            </span>
            <h3 className="text-base font-extrabold mt-1.5">รายการประกันสินค้า: 5 รายการ</h3>
            <p className="text-[10px] text-blue-200 mt-0.5">สถานะเคลมงานปัจจุบัน: 0 รายการกำลังดำเนินเรื่อง</p>
          </div>
          <ShieldCheck size={40} className="text-white/80" />
        </div>

        {/* Warranties List */}
        <section>
          <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider mb-2.5">รายการสินค้าลงทะเบียนประกัน</h3>
          <div className="flex flex-col gap-3.5">
            {testWarranties.map(item => (
              <div key={item.id} className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-col gap-3.5">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[9px] bg-green-50 text-green-600 font-bold px-1.5 py-0.5 rounded">
                      ACTIVE (ปกติ)
                    </span>
                    <h4 className="text-xs font-bold text-gray-900 leading-snug mt-1.5">{item.product}</h4>
                    <p className="text-[10px] text-gray-500 mt-0.5">ซีเรียลนัมเบอร์: {item.serial}</p>
                  </div>
                  <FileText className="text-gray-300" size={24} />
                </div>

                <div className="border-t border-gray-50 pt-2.5 flex justify-between items-center text-[10px] text-gray-500">
                  <span>หมดอายุประกัน: {item.expiry}</span>
                  <span className="text-blue-600 font-bold">คุ้มครอง: {item.remaining} ({item.remainingPct}%)</span>
                </div>

                {/* Progress bar representing remaining percent */}
                <div className="bg-gray-100 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-blue-600 h-full rounded-full" style={{ width: `${item.remainingPct}%` }}></div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <Link href={`/warranty/${item.id}`} className="flex-1 bg-blue-50 text-blue-600 text-[10px] font-bold py-2 rounded-xl text-center hover:bg-blue-100 transition">
                    ดูรายละเอียดและสัญญากรมธรรม์
                  </Link>
                  <button className="bg-red-50 text-red-600 text-[10px] font-bold px-3 py-2 rounded-xl hover:bg-red-100 transition">
                    แจ้งเคลม
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
