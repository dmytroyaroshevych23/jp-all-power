'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronRight, Award, User, Mail, Phone, MapPin, Car, Battery, Globe, Bell, Shield, HelpCircle, Info, LogOut } from 'lucide-react';
import BottomNav from '@/components/BottomNav';
import PageHeader from '@/components/PageHeader';
import { currentUser } from '@/lib/data';

export default function Profile() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-20 max-w-[480px] mx-auto shadow-md relative font-sans animate-fadeIn">
      <PageHeader title="โปรไฟล์ของฉัน" showBack={false} />

      <main className="p-4 flex flex-col gap-4">
        {/* User Card */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xl font-bold border border-blue-200">
            สช
          </div>
          <div className="flex-1">
            <h2 className="text-base font-bold text-gray-900">{currentUser.name}</h2>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="bg-gradient-to-r from-gray-400 to-gray-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5">
                <Award size={8} /> SILVER MEMBER
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-1">คะแนนสะสม: <span className="text-blue-600 font-bold">{currentUser.points.toLocaleString()} แต้ม</span></p>
          </div>
        </div>

        {/* Member Benefits Progress */}
        <div className="bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-2xl p-4 shadow-sm border border-slate-800">
          <div className="flex justify-between text-xs font-semibold mb-1 text-slate-300">
            <span>ระดับถัดไป: Gold</span>
            <span>1,250 / 5,000 คะแนน</span>
          </div>
          <div className="bg-slate-800 h-2 rounded-full overflow-hidden">
            <div className="bg-blue-500 h-full rounded-full" style={{ width: '25%' }}></div>
          </div>
          <p className="text-[10px] text-slate-400 mt-2">สะสมอีก 3,750 คะแนน เพื่อรับสิทธิ์แลกของรางวัลสุดพิเศษและการรับประกันเพิ่มเติม</p>
        </div>

        {/* Personal Info Section */}
        <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-3 border-b border-gray-50 bg-gray-50/50">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider">ข้อมูลส่วนตัว</h3>
          </div>
          <div className="divide-y divide-gray-50">
            <div className="p-3 flex items-center gap-3">
              <Mail className="text-gray-400" size={18} />
              <div>
                <p className="text-[10px] text-gray-400">อีเมล</p>
                <p className="text-xs font-medium text-gray-900">{currentUser.email}</p>
              </div>
            </div>
            <div className="p-3 flex items-center gap-3">
              <Phone className="text-gray-400" size={18} />
              <div>
                <p className="text-[10px] text-gray-400">เบอร์โทรศัพท์</p>
                <p className="text-xs font-medium text-gray-900">{currentUser.phone}</p>
              </div>
            </div>
            <div className="p-3 flex items-center gap-3">
              <MapPin className="text-gray-400" size={18} />
              <div>
                <p className="text-[10px] text-gray-400">ที่อยู่จัดส่ง</p>
                <p className="text-xs font-medium text-gray-900 line-clamp-1">{currentUser.address}</p>
              </div>
            </div>
            <div className="p-3 flex items-center gap-3">
              <Car className="text-gray-400" size={18} />
              <div>
                <p className="text-[10px] text-gray-400">รถยนต์ที่ใช้งาน</p>
                <p className="text-xs font-medium text-gray-900">{currentUser.vehicle}</p>
              </div>
            </div>
          </div>
        </section>

        {/* General Settings */}
        <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-3 border-b border-gray-50 bg-gray-50/50">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider">การตั้งค่าทั่วไป</h3>
          </div>
          <div className="divide-y divide-gray-50">
            <button className="w-full p-3 flex justify-between items-center text-left hover:bg-gray-50 transition">
              <div className="flex items-center gap-3">
                <Globe className="text-gray-400" size={18} />
                <span className="text-xs font-bold text-gray-900">ภาษา (Language)</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-gray-500 font-semibold">
                <span>ภาษาไทย</span>
                <ChevronRight size={16} />
              </div>
            </button>
            <button className="w-full p-3 flex justify-between items-center text-left hover:bg-gray-50 transition">
              <div className="flex items-center gap-3">
                <Bell className="text-gray-400" size={18} />
                <span className="text-xs font-bold text-gray-900">การแจ้งเตือน</span>
              </div>
              <ChevronRight size={16} className="text-gray-400" />
            </button>
            <button className="w-full p-3 flex justify-between items-center text-left hover:bg-gray-50 transition">
              <div className="flex items-center gap-3">
                <Shield className="text-gray-400" size={18} />
                <span className="text-xs font-bold text-gray-900">ความปลอดภัยและความเป็นส่วนตัว</span>
              </div>
              <ChevronRight size={16} className="text-gray-400" />
            </button>
          </div>
        </section>

        {/* Support & Others */}
        <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="divide-y divide-gray-50">
            <button className="w-full p-3 flex justify-between items-center text-left hover:bg-gray-50 transition">
              <div className="flex items-center gap-3">
                <HelpCircle className="text-gray-400" size={18} />
                <span className="text-xs font-bold text-gray-900">ศูนย์ช่วยเหลือเเละติดต่อเจ้าหน้าที่</span>
              </div>
              <ChevronRight size={16} className="text-gray-400" />
            </button>
            <button className="w-full p-3 flex justify-between items-center text-left hover:bg-gray-50 transition">
              <div className="flex items-center gap-3">
                <Info className="text-gray-400" size={18} />
                <span className="text-xs font-bold text-gray-900">เกี่ยวกับเรา</span>
              </div>
              <ChevronRight size={16} className="text-gray-400" />
            </button>
            <button className="w-full p-3 flex justify-between items-center text-left hover:bg-gray-50 transition text-red-600">
              <div className="flex items-center gap-3">
                <LogOut size={18} />
                <span className="text-xs font-bold">ออกจากระบบ</span>
              </div>
            </button>
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}
