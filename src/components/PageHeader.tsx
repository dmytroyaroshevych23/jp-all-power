'use client';
import { ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  showBack?: boolean;
  rightElement?: ReactNode;
}

export default function PageHeader({
  title,
  showBack = false,
  rightElement,
}: PageHeaderProps) {
  const router = useRouter();

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-100 h-14 flex items-center px-4 gap-2 max-w-[480px] w-full mx-auto box-border">
      {showBack ? (
        <button
          onClick={() => router.back()}
          aria-label="ย้อนกลับ"
          className="flex items-center justify-center w-9 h-9 rounded-lg border-none bg-transparent cursor-pointer text-slate-900 flex-shrink-0 p-0 hover:bg-slate-100 transition-colors"
        >
          <ChevronLeft size={24} strokeWidth={2} />
        </button>
      ) : (
        <div className="w-9 flex-shrink-0" />
      )}

      <span
        className={`flex-1 text-base font-bold text-slate-900 whitespace-nowrap overflow-hidden text-ellipsis ${
          showBack ? 'text-left' : 'text-center'
        }`}
      >
        {title}
      </span>

      {rightElement ? (
        <div className="flex-shrink-0">{rightElement}</div>
      ) : (
        <div className="w-9 flex-shrink-0" />
      )}
    </header>
  );
}
