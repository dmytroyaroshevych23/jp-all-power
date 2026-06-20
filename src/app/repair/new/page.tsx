'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as zod from 'zod';
import { Camera, Image as ImageIcon, CheckCircle } from 'lucide-react';
import PageHeader from '@/components/PageHeader';

const repairSchema = zod.object({
  category: zod.string().min(1, 'กรุณาเลือกประเภทสินค้า'),
  model: zod.string().min(2, 'กรุณาระบุยี่ห้อ/รุ่นสินค้า'),
  serial: zod.string().optional(),
  problem: zod.string().min(5, 'กรุณาระบุอาการที่พบลักษณะอย่างละเอียด (อย่างน้อย 5 ตัวอักษร)'),
  phone: zod.string().min(10, 'กรุณากรอกเบอร์โทรศัพท์มือถือ 10 หลัก')
});

type RepairFormInput = zod.infer<typeof repairSchema>;

export default function NewRepair() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<RepairFormInput>({
    resolver: zodResolver(repairSchema),
    defaultValues: {
      category: '',
      model: '',
      serial: '',
      problem: '',
      phone: '081-234-5678' // Pre-filled mock user phone
    }
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  const onSubmit = (data: RepairFormInput) => {
    console.log('Submitted repair request:', data);
    setIsSuccess(true);
  };

  if (!mounted) return null;

  if (isSuccess) {
    return (
      <div className="flex flex-col min-h-screen bg-gray-50 max-w-[480px] mx-auto shadow-md relative font-sans animate-fadeIn items-center justify-center p-6 text-center">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
          <CheckCircle size={36} />
        </div>
        <h2 className="text-base font-bold text-gray-900">ส่งคำขอแจ้งซ่อมสำเร็จ!</h2>
        <p className="text-xs text-gray-500 mt-1.5 leading-relaxed max-w-[280px]">
          ช่างเทคนิคของเรากำลังทำการตรวจสอบรายละเอียดเบื้องต้น เจ้าหน้าที่จะติดต่อคุณกลับโดยเร็วที่สุด
        </p>
        <button
          onClick={() => router.push('/repair')}
          className="bg-blue-600 text-white text-xs font-bold px-6 py-2.5 rounded-xl mt-6 shadow-md hover:bg-blue-700 transition"
        >
          กลับสู่รายการซ่อม
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 max-w-[480px] mx-auto shadow-md relative font-sans animate-fadeIn">
      <PageHeader title="ส่งสินค้าแจ้งซ่อม" showBack={true} />

      <main className="p-4 flex-1">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          {/* ข้อมูลสินค้า */}
          <section className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col gap-3">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider mb-1">1. ข้อมูลสินค้า</h3>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-gray-500">ประเภทสินค้า *</label>
              <select
                {...register('category')}
                className="w-full bg-gray-50 border border-gray-200 text-xs font-medium p-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-600"
              >
                <option value="">-- เลือกประเภทสินค้า --</option>
                <option value="battery">แบตเตอรี่แพ็ค</option>
                <option value="bms">บอร์ด BMS</option>
                <option value="charger">เครื่องชาร์จแบตเตอรี่</option>
                <option value="inverter">อินเวอร์เตอร์ Inverter</option>
                <option value="solar">อุปกรณ์โซลาร์เซลล์</option>
              </select>
              {errors.category && <p className="text-[10px] text-red-500 font-bold mt-0.5">{errors.category.message}</p>}
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-gray-500">ยี่ห้อ / รุ่นสินค้า *</label>
              <input
                type="text"
                placeholder="เช่น LFP 48V 100Ah"
                {...register('model')}
                className="w-full bg-gray-50 border border-gray-200 text-xs font-medium p-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-600"
              />
              {errors.model && <p className="text-[10px] text-red-500 font-bold mt-0.5">{errors.model.message}</p>}
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-gray-500">หมายเลขซีเรียล (Serial Number - ถ้ามี)</label>
              <input
                type="text"
                placeholder="เช่น JP2025-0988"
                {...register('serial')}
                className="w-full bg-gray-50 border border-gray-200 text-xs font-medium p-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-600"
              />
            </div>
          </section>

          {/* ปัญหาที่พบ */}
          <section className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col gap-3">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider mb-1">2. อาการและรายละเอียดปัญหา</h3>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-gray-500">อาการเสีย / ปัญหาที่พบลักษณะเด่น *</label>
              <textarea
                rows={3}
                placeholder="ระบุอาการเสียอย่างละเอียด เช่น แบตเตอรี่ชาร์จไม่เข้า, หน้าจอ BMS ไม่แสดงสถานะไฟ..."
                {...register('problem')}
                className="w-full bg-gray-50 border border-gray-200 text-xs font-medium p-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-600 resize-none"
              ></textarea>
              {errors.problem && <p className="text-[10px] text-red-500 font-bold mt-0.5">{errors.problem.message}</p>}
            </div>
          </section>

          {/* แนบรูปภาพ */}
          <section className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col gap-3">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider mb-1">3. แนบรูปภาพประกอบ</h3>
            <div className="grid grid-cols-3 gap-3">
              {[1, 2, 3].map((num) => (
                <div key={num} className="aspect-square border border-dashed border-gray-200 rounded-xl bg-gray-50 hover:bg-gray-100 transition flex flex-col items-center justify-center gap-1 cursor-pointer text-gray-400">
                  <Camera size={18} />
                  <span className="text-[8px] font-bold">ถ่ายรูปที่ {num}</span>
                </div>
              ))}
            </div>
          </section>

          {/* ข้อมูลติดต่อ */}
          <section className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col gap-3">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider mb-1">4. ข้อมูลติดต่อกลับ</h3>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-gray-500">เบอร์โทรศัพท์มือถือ *</label>
              <input
                type="text"
                placeholder="กรอกเบอร์โทรศัพท์มือถือ 10 หลัก"
                {...register('phone')}
                className="w-full bg-gray-50 border border-gray-200 text-xs font-medium p-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-600"
              />
              {errors.phone && <p className="text-[10px] text-red-500 font-bold mt-0.5">{errors.phone.message}</p>}
            </div>
          </section>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-bold text-xs py-3.5 rounded-xl shadow-md hover:bg-blue-700 active:scale-95 transition mt-2"
          >
            ส่งคำขอซ่อมแบตเตอรี่
          </button>
        </form>
      </main>
    </div>
  );
}
