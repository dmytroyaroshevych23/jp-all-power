'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Bell, Wrench, Package, Battery, Tag, ChevronLeft } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { testNotifications } from '@/lib/data';

export default function Notifications() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [notifications, setNotifications] = useState(testNotifications);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'repair':
        return <Wrench size={18} className="text-blue-600" />;
      case 'order':
        return <Package size={18} className="text-green-600" />;
      case 'battery':
        return <Battery size={18} className="text-orange-600" />;
      default:
        return <Tag size={18} className="text-purple-600" />;
    }
  };

  const getBgClass = (type: string) => {
    switch (type) {
      case 'repair':
        return 'bg-blue-50';
      case 'order':
        return 'bg-green-50';
      case 'battery':
        return 'bg-orange-50';
      default:
        return 'bg-purple-50';
    }
  };

  if (!mounted) return null;

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 max-w-[480px] mx-auto shadow-md relative font-sans animate-fadeIn">
      <PageHeader
        title="การแจ้งเตือน"
        showBack={true}
        rightElement={
          <button onClick={handleMarkAllRead} className="text-xs font-bold text-blue-600 hover:underline">
            อ่านทั้งหมด
          </button>
        }
      />

      <main className="p-4 flex flex-col gap-4">
        {notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <Bell size={48} strokeWidth={1.5} className="mb-2" />
            <p className="text-sm">ไม่มีการแจ้งเตือนในขณะนี้</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {notifications.map(item => (
              <div
                key={item.id}
                className={`bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex gap-3 relative transition hover:shadow-md ${
                  !item.read ? 'border-l-4 border-l-blue-600' : ''
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${getBgClass(item.type)}`}>
                  {getIcon(item.type)}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h3 className="text-xs font-bold text-gray-900 leading-snug">{item.title}</h3>
                    <span className="text-[10px] text-gray-400 font-semibold">{item.time}</span>
                  </div>
                  <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">{item.message}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
