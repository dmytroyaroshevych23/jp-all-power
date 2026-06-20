'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { Play, Star, BookOpen, Clock, Award, CheckCircle, Lock } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { getCourseById, type CourseItem } from '@/lib/api';
import { formatPrice } from '@/lib/utils';

export default function CourseDetail() {
  const params = useParams();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [course, setCourse] = useState<CourseItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setMounted(true);
    getCourseById(params.id as string).then(data => {
      setCourse(data);
      setLoading(false);
    });
  }, [params.id]);

  if (!mounted || loading) return null;

  if (!course) {
    return (
      <div className="flex flex-col min-h-screen items-center justify-center bg-gray-50 text-gray-500">
        <p className="text-sm font-semibold">ไม่พบข้อมูลหลักสูตรที่เลือก</p>
        <button onClick={() => router.back()} className="text-xs text-blue-600 font-bold mt-2 hover:underline">
          ย้อนกลับ
        </button>
      </div>
    );
  }

  const syllabus = [
    { num: 1, title: 'พื้นฐานไฟฟ้าและเคมีเซลล์ลิเธียมแบตเตอรี่', isFree: true, duration: '15:20' },
    { num: 2, title: 'การจำแนกประเภทและจัดกลุ่มสเปคความจุแบตเตอรี่ LFP', isFree: true, duration: '20:10' },
    { num: 3, title: 'เครื่องมือวัดค่าและการต่อสายไฟ BMS เบื้องต้น', isFree: true, duration: '22:45' },
    { num: 4, title: 'ขั้นตอนการประกอบและใส่แผ่นกันช็อตแบตเตอรี่แพ็ค', isFree: false, duration: '35:10' },
    { num: 5, title: 'การทำ Balance แรงดันด้วยเครื่อง Active Balancer', isFree: false, duration: '28:15' },
    { num: 6, title: 'การตรวจสอบและทดสอบกำลังชาร์จ/ดีสชาร์จขั้นสุดท้าย', isFree: false, duration: '40:00' }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-20 max-w-[480px] mx-auto shadow-md relative font-sans animate-fadeIn">
      <PageHeader title="รายละเอียดคอร์สเรียน" showBack={true} />

      {/* Hero Video Box */}
      <div className="w-full aspect-[16/9] bg-gradient-to-br from-slate-900 to-indigo-950 text-white flex flex-col items-center justify-center gap-2 relative shadow-inner">
        <div className="w-14 h-14 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center cursor-pointer transition border border-white/20 backdrop-blur-sm">
          <Play size={24} fill="currentColor" className="ml-1" />
        </div>
        <span className="text-[10px] bg-slate-800 text-slate-300 font-bold px-2 py-0.5 rounded">
          คลิกเพื่อดูตัวอย่างคอร์สเรียนฟรี
        </span>
      </div>

      <main className="p-4 flex flex-col gap-4">
        {/* Course Info */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <span className="bg-blue-50 text-blue-600 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
            ระดับ: {course.level}
          </span>
          <h1 className="text-base font-extrabold text-gray-900 mt-2 leading-snug">{course.title}</h1>

          <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-50 text-[10px] text-gray-400 font-bold">
            <span className="flex items-center gap-0.5 text-yellow-500"><Star size={12} className="fill-current" /> {course.rating}</span>
            <span>•</span>
            <span className="flex items-center gap-0.5"><Clock size={12} /> {course.duration}</span>
            <span>•</span>
            <span className="flex items-center gap-0.5"><Award size={12} /> มีใบรับรอง (Certificate)</span>
          </div>
        </div>

        {/* Instructor */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">
            อาจารย์
          </div>
          <div>
            <h4 className="text-xs font-bold text-gray-900">วิศวกรผู้เชี่ยวชาญ JP All Power</h4>
            <p className="text-[9px] text-gray-500 mt-0.5">ประสบการณ์ซ่อมประกอบระบบพลังงานแสงอาทิตย์กว่า 15 ปี</p>
          </div>
        </div>

        {/* Course Syllabus */}
        <section className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
          <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider mb-3.5">หลักสูตรและบทเรียน (Syllabus)</h3>

          <div className="flex flex-col gap-3">
            {syllabus.map((lesson) => (
              <div key={lesson.num} className="flex justify-between items-center border-b border-gray-50 pb-2.5 last:border-none last:pb-0">
                <div className="flex gap-3 items-start">
                  <span className="text-xs font-black text-gray-400 w-4 pt-0.5">{lesson.num}.</span>
                  <div>
                    <h4 className="text-xs font-bold text-gray-900 leading-snug">{lesson.title}</h4>
                    <span className="text-[9px] text-gray-400 font-medium">ความยาวคลิป: {lesson.duration} นาที</span>
                  </div>
                </div>

                {lesson.isFree ? (
                  <span className="text-[8px] bg-green-50 text-green-600 font-bold px-1.5 py-0.5 rounded flex-shrink-0">
                    ดูฟรี
                  </span>
                ) : (
                  <Lock size={14} className="text-gray-300 flex-shrink-0" />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Start Quiz button if enrolled */}
        <Link href={`/courses/${course.id}/quiz`} className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-3.5 rounded-xl shadow-md text-center transition mt-1 block">
          📝 ทำแบบทดสอบเพื่อรับใบรับรองวิชาชีพ
        </Link>
      </main>

      {/* Sticky Bottom Enroll Bar */}
      <footer className="fixed bottom-0 left-50 transform translateX-50 w-full max-w-[480px] bg-white border-t border-gray-100 p-3 flex items-center justify-between gap-4 z-50">
        <div>
          <span className="text-[9px] text-gray-400 font-bold block uppercase">ราคาหลักสูตร</span>
          <span className="text-base font-black text-blue-600">{course.price === 0 ? 'เรียนฟรีไม่มีค่าใช้จ่าย' : formatPrice(course.price)}</span>
        </div>
        <button className="bg-blue-600 text-white text-xs font-bold px-6 py-3 rounded-xl shadow-md hover:bg-blue-700 active:scale-95 transition">
          สมัครเรียนตอนนี้
        </button>
      </footer>
    </div>
  );
}
