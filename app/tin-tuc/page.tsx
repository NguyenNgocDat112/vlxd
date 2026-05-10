'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Library, Search, Lightbulb, Rocket, Building2, TrendingUp, Calendar, Clock, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const MOCK_ARTICLES = [
  { id: 1, title: 'Ứng dụng AI trong quản lý vật liệu xây dựng', excerpt: 'Tối ưu hóa quy trình quản lý vật liệu nhờ công nghệ AI.', date: '24 Tháng 2, 2024', category: 'Cập nhật sản phẩm', icon: Rocket },
  { id: 2, title: '5 cách cải thiện hiệu suất kho bãi vật liệu', excerpt: 'Giải pháp nâng cao hiệu quả vận hành kho bãi.', date: '10 Tháng 2, 2024', category: 'Hiệu suất', icon: TrendingUp },
  { id: 3, title: 'Tương lai của thị trường vật liệu B2B', excerpt: 'Những xu hướng quan trọng thay đổi cuộc chơi.', date: '24 Tháng 1, 2023', category: 'Tiêu điểm', icon: Lightbulb },
  { id: 4, title: 'Giá trị và ứng dụng của truyền thông hình ảnh', excerpt: 'Tại sao hình ảnh là chìa khóa trong kinh doanh vật liệu?', date: '24 Tháng 1, 2023', category: 'Hiệu suất', icon: TrendingUp },
  { id: 5, title: 'Trí tuệ nhân tạo trong đời sống hàng ngày', excerpt: 'AI đang thay đổi cách chúng ta kinh doanh thế nào?', date: '24 Tháng 1, 2023', category: 'Tiêu điểm', icon: Lightbulb },
  { id: 6, title: 'Sự trỗi dậy của làm việc từ xa', excerpt: 'Thách thức và cơ hội cho doanh nghiệp.', date: '24 Tháng 1, 2023', category: 'Tiêu điểm', icon: Lightbulb },
  { id: 7, title: 'Giải mã công nghệ Blockchain', excerpt: 'Không chỉ là tiền ảo, đó là sự minh bạch.', date: '24 Tháng 1, 2023', category: 'Tiêu điểm', icon: Lightbulb },
  { id: 8, title: 'Xây dựng hệ thống quản lý cho nhóm lớn', excerpt: 'Tính nhất quán cho đội ngũ phát triển.', date: '05 Tháng 5, 2024', category: 'Hiệu suất', icon: TrendingUp },
  { id: 9, title: 'Tâm lý học người dùng trong điều hướng', excerpt: 'Tại sao người dùng nhấp vào những gì họ nhấp.', date: '12 Tháng 4, 2024', category: 'Tiêu điểm', icon: Lightbulb },
  { id: 10, title: 'Các tính năng mới trong API của chúng tôi: Bản cập nhật v2', excerpt: 'Nhanh hơn, ổn định hơn.', date: '30 Tháng 3, 2024', category: 'Cập nhật sản phẩm', icon: Rocket },
  { id: 11, title: 'Văn hóa công ty trong thế giới từ xa', excerpt: 'Duy trì giá trị dù không có văn phòng.', date: '15 Tháng 3, 2024', category: 'Về công ty', icon: Building2 },
  { id: 12, title: 'Tự động hóa quy trình với các công cụ CLI', excerpt: 'Giảm bớt công việc lặp đi lặp lại.', date: '01 Tháng 3, 2024', category: 'Hiệu suất', icon: TrendingUp },
  { id: 13, title: 'Tương lai của Frontend Frameworks', excerpt: 'Điều gì tiếp theo sau React và Vue?', date: '15 Tháng 2, 2024', category: 'Cập nhật sản phẩm', icon: Rocket },
  { id: 14, title: 'Chiến lược tuyển dụng cho năm 2024', excerpt: 'Tìm kiếm nhân tài phù hợp với tầm nhìn.', date: '05 Tháng 2, 2024', category: 'Về công ty', icon: Building2 },
  { id: 15, title: 'Mẹo thiết kế cho chế độ tối', excerpt: 'Đảm bảo thiết kế đẹp dù dùng theme nào.', date: '20 Tháng 1, 2024', category: 'Tiêu điểm', icon: Lightbulb }
];

export default function NewsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả bài viết');
  const [visibleCount, setVisibleCount] = useState(9);

  const filteredArticles = useMemo(() => {
    return MOCK_ARTICLES.filter(article => {
      const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'Tất cả bài viết' || article.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const visibleArticles = filteredArticles.slice(0, visibleCount);
  const hasMore = visibleCount < filteredArticles.length;

  const categories = [
    { label: 'Tất cả bài viết', icon: null },
    { label: 'Tiêu điểm', icon: Lightbulb },
    { label: 'Cập nhật sản phẩm', icon: Rocket },
    { label: 'Về công ty', icon: Building2 },
    { label: 'Hiệu suất', icon: TrendingUp }
  ];

  return (
    <main className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-[1240px] mx-auto px-4">
        
        {/* Header Hero */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20 relative"
        >
          <div className="absolute top-[-50px] left-1/2 -translate-x-1/2 w-[120%] h-[200px] bg-gradient-to-b from-gray-100 to-transparent rounded-[100%] opacity-50 -z-10 blur-3xl"></div>

          <div className="inline-flex items-center gap-1.5 border border-gray-200 rounded-full px-3 py-1 bg-white/50 backdrop-blur-sm shadow-sm mb-6">
            <Library className="h-4 w-4 text-gray-400" />
            <span className="font-medium text-sm text-gray-700">Blog</span>
          </div>
          <h1 className="text-[40px] md:text-[52px] font-bold text-gray-900 mb-4 tracking-tighter">
            Góc Nhìn & Cập Nhật
          </h1>
          <p className="text-gray-600 text-[16px] md:text-[18px] max-w-[600px] mx-auto leading-relaxed">
            Tổng hợp những bài viết chuyên sâu về vật liệu xây dựng, xu hướng thị trường và tư vấn kỹ thuật dành cho đối tác B2B.
          </p>
        </motion.div>

        {/* All Articles Section */}
        <div className="mb-8">
          <h2 className="text-[24px] font-bold text-gray-900">Tất cả bài viết</h2>
          <p className="text-gray-600 mt-1 text-sm">Tổng hợp kiến thức, xu hướng và tư vấn chuyên sâu về vật liệu xây dựng cho doanh nghiệp.</p>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col lg:flex-row gap-4 mb-12">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Tìm kiếm bài viết..." 
              className="w-full border border-gray-200 rounded-[8px] py-2.5 pl-10 pr-4 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-colors text-[14px]"
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setVisibleCount(9); }}
            />
          </div>
          <div className="flex gap-2 flex-wrap lg:flex-nowrap">
            {categories.map((cat, idx) => (
               <button 
                key={idx} 
                onClick={() => { setSelectedCategory(cat.label); setVisibleCount(9); }}
                className={`px-4 py-2.5 rounded-[8px] text-[14px] font-medium transition-colors flex items-center gap-2 ${selectedCategory === cat.label ? 'bg-red-50 text-red-600 border border-red-200' : 'bg-white border border-gray-200 text-gray-700 hover:border-gray-300'}`}>
                 {cat.icon && <cat.icon className="h-4 w-4" />}
                 {cat.label}
               </button>
            ))}
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {visibleArticles.map((article, idx) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (idx % 9) * 0.05 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-[8px] overflow-hidden shadow-sm border border-gray-100 flex flex-col group transition-all hover:shadow-xl hover:border-gray-200"
            >
            <Image 
                src={`https://picsum.photos/seed/${article.id}/400/200`} 
                width={400} 
                height={200} 
                alt={article.title} 
                referrerPolicy="no-referrer"
                className="w-full h-[160px] object-cover" 
              />
              
              <div className="p-4">
                <div className="flex items-center gap-3 text-[11px] text-gray-500 mb-3">
                  <div className="flex items-center gap-1 text-red-600 font-bold">
                    <article.icon className="h-3 w-3" />
                     {article.category}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                     {article.date}
                  </div>
                </div>
                <h3 className="text-[17px] font-bold text-gray-900 mb-2 group-hover:text-red-600 transition-colors leading-snug">
                  {article.title}
                </h3>
                <p className="text-gray-600 text-[13px] leading-relaxed mb-4 flex-grow line-clamp-2">
                  {article.excerpt}
                </p>
                <Link href="#" className="flex items-center gap-1.5 text-red-600 font-bold text-[13px] group-hover:gap-2 transition-all">
                  Xem thêm <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More Button */}
        {hasMore && (
          <div className="text-center">
              <button 
                onClick={() => setVisibleCount(prev => prev + 6)}
                className="px-6 py-2.5 bg-white border border-gray-200 rounded-[8px] text-gray-700 font-semibold hover:border-gray-300 transition-colors text-[14px]"
              >
                  Xem thêm
              </button>
          </div>
        )}
      </div>
    </main>
  );
}
