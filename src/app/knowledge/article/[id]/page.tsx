'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Share2, Bookmark, BookmarkCheck, ThumbsUp, Eye, Calendar, BookOpen } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { getArticleById, type ArticleItem } from '@/lib/api';

export default function ArticleDetail() {
  const params = useParams();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [article, setArticle] = useState<ArticleItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [helpfulCount, setHelpfulCount] = useState(32);
  const [hasVoted, setHasVoted] = useState(false);

  useEffect(() => {
    setMounted(true);
    getArticleById(params.id as string).then(data => {
      setArticle(data);
      setLoading(false);
    });
  }, [params.id]);

  const handleVote = () => {
    if (hasVoted) {
      setHelpfulCount(prev => prev - 1);
      setHasVoted(false);
    } else {
      setHelpfulCount(prev => prev + 1);
      setHasVoted(true);
    }
  };

  if (!mounted || loading) return null;

  if (!article) {
    return (
      <div className="flex flex-col min-h-screen items-center justify-center bg-gray-50 text-gray-500">
        <p className="text-sm font-semibold">ไม่พบข้อมูลบทความที่คุณต้องการ</p>
        <button onClick={() => router.back()} className="text-xs text-blue-600 font-bold mt-2 hover:underline">
          ย้อนกลับ
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 max-w-[480px] mx-auto shadow-md relative font-sans animate-fadeIn">
      <PageHeader
        title="ศูนย์บทความรู้"
        showBack={true}
        rightElement={
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setIsBookmarked(!isBookmarked)}
              className={`p-1.5 rounded-full transition ${isBookmarked ? 'text-yellow-500 bg-yellow-50' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              {isBookmarked ? <BookmarkCheck size={20} /> : <Bookmark size={20} />}
            </button>
            <button className="p-1.5 rounded-full text-gray-600 hover:bg-gray-100 transition">
              <Share2 size={20} />
            </button>
          </div>
        }
      />

      <main className="p-4 flex flex-col gap-4">
        {/* Article Title & Info Header */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <span className="bg-blue-50 text-blue-600 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
            {article.category}
          </span>
          <h1 className="text-base font-extrabold text-gray-900 mt-2 leading-snug">{article.title}</h1>

          <div className="flex items-center gap-3 mt-3 pt-3 border-t border-gray-50 text-[10px] text-gray-400 font-bold">
            <span className="flex items-center gap-0.5"><Eye size={12} /> {article.views.toLocaleString()} อ่าน</span>
            <span className="flex items-center gap-0.5"><Calendar size={12} /> {article.date}</span>
          </div>
        </div>

        {/* Content Body */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm text-xs text-gray-700 leading-relaxed flex flex-col gap-3 font-medium">
          <div className="w-full aspect-[16/9] bg-gradient-to-br from-indigo-50 to-blue-50 border border-blue-100 rounded-xl flex flex-col items-center justify-center gap-2 mb-2 text-blue-600">
            <BookOpen size={32} />
            <span className="text-[9px] font-bold tracking-wider">รูปภาพประกอบบทความแนะนำความรู้</span>
          </div>

          <p>{article.content}</p>

          <p className="border-t border-gray-50 pt-3 mt-2 text-gray-500">
            การเปลี่ยนบอร์ด BMS ควรทำภายใต้ความรอบคอบและความเข้าใจในไฟฟ้าเคมีของลิเธียมแบตเตอรี่ หากไม่มีเครื่องมือตรวจเช็คแรงดันของเซลล์หรือมัลติมิเตอร์วัดความต่างศักย์ไฟฟ้าที่ละเอียด ไม่แนะนำให้เปลี่ยนอะไหล่เองเนื่องจากเสี่ยงต่อกระแสลัดวงจร
          </p>
        </div>

        {/* Helpful Reaction Button */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center justify-between gap-4">
          <span className="text-[10px] font-bold text-gray-500">บทความนี้ช่วยไขข้อสงสัยของคุณได้หรือไม่?</span>
          <button
            onClick={handleVote}
            className={`flex items-center gap-1.5 text-xs font-bold px-4 py-2.5 rounded-xl transition ${
              hasVoted
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-blue-50 text-blue-600 hover:bg-blue-100'
            }`}
          >
            <ThumbsUp size={14} /> เป็นประโยชน์ ({helpfulCount})
          </button>
        </div>
      </main>
    </div>
  );
}
