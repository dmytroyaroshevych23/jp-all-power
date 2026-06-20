'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Plus, Phone, AlertCircle, ChevronRight, CheckCircle2 } from 'lucide-react';
import BottomNav from '@/components/BottomNav';
import PageHeader from '@/components/PageHeader';
import { testRepairs } from '@/lib/data';

export default function RepairList() {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState('all'); // all, pending, ongoing, completed

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredRepairs = testRepairs.filter(repair => {
    if (activeTab === 'all') return true;
    if (activeTab === 'pending') return repair.status === 'pending';
    if (activeTab === 'ongoing') return repair.status === 'investigating' || repair.status === 'repairing' || repair.status === 'testing' || repair.status === 'ready';
    return repair.status === 'completed';
  });

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'pending': return 'รอการตรวจสอบ';
      case 'investigating': return 'กำลังตรวจเช็ค';
      case 'repairing': return 'กำลังซ่อมแซม';
      case 'testing': return 'กำลังทดสอบ';
      case 'ready': return 'พร้อมส่งมอบ';
      case 'completed': return 'ส่งมอบเรียบร้อย';
      default: return 'ไม่ระบุ';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-50 text-yellow-600 border-yellow-100';
      case 'completed': return 'bg-green-50 text-green-600 border-green-100';
      default: return 'bg-blue-50 text-blue-600 border-blue-100';
    }
  };

  if (!mounted) return null;

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-20 max-w-[480px] mx-auto shadow-md relative font-sans animate-fadeIn">
      <PageHeader
        title="งานซ่อมของฉัน"
        showBack={false}
        rightElement={
          <Link href="/repair/new" className="flex items-center gap-0.5 text-xs font-bold text-green-600 bg-green-50 px-2.5 py-1.5 rounded-lg border border-green-100">
            <Plus size={14} /> ส่งซ่อมใหม่
          </Link>
        }
      />

      {/* Tabs */}
      <div className="flex bg-white border-b border-gray-100 sticky top-14 z-30">
        {[
          { id: 'all', name: 'ทั้งหมด' },
          { id: 'pending', name: 'รอตรวจ' },
          { id: 'ongoing', name: 'กำลังซ่อม' },
          { id: 'completed', name: 'เสร็จแล้ว' }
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
        {filteredRepairs.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <AlertCircle size={44} strokeWidth={1.5} className="mb-2" />
            <p className="text-sm font-semibold">ไม่พบข้อมูลงานซ่อมในหมวดนี้</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3.5">
            {filteredRepairs.map(repair => (
              <div key={repair.id} className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-col gap-3">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold text-gray-400">เลขที่ใบรับซ่อม: {repair.id}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getStatusColor(repair.status)}`}>
                    {getStatusLabel(repair.status)}
                  </span>
                </div>

                <div>
                  <h3 className="text-xs font-bold text-gray-900 leading-snug">{repair.product}</h3>
                  <p className="text-[10px] text-gray-500 mt-1">ส่งซ่อมเมื่อ: {repair.date}</p>
                </div>

                {/* Progress bar dots */}
                <div className="flex items-center justify-between gap-1.5 my-1 bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                  <span className="text-[9px] font-bold text-gray-500">ความคืบหน้า</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5, 6, 7].map(step => (
                      <div
                        key={step}
                        className={`w-2.5 h-2.5 rounded-full ${
                          step <= repair.progress
                            ? repair.status === 'completed'
                              ? 'bg-green-500'
                              : 'bg-blue-600 animate-pulse'
                            : 'bg-gray-200'
                        }`}
                      ></div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-gray-50">
                  <Link href={`/repair/${repair.id}`} className="flex-1 bg-blue-50 text-blue-600 text-xs font-bold py-2.5 rounded-xl text-center hover:bg-blue-100 transition">
                    ดูรายละเอียด
                  </Link>
                  {repair.status !== 'completed' && (
                    <a href="tel:081-234-5678" className="bg-green-50 text-green-600 text-xs font-bold px-4 py-2.5 rounded-xl flex items-center justify-center gap-1 hover:bg-green-100 transition">
                      <Phone size={14} /> โทรหาช่าง
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
