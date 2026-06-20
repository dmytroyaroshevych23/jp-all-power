'use client';

import { useState, useEffect, useRef } from 'react';
import { Send, RefreshCw, Smartphone, Zap } from 'lucide-react';
import PageHeader from '@/components/PageHeader';

interface Message {
  sender: 'user' | 'bot';
  text: string;
}

export default function AiChat() {
  const [mounted, setMounted] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { sender: 'bot', text: 'สวัสดีครับ! ผมคือผู้ช่วยวิศวกรรถยนต์และพลังงานอัจฉริยะ JP AI Assistant คุณสามารถปรึกษาปัญหาแบตเตอรี่ ระบบโซลาร์เซลล์ หรือโค้ด Error ต่างๆ ได้ทันทีครับ 🔋✨' }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedQuestions = [
    'BMS Error E02 คืออะไร?',
    'แบตบวมเกิดจากอะไร?',
    'MG ZS EV ใช้แบตเตอรี่ 12V รุ่นไหน?',
    'Home Charger 7kW ต้องใช้สายไฟขนาดเท่าไร?'
  ];

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    setMessages(prev => [...prev, { sender: 'user', text }]);
    setInputVal('');
    setIsTyping(true);

    // Simulated AI response timeout delay
    setTimeout(() => {
      let botResponse = 'ขอบคุณสำหรับคำถามครับ ขณะนี้ระบบกำลังติดต่อวิศวกรผู้เชี่ยวชาญเพื่อขอข้อมูลเพิ่มเติมเพิ่มเติม';

      if (text.includes('E02')) {
        botResponse = 'รหัส BMS Error E02 หมายถึงระบบการป้องกันแรงดันชาร์จเกินเซลล์ (OVP - Over Voltage Protection) แนะนำให้ปรับลดค่าโวลต์การชาร์จของเครื่องชาร์จ หรือตรวจสอบเซลล์แบตเตอรี่บางเซลล์ที่โวลต์โดดขึ้นสูงผิดปกติครับ';
      } else if (text.includes('แบตบวม')) {
        botResponse = 'อาการแบตเตอรี่บวมเกิดจากปฏิกิริยาเคมีภายในเกิดการโอเวอร์ชาร์จ (Overcharge) หรือใช้งานดึงกระแสที่สูงเกินสเปค (Over-discharge) จนแผ่นธาตุและเคมีเสื่อมสภาพสร้างก๊าซดัน แนะนำให้หยุดใช้งานทันทีเพื่อความปลอดภัยครับ';
      } else if (text.includes('MG ZS')) {
        botResponse = 'รถยนต์ MG ZS EV จะใช้แบตเตอรี่ 12V ขั้วลอยความจุ 45Ah - 50Ah ขั้วขวา (เช่น รุ่น LN1) เพื่อเปิดระบบรันไฟเข้าบอร์ดคอมพิวเตอร์และควบคุมมอเตอร์หลักครับ';
      } else if (text.includes('Charger 7kW')) {
        botResponse = 'สำหรับการติดตั้งเครื่องชาร์จรถไฟฟ้า Home Charger ขนาด 7kW แนะนำให้เดินระบบไฟแยกต่างหาก และเลือกใช้สายไฟขนาดไม่ต่ำกว่า 2x6 mm² / 2x10 mm² และใช้เบรกเกอร์กันดูดพิกัด 40A เพื่อความปลอดภัยสูงสุดครับ';
      }

      setMessages(prev => [...prev, { sender: 'bot', text: botResponse }]);
      setIsTyping(false);
    }, 1500);
  };

  if (!mounted) return null;

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 max-w-[480px] mx-auto shadow-md relative font-sans animate-fadeIn">
      <PageHeader
        title="AI ผู้ช่วยแบตเตอรี่"
        showBack={true}
        rightElement={
          <button
            onClick={() => setMessages([{ sender: 'bot', text: 'สวัสดีครับ! ผมคือผู้ช่วยวิศวกรรถยนต์และพลังงานอัจฉริยะ JP AI Assistant มีเรื่องใดให้ช่วยเหลือปรึกษาเพิ่มเติมไหมครับ?' }])}
            className="p-1.5 hover:bg-gray-100 rounded-full text-gray-600 transition"
          >
            <RefreshCw size={18} />
          </button>
        }
      />

      {/* Messages List Area */}
      <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3 pb-24">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.sender === 'user' ? 'justify-end animate-slideLeft' : 'justify-start animate-slideRight'}`}
          >
            <div
              className={`max-w-[80%] p-3.5 rounded-2xl text-xs font-semibold leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-blue-600 text-white rounded-br-none shadow-md'
                  : 'bg-white text-gray-700 border border-gray-100 rounded-bl-none shadow-sm'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white p-3.5 rounded-2xl border border-gray-100 rounded-bl-none shadow-sm flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />

        {/* Suggest questions list */}
        {messages.length === 1 && (
          <div className="flex flex-col gap-2 mt-4">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">คำถามที่มักถามบ่อย:</span>
            {suggestedQuestions.map((q) => (
              <button
                key={q}
                onClick={() => handleSend(q)}
                className="w-full text-left text-xs font-semibold text-blue-600 bg-blue-50/60 p-2.5 rounded-xl border border-blue-100 hover:bg-blue-100 transition active:scale-[0.99]"
              >
                {q}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Input controls sticky footer */}
      <div className="absolute bottom-0 left-50 transform translateX-50 w-full max-w-[480px] bg-white border-t border-gray-100 p-3.5 flex gap-2.5 z-40">
        <input
          type="text"
          placeholder="พิมพ์ข้อความปรึกษาปัญหาพลังงานได้ที่นี่..."
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend(inputVal)}
          className="flex-1 bg-gray-50 border border-gray-200 text-xs font-medium px-4 py-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-600"
        />
        <button
          onClick={() => handleSend(inputVal)}
          className="bg-blue-600 text-white p-2.5 rounded-xl shadow-md hover:bg-blue-700 active:scale-95 transition"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}
