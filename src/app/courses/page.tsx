'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Video, Star, Users, ArrowRight, Play, BookOpen } from 'lucide-react';
import BottomNav from '@/components/BottomNav';
import PageHeader from '@/components/PageHeader';
import { getCourses, type CourseItem } from '@/lib/api';
import { formatPrice } from '@/lib/utils';

export default function Courses() {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  const [courses, setCourses] = useState<CourseItem[]>([]);

  useEffect(() => {
    setMounted(true);
    getCourses().then(setCourses);
  }, []);

  const enrolledCourses = courses.slice(0, 1);

  if (!mounted) return null;

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-20 max-w-[480px] mx-auto shadow-md relative font-sans animate-fadeIn">
      <PageHeader title="คอร์สอบรมพลังงาน" showBack={false} />

      {/* Tabs */}
      <div className="flex bg-white border-b border-gray-100 sticky top-14 z-30">
        {[
          { id: 'all', name: 'คอร์สทั้งหมด' },
          { id: 'enrolled', name: 'คอร์สของฉัน' }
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
        {activeTab === 'enrolled' ? (
          <div className="flex flex-col gap-3.5">
            {enrolledCourses.map(course => (
              <div key={course.id} className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-col gap-3">
                <div className="flex gap-3">
                  <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                    🎬
                  </div>
                  <div>
                    <span className="text-[8px] bg-purple-100 text-purple-600 font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">
                      ระดับ: {course.level}
                    </span>
                    <h3 className="text-xs font-bold text-gray-900 leading-snug mt-1">{course.title}</h3>
                  </div>
                </div>
                {/* Progress bar */}
                <div className="border-t border-gray-50 pt-2.5 mt-1">
                  <div className="flex justify-between text-[10px] font-semibold text-gray-500 mb-1">
                    <span>ความคืบหน้าการเรียน</span>
                    <span>40%</span>
                  </div>
                  <div className="bg-gray-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-blue-600 h-full rounded-full" style={{ width: '40%' }}></div>
                  </div>
                </div>
                <Link href={`/courses/${course.id}`} className="bg-blue-600 text-white text-xs font-bold py-2.5 rounded-xl text-center shadow-md hover:bg-blue-700 transition flex items-center justify-center gap-1.5 mt-1">
                  <Play size={12} fill="currentColor" /> เรียนต่อวิชาถัดไป
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <>
            {/* Featured Hero Course */}
            <div className="bg-gradient-to-br from-slate-900 to-purple-950 text-white rounded-2xl p-4 shadow-lg border border-slate-800 relative overflow-hidden flex flex-col justify-between h-44">
              <div className="absolute right-[-15px] top-[-10px] opacity-10">
                <Video size={150} className="text-purple-500" />
              </div>
              <div className="z-10">
                <span className="text-[9px] font-bold bg-purple-600/30 text-purple-300 border border-purple-500/20 px-2 py-0.5 rounded">
                  คอร์สเด่นยอดฮิต
                </span>
                <h2 className="text-sm font-extrabold mt-2 text-slate-100 line-clamp-1">{courses[0].title}</h2>
                <p className="text-[10px] text-slate-400 mt-1 line-clamp-2">
                  สอนติดตั้ง เปลี่ยนบอร์ด BMS และการเช็คบาลานซ์แรงดันเซลล์สำหรับผู้เริ่มต้นทำ DIY แบตเตอรี่ LFP
                </p>
              </div>
              <div className="flex justify-between items-center z-10 pt-2 border-t border-slate-800">
                <span className="text-xs font-black text-purple-300">ฟรีความรู้พื้นฐาน</span>
                <Link href={`/courses/${courses[0].id}`} className="bg-white text-purple-950 text-[10px] font-bold px-3 py-1.5 rounded-lg flex items-center gap-0.5 hover:bg-gray-100 transition">
                  สมัครเรียนฟรี <ArrowRight size={12} />
                </Link>
              </div>
            </div>

            {/* Free courses */}
            <section>
              <div className="bg-yellow-50 text-yellow-700 border border-yellow-100 p-3.5 rounded-2xl flex items-start gap-2.5 text-[10px] leading-relaxed mb-1">
                <BookOpen size={16} className="text-yellow-600 flex-shrink-0 mt-0.5" />
                <span>🆓 ทุกคอร์สอบรมที่เป็นความรู้พื้นฐานแบตเตอรี่และโซลาร์ DIY เปิดให้เรียนฟรี ไม่มีค่าใช้จ่าย!</span>
              </div>
            </section>

            {/* Courses List */}
            <section>
              <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider mb-2.5">คอร์สอบรมทั้งหมด</h3>
              <div className="flex flex-col gap-3.5">
                {courses.map(course => (
                  <div key={course.id} className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-col justify-between gap-3">
                    <div className="flex gap-3">
                      <div className="w-12 h-12 bg-gray-50 flex items-center justify-center text-3xl rounded-xl flex-shrink-0">
                        🎓
                      </div>
                      <div className="flex-1">
                        <span className="text-[8px] bg-blue-50 text-blue-600 font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">
                          {course.level}
                        </span>
                        <h4 className="text-xs font-bold text-gray-900 leading-snug mt-1">{course.title}</h4>
                        <div className="flex items-center gap-2 mt-1.5 text-[9px] text-gray-400 font-bold">
                          <span className="flex items-center gap-0.5"><Users size={11} /> {course.students.toLocaleString()} คน</span>
                          <span>•</span>
                          <span className="flex items-center gap-0.5"><Star size={11} className="text-yellow-500 fill-current" /> {course.rating}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-gray-50">
                      <span className="text-xs font-black text-blue-600">{course.price === 0 ? 'ฟรีเรียนฟรี' : formatPrice(course.price)}</span>
                      <Link href={`/courses/${course.id}`} className="bg-blue-600 text-white text-[10px] font-bold px-4 py-2 rounded-xl shadow-sm hover:bg-blue-700 transition">
                        สมัครเรียน
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
