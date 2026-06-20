'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, ShoppingBag, Wrench, Calculator, User } from 'lucide-react';

const tabs = [
  { href: '/', label: 'หน้าหลัก', icon: Home },
  { href: '/shop', label: 'ร้านค้า', icon: ShoppingBag },
  { href: '/repair', label: 'ซ่อม', icon: Wrench },
  { href: '/calculator', label: 'คำนวณ', icon: Calculator },
  { href: '/profile', label: 'โปรไฟล์', icon: User },
];

export default function BottomNav() {
  const pathname = usePathname();
  return (
    <nav
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] z-100 bg-white border-t border-slate-100"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 8px)' }}
    >
      <div className="flex h-14">
        {tabs.map((tab) => {
          const active =
            pathname === tab.href ||
            (tab.href !== '/' && pathname.startsWith(tab.href));
          const Icon = tab.icon;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex-1 flex flex-col items-center justify-center gap-0.5 text-[10px] no-underline transition-all duration-200 ${
                active ? 'text-primary font-bold' : 'text-slate-400 font-normal'
              }`}
            >
              <Icon size={22} strokeWidth={active ? 2.5 : 1.8} />
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
