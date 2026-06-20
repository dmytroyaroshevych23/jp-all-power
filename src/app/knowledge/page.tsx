'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { BookOpen, Video, ChevronRight, Search, Battery, Sun, Plug, Wrench } from 'lucide-react';
import BottomNav from '@/components/BottomNav';
import PageHeader from '@/components/PageHeader';
import { getArticles, type ArticleItem } from '@/lib/api';

export default function Knowledge() {
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [articles, setArticles] = useState<ArticleItem[]>([]);

  useEffect(() => {
    setMounted(true);
    getArticles().then(setArticles);
  }, []);

  const categories = [
    { id: 'battery', name: 'ข้อมูลเทคนิคแบตเตอรี่', count: 15, icon: Battery, color: 'bg-primary-50 text-primary' },
    { id: 'solar', name: 'ความรู้โซลาร์เซลล์', count: 8, icon: Sun, color: 'bg-amber-50 text-warning' },
    { id: 'ev', name: 'การดูแลรักษารถ EV', count: 10, icon: Plug, color: 'bg-energy-50 text-energy' },
    { id: 'diy', name: 'ประกอบแบต DIY', count: 5, icon: Wrench, color: 'bg-purple-50 text-purple-600' }
  ];

  const filteredArticles = articles.filter(art =>
    art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    art.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getCategoryIcon = (cat: string) => {
    if (cat.includes('battery')) return <Battery size={20} />;
    if (cat.includes('solar')) return <Sun size={20} />;
    return <Plug size={20} />;
  };

  if (!mounted) return null;

  return (
    <div className="flex flex-col min-h-dvh bg-bg pb-20 max-w-[480px] mx-auto shadow-sm relative font-sans animate-fade-in">
      <PageHeader title="ศูนย์บริการความรู้พลังงาน" showBack={false} />

      {/* Search Header */}
      <div className="bg-white p-4 border-b border-slate-100 sticky top-14 z-30">
        <div className="relative">
          <input
            type="text"
            placeholder="ค้นหาบทความ, คู่มือ, หรือความรู้ DIY..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-bg pl-10 pr-4 py-2.5 rounded-2xl border border-slate-100 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-primary transition"
          />
          <Search size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
        </div>
      </div>

      <main className="p-4 flex flex-col gap-4">
        {/* Category list */}
        <section>
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-2.5">หมวดหมู่ความรู้</h3>
          <div className="grid grid-cols-2 gap-3">
            {categories.map((cat) => (
              <div key={cat.id} className="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-sm flex flex-col gap-2 transition hover:shadow-md cursor-pointer">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${cat.color}`}>
                  <cat.icon size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 leading-snug">{cat.name}</h4>
                  <p className="text-[9px] text-slate-500 mt-0.5">{cat.count} บทความ</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Popular Articles */}
        <section>
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-2.5">บทความยอดนิยม</h3>
          <div className="flex flex-col gap-3">
            {filteredArticles.map(article => (
              <Link href={`/knowledge/article/${article.id}`} key={article.id} className="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-sm flex gap-3 items-center hover:shadow-md transition">
                <div className="w-12 h-12 bg-bg flex items-center justify-center text-3xl rounded-xl flex-shrink-0">
                  {getCategoryIcon(article.category)}
                </div>
                <div className="flex-1">
                  <span className="text-[8px] bg-primary-50 text-primary font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">
                    {article.category}
                  </span>
                  <h4 className="text-xs font-bold text-slate-900 line-clamp-1 mt-1">{article.title}</h4>
                  <div className="flex items-center gap-2 mt-1 text-[9px] text-slate-400">
                    <span>อ่าน: {article.views.toLocaleString()} ครั้ง</span>
                    <span>•</span>
                    <span>อัปเดตเมื่อ: {article.date}</span>
                  </div>
                </div>
                <ChevronRight size={16} className="text-slate-400 flex-shrink-0" />
              </Link>
            ))}
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}
