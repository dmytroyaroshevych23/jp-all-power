'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle, AlertCircle, RefreshCw, Award } from 'lucide-react';
import PageHeader from '@/components/PageHeader';

export default function CourseQuiz() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const quizQuestions = [
    {
      q: 'แรงดันไฟฟ้ามาตรฐานต่อหนึ่งเซลล์ของแบตเตอรี่ชนิด LiFePO4 คือเท่าไร?',
      options: ['2.4V', '3.2V', '3.7V', '4.2V'],
      answer: '3.2V'
    },
    {
      q: 'จำนวนรอบการชาร์จเฉลี่ยของแบตเตอรี่แพ็ค LFP อยู่ที่ประมาณกี่รอบ?',
      options: ['500 รอบ', '1,500 รอบ', '3,000 รอบ', 'มากกว่า 6,000 รอบ'],
      answer: 'มากกว่า 6,000 รอบ'
    },
    {
      q: 'คำว่า BMS ย่อมาจากคำศัพท์ทางวิศวกรรมอะไร?',
      options: [
        'Battery Management System',
        'Battery Monitoring Sensor',
        'Bypass Management Solution',
        'Basic Modular System'
      ],
      answer: 'Battery Management System'
    },
    {
      q: 'ข้อใดคือข้อดีของแบตเตอรี่ชนิด Lithium LTO (Lithium Titanate)?',
      options: [
        'น้ำหนักเบาและราคาถูกที่สุด',
        'ความปลอดภัยสูงสุดและทนอุณหภูมิได้สูงมาก',
        'มีความจุกระแสสูงสุดต่อขนาดกล่อง',
        'ไม่ต้องต่อผ่านสายบอร์ด BMS ก็ได้'
      ],
      answer: 'ความปลอดภัยสูงสุดและทนอุณหภูมิได้สูงมาก'
    },
    {
      q: 'หากพบ BMS แจ้งเตือนข้อผิดพลาด OVP เกิดจากสาเหตุใด?',
      options: [
        'อุณหภูมิเซลล์ร้อนเกินมาตรฐาน',
        'แรงดันชาร์จเกินเกณฑ์กำหนด (Over Voltage Protection)',
        'มีน้ำซึมเข้าไปในบอร์ด',
        'แรงดันชาร์จต่ำกว่ามาตรฐาน'
      ],
      answer: 'แรงดันชาร์จเกินเกณฑ์กำหนด (Over Voltage Protection)'
    }
  ];

  const handleNext = () => {
    if (selectedOpt === quizQuestions[currentIdx].answer) {
      setScore(prev => prev + 1);
    }

    if (currentIdx + 1 < quizQuestions.length) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOpt(null);
    } else {
      setIsFinished(true);
    }
  };

  if (!mounted) return null;

  if (isFinished) {
    const passLimit = 4; // Required 4/5 score to pass
    const isPassed = score >= passLimit;

    return (
      <div className="flex flex-col min-h-screen bg-gray-50 max-w-[480px] mx-auto shadow-md relative font-sans animate-fadeIn items-center justify-center p-6 text-center">
        {isPassed ? (
          <div className="bg-gradient-to-br from-yellow-400 to-amber-500 text-white rounded-3xl p-6 shadow-lg border border-yellow-300 w-full flex flex-col items-center gap-4 relative overflow-hidden">
            <Award size={48} className="animate-bounce" />
            <div>
              <h2 className="text-base font-extrabold">ยินดีด้วย! คุณผ่านการทดสอบ</h2>
              <p className="text-[10px] text-yellow-100 mt-1">ได้รับใบรับรองทักษะเทคนิคแบตเตอรี่แพ็ค LFP</p>
            </div>
            <div className="border-t border-white/20 pt-4 mt-2 w-full flex flex-col gap-1.5 text-xs font-bold text-yellow-950">
              <div className="flex justify-between">
                <span>คะแนนที่ทำได้</span>
                <span>{score} / 5 คะแนน</span>
              </div>
              <div className="flex justify-between">
                <span>ผู้ผ่านการประเมิน</span>
                <span>สมชาย ใจดี</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col items-center gap-4 w-full">
            <AlertCircle size={48} className="text-red-500" />
            <div>
              <h2 className="text-base font-bold text-gray-900">คุณไม่ผ่านการทดสอบ</h2>
              <p className="text-[10px] text-gray-500 mt-1">ต้องได้รับคะแนนอย่างน้อย 4/5 ขึ้นไปเพื่อผ่านประเมิน</p>
            </div>
            <p className="text-xs text-red-500 font-bold">คุณทำได้ {score} / 5 คะแนน</p>
          </div>
        )}

        <div className="flex gap-3 mt-6 w-full">
          <button
            onClick={() => {
              setCurrentIdx(0);
              setSelectedOpt(null);
              setScore(0);
              setIsFinished(false);
            }}
            className="flex-1 border border-gray-200 text-gray-600 text-xs font-bold py-3 rounded-xl flex items-center justify-center gap-1 hover:bg-gray-50 transition"
          >
            <RefreshCw size={14} /> ทำใหม่อีกครั้ง
          </button>
          <button
            onClick={() => router.push('/courses')}
            className="flex-1 bg-blue-600 text-white text-xs font-bold py-3 rounded-xl shadow-md hover:bg-blue-700 transition"
          >
            กลับสู่หน้ารายการคอร์ส
          </button>
        </div>
      </div>
    );
  }

  const currentQ = quizQuestions[currentIdx];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 max-w-[480px] mx-auto shadow-md relative font-sans animate-fadeIn">
      <PageHeader title={`คำถามข้อที่ ${currentIdx + 1}/${quizQuestions.length}`} showBack={true} />

      <main className="p-4 flex-1 flex flex-col justify-between">
        <div className="flex flex-col gap-4">
          {/* Question Text */}
          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
            <h2 className="text-sm font-bold text-gray-900 leading-relaxed">{currentQ.q}</h2>
          </div>

          {/* Options List */}
          <div className="flex flex-col gap-3">
            {currentQ.options.map((opt) => (
              <button
                key={opt}
                onClick={() => setSelectedOpt(opt)}
                className={`w-full p-4 rounded-xl text-left text-xs font-semibold border transition ${
                  selectedOpt === opt
                    ? 'bg-blue-50 border-blue-600 text-blue-600'
                    : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleNext}
          disabled={!selectedOpt}
          className={`w-full font-bold text-xs py-3.5 rounded-xl transition shadow-md ${
            selectedOpt
              ? 'bg-blue-600 text-white hover:bg-blue-700 active:scale-95'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          {currentIdx + 1 === quizQuestions.length ? 'ส่งคำตอบประเมิน' : 'ข้อถัดไป'}
        </button>
      </main>
    </div>
  );
}
