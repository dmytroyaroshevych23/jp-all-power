'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { CheckCircle2, ChevronRight, MessageSquare, AlertCircle, Wrench, ShieldCheck, ChevronDown, Check } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { testRepairs } from '@/lib/data';
import { formatPrice } from '@/lib/utils';

export default function RepairDetail() {
  const params = useParams();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [showQuoteDetail, setShowQuoteDetail] = useState(true);
  const [quoteStatus, setQuoteStatus] = useState<'pending' | 'approved' | 'rejected'>('pending');

  useEffect(() => {
    setMounted(true);
  }, []);

  const repair = testRepairs.find(r => r.id === params.id);

  if (!mounted) return null;

  if (!repair) {
    return (
      <div className="flex flex-col min-h-screen items-center justify-center bg-gray-50 text-gray-500">
        <p className="text-sm font-semibold">ไม่พบข้อมูลใบรับซ่อม</p>
        <button onClick={() => router.back()} className="text-xs text-blue-600 font-bold mt-2 hover:underline">
          ย้อนกลับ
        </button>
      </div>
    );
  }

  const steps = [
    { id: 1, name: 'รับงานซ่อมแล้ว', desc: 'ได้รับสินค้าและออกใบรับซ่อมเรียบร้อย' },
    { id: 2, name: 'กำลังตรวจเช็ค', desc: 'ช่างกำลังทำการตรวจสอบหาสาเหตุอาการเสีย' },
    { id: 3, name: 'เสนอราคาซ่อม', desc: 'ส่งใบเสนอราคาให้ลูกค้าพิจารณาอนุมัติ' },
    { id: 4, name: 'กำลังดำเนินการซ่อม', desc: 'ช่างกำลังดำเนินการซ่อมแซมและเปลี่ยนอะไหล่' },
    { id: 5, name: 'ทดสอบประสิทธิภาพ', desc: 'ทำการเบิร์นและเทสความจุแบตเตอรี่' },
    { id: 6, name: 'พร้อมส่งมอบสินค้า', desc: 'สินค้าซ่อมเสร็จสมบูรณ์พร้อมส่งกลับ' },
    { id: 7, name: 'ส่งคืนสินค้าแล้ว', desc: 'ลูกค้าได้รับสินค้าซ่อมกลับเรียบร้อยแล้ว' }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 max-w-[480px] mx-auto shadow-md relative font-sans animate-fadeIn">
      <PageHeader title={repair.id} showBack={true} />

      <main className="p-4 flex flex-col gap-4">
        {/* Product Basic Info Card */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="text-xs font-bold text-gray-400">รายการซ่อม</h2>
            <h3 className="text-sm font-extrabold text-gray-900 mt-0.5">{repair.product}</h3>
            <p className="text-[10px] text-gray-500 mt-1">วันที่เริ่มส่งซ่อม: {repair.date}</p>
          </div>
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
            <Wrench size={22} />
          </div>
        </div>

        {/* Quote Card (Step 3 Approval) */}
        {repair.progress >= 3 && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div
              onClick={() => setShowQuoteDetail(!showQuoteDetail)}
              className="p-4 bg-blue-600 text-white flex justify-between items-center cursor-pointer select-none"
            >
              <div>
                <span className="text-[9px] bg-white/20 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                  ใบเสนอราคาค่าบริการซ่อม
                </span>
                <h3 className="text-sm font-bold mt-1">ค่าบริการทั้งหมด: {formatPrice(1850)}</h3>
              </div>
              <ChevronDown size={20} className={`transition-transform duration-300 ${showQuoteDetail ? 'rotate-180' : ''}`} />
            </div>

            {showQuoteDetail && (
              <div className="p-4 flex flex-col gap-3">
                <div className="flex flex-col gap-2 text-xs font-medium text-gray-600">
                  <div className="flex justify-between border-b border-gray-50 pb-1">
                    <span>1. เปลี่ยนชิปบอร์ด BMS (16S 100A)</span>
                    <span className="text-gray-900 font-bold">฿1,200</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-50 pb-1">
                    <span>2. ค่าบริการตรวจเช็คและซ่อมบำรุง</span>
                    <span className="text-gray-900 font-bold">฿500</span>
                  </div>
                  <div className="flex justify-between pb-1">
                    <span>3. ค่าจัดส่งสินค้ากลับ</span>
                    <span className="text-gray-900 font-bold">฿150</span>
                  </div>
                </div>

                <div className="bg-blue-50/50 p-3 rounded-xl border border-blue-50 flex items-start gap-2.5 text-[10px] text-blue-700 leading-relaxed">
                  <ShieldCheck size={16} className="text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>รับประกันความพึงพอใจการเปลี่ยนอะไหล่ BMS แท้นาน 6 เดือนเต็ม</span>
                </div>

                {quoteStatus === 'pending' ? (
                  <div className="flex gap-2.5 pt-1.5">
                    <button
                      onClick={() => setQuoteStatus('rejected')}
                      className="flex-1 border border-gray-200 text-gray-600 text-xs font-bold py-2.5 rounded-xl text-center hover:bg-gray-50 active:scale-95 transition"
                    >
                      ปฏิเสธและยกเลิกซ่อม
                    </button>
                    <button
                      onClick={() => setQuoteStatus('approved')}
                      className="flex-1 bg-green-600 text-white text-xs font-bold py-2.5 rounded-xl text-center shadow-md hover:bg-green-700 active:scale-95 transition"
                    >
                      อนุมัติการซ่อม
                    </button>
                  </div>
                ) : (
                  <div className="pt-2 text-center">
                    {quoteStatus === 'approved' ? (
                      <span className="text-xs font-bold text-green-600 bg-green-50 px-4 py-2 rounded-lg border border-green-100 flex items-center justify-center gap-1">
                        <Check size={16} /> อนุมัติการซ่อมเรียบร้อย ช่างกำลังเริ่มดำเนินงาน
                      </span>
                    ) : (
                      <span className="text-xs font-bold text-red-600 bg-red-50 px-4 py-2 rounded-lg border border-red-100 flex items-center justify-center gap-1">
                        <AlertCircle size={16} /> คุณได้ปฏิเสธใบเสนอราคานี้ งานซ่อมถูกระงับ
                      </span>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Timeline Progression Vertical */}
        <section className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
          <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider mb-4">ไทม์ไลน์ความคืบหน้า</h3>

          <div className="flex flex-col gap-6 relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-100">
            {steps.map((step) => {
              const isDone = step.id < repair.progress;
              const isCurrent = step.id === repair.progress;
              const isFuture = step.id > repair.progress;

              return (
                <div key={step.id} className="flex gap-4 relative">
                  {/* Dot */}
                  <div
                    className={`w-8.5 h-8.5 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${
                      isDone
                        ? 'bg-green-100 text-green-600 border border-green-200'
                        : isCurrent
                        ? 'bg-blue-600 text-white border-4 border-blue-100'
                        : 'bg-white text-gray-300 border-2 border-gray-200'
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle2 size={16} />
                    ) : (
                      <span className="text-xs font-extrabold">{step.id}</span>
                    )}
                  </div>

                  {/* Detail */}
                  <div className="flex-1 pt-0.5">
                    <h4 className={`text-xs font-bold ${isCurrent ? 'text-blue-600' : isFuture ? 'text-gray-400' : 'text-gray-900'}`}>
                      {step.name}
                    </h4>
                    <p className={`text-[10px] mt-0.5 leading-relaxed ${isFuture ? 'text-gray-300' : 'text-gray-500'}`}>
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
