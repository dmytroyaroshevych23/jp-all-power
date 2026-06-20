'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ShieldCheck, ChevronRight, FileText, Download, Check, AlertCircle } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { testWarranties } from '@/lib/data';

export default function WarrantyDetail() {
  const params = useParams();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [showTerms, setShowTerms] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const warranty = testWarranties.find(w => w.id === params.id);

  if (!mounted) return null;

  if (!warranty) {
    return (
      <div className="flex flex-col min-h-screen items-center justify-center bg-gray-50 text-gray-500">
        <p className="text-sm font-semibold">ไม่พบข้อมูลกรมธรรม์รับประกัน</p>
        <button onClick={() => router.back()} className="text-xs text-blue-600 font-bold mt-2 hover:underline">
          ย้อนกลับ
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 max-w-[480px] mx-auto shadow-md relative font-sans animate-fadeIn">
      <PageHeader title="รายละเอียดประกันสินค้า" showBack={true} />

      <main className="p-4 flex flex-col gap-4">
        {/* Warranty Status Card */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col gap-3">
          <div className="flex justify-between items-center">
            <span className="text-[9px] bg-green-50 text-green-600 font-bold px-2 py-0.5 rounded border border-green-100">
              สถานะ: ปกติ (ACTIVE)
            </span>
            <span className="text-[10px] text-gray-400 font-semibold">ซีเรียล: {warranty.serial}</span>
          </div>

          <div>
            <h2 className="text-sm font-extrabold text-gray-900 leading-snug">{warranty.product}</h2>
            <p className="text-[10px] text-gray-500 mt-1">ประเภทสิทธิ์: อะไหล่และการซ่อมแซมมาตรฐาน</p>
          </div>

          <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 flex justify-between text-[10px] font-bold text-gray-500 mt-1">
            <div className="flex flex-col">
              <span>วันที่ซื้อ</span>
              <span className="text-gray-900 mt-0.5">15 ม.ค. 2568</span>
            </div>
            <div className="flex flex-col text-right">
              <span>วันที่หมดประกัน</span>
              <span className="text-gray-900 mt-0.5">{warranty.expiry}</span>
            </div>
          </div>
        </div>

        {/* Protection Progress */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
          <div className="flex justify-between text-[10px] font-bold text-gray-500 mb-1.5">
            <span>วันหมดเขตสิทธิ์รับประกันสินค้า</span>
            <span className="text-blue-600 font-black">เหลือ {warranty.remaining} ({warranty.remainingPct}%)</span>
          </div>
          <div className="bg-gray-100 h-2 rounded-full overflow-hidden">
            <div className="bg-blue-600 h-full rounded-full" style={{ width: `${warranty.remainingPct}%` }}></div>
          </div>
        </div>

        {/* Terms Section (Collapsible) */}
        <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <button
            onClick={() => setShowTerms(!showTerms)}
            className="w-full p-4 flex justify-between items-center text-left bg-gray-50/50 hover:bg-gray-50 transition border-b border-gray-100"
          >
            <span className="text-xs font-bold text-gray-900">เงื่อนไขการคุ้มครองตามสัญญา</span>
            <ChevronRight size={16} className={`text-gray-400 transition-transform duration-200 ${showTerms ? 'rotate-90' : ''}`} />
          </button>

          {showTerms && (
            <div className="p-4 flex flex-col gap-2 text-[10px] text-gray-600 leading-relaxed font-semibold">
              <div className="flex items-start gap-1.5 text-green-600">
                <Check className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                <span>คุ้มครองกรณีแรงดันตกเซลล์ภายในผิดปกติ, บอร์ด BMS เสียหาย หรือแบตเตอรี่บวม</span>
              </div>
              <div className="flex items-start gap-1.5 text-red-500">
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                <span>ไม่คุ้มครองในกรณีกระแสช็อตจากการดัดแปลงระบบภายนอก หรือนำไปตกน้ำกระแทกเสียหาย</span>
              </div>
            </div>
          )}
        </section>

        {/* Document PDF download links */}
        <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-3 border-b border-gray-50 bg-gray-50/50">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider">เอกสารรับรองสัญญากรมธรรม์</h3>
          </div>
          <div className="divide-y divide-gray-50 text-xs font-bold text-gray-700">
            <a href="#" className="p-3 flex justify-between items-center hover:bg-gray-50 transition">
              <div className="flex items-center gap-2">
                <Download size={16} className="text-blue-600" />
                <span>หนังสือกรมธรรม์รับประกันใบแบตเตอรี่.pdf</span>
              </div>
              <ChevronRight size={14} className="text-gray-400" />
            </a>
            <a href="#" className="p-3 flex justify-between items-center hover:bg-gray-50 transition">
              <div className="flex items-center gap-2">
                <Download size={16} className="text-blue-600" />
                <span>คู่มือเงื่อนไขการเคลมและที่อยู่ศูนย์ซ่อม.pdf</span>
              </div>
              <ChevronRight size={14} className="text-gray-400" />
            </a>
          </div>
        </section>

        {/* Actions Button */}
        <button className="w-full bg-blue-600 text-white font-bold text-xs py-3.5 rounded-xl shadow-md hover:bg-blue-700 active:scale-95 transition mt-1.5">
          แจ้งเหตุเคลมและส่งเรื่องซ่อมทางเทคนิค
        </button>
      </main>
    </div>
  );
}
